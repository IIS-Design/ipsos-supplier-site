import { relatedInvoiceProjects } from "@/features/costs/related-invoices";
import { groupCosts } from "@/features/costs/cost-groups";
import { groupCostApprovals } from "@/features/costs/approval-groups";
import { linkConfigurationRequestSchema } from "@/features/settings/integration-model";
import { refreshCostFixtures, restorePendingCostFixtures } from "./refresh-cost-fixtures";
import { refreshSubsampleFixtures } from "./refresh-subsample-fixtures";
import { defaultSettings, settingsSchema, userManagementSchema } from "@/features/settings/settings-model";
import type { SettingsValues } from "@/features/settings/settings-model";
import "server-only";
import { accountSchema } from "@/features/account/account-model";
import { mockRecoveryStore } from "@/lib/auth/mock-recovery-store";
import type { User } from "@/types/user";
import { randomUUID } from "node:crypto";
import {
  contactOverrideSchema,
  migrateContacts,
  contactSelections,
  contactsSchema,
  emptyContacts,
} from "@/features/contacts/contact-model";
import type { Supplier, SupplierContacts } from "@/types/supplier";
import type { Subsample } from "@/types/subsample";

import type {
  CostId,
  ProjectId,
  ReportId,
  SubsampleId,
  SupplierId,
  UserId,
} from "@/types/ids";
import type { Report } from "@/types/report";
import type { Cost } from "@/types/cost";
import type {
  CostRepository,
  PortalRepositories,
  ProjectRepository,
  ReportRepository,
  SubsampleRepository,
  SupplierRepository,
  UserRepository,
} from "../contracts";
import {
  costs,
  projects,
  reports,
  subsamples,
  suppliers,
  users,
} from "./fixture-store";

type MockReportGlobal = typeof globalThis & {
  __ipsosSupplierMockReports?: Report[];
};

const reportState = globalThis as MockReportGlobal;
const reportRecords = (reportState.__ipsosSupplierMockReports ??= [...reports]);
// Add new examples after HMR without replacing existing or user-created requests.
for (const fixture of reports) {
  if (!reportRecords.some(report => report.id === fixture.id && report.supplierId === fixture.supplierId)) {
    reportRecords.push(structuredClone(fixture));
  }
}

type MockCostGlobal = typeof globalThis & {
  __ipsosSupplierMockCosts?: Cost[];
};

const costState = globalThis as MockCostGlobal;
const costRecords = (costState.__ipsosSupplierMockCosts ??= [...costs]);
refreshCostFixtures(costRecords, costs);

export function restoreMockPendingCosts(supplierId: string) {
  return restorePendingCostFixtures(costRecords, costs, supplierId);
}

// Process-local mock persistence, matching Reports and Costs. Replace this adapter
// with durable storage for deployment. Contact identities are immutable: replacing
// a default retains old identities so saved Subsample overrides remain independent.
type ContactState = {
  suppliers: Supplier[];
  subsamples: Subsample[];
  options: Record<string, SupplierContacts>;
};
const contactGlobal = globalThis as typeof globalThis & {
  __ipsosSupplierContacts?: ContactState;
};
const contactState = (contactGlobal.__ipsosSupplierContacts ??= {
  suppliers: structuredClone(suppliers),
  subsamples: structuredClone(subsamples),
  options: Object.fromEntries(
    suppliers.map((supplier) => [
      supplier.id,
      structuredClone(supplier.settings.contacts ?? emptyContacts()),
    ]),
  ),
});

// Flatten older process-local groups while preserving IDs and explicit overrides.
for (const supplier of contactState.suppliers) supplier.settings.contacts = migrateContacts(supplier.settings.contacts);
for (const key of Object.keys(contactState.options)) contactState.options[key] = migrateContacts(contactState.options[key]);
for (const subsample of contactState.subsamples) {
  const setting = subsample.settingsOverrides?.contacts;
  if (setting?.mode === "override") setting.value = contactSelections(setting.value);
}

// HMR keeps process-local edits. Add newly seeded Subsamples without discarding
// saved contact choices when the fixture catalogue grows during development.
if (process.env.NODE_ENV === "development") {
  refreshSubsampleFixtures(contactState.subsamples, subsamples);
}

function requireContactActor(
  supplierId: SupplierId,
  actorId: UserId,
  adminOnly = false,
) {
  const actor = userRecords.find(
    (user) => user.id === actorId && user.supplierId === supplierId && (user.status ?? "active") === "active",
  );
  if (!actor || (adminOnly && actor.role !== "admin"))
    throw new Error("You do not have permission to update these contacts.");
}

const supplierRepository: SupplierRepository = {
  async list() {
    return structuredClone(contactState.suppliers);
  },
  async getById(supplierId) {
    return structuredClone(
      contactState.suppliers.find((supplier) => supplier.id === supplierId) ??
        null,
    );
  },
  async listContactOptions(supplierId) {
    return structuredClone(contactState.options[supplierId] ?? emptyContacts());
  },
  async saveContactDefaults(supplierId, input, actorId) {
    requireContactActor(supplierId, actorId, true);
    const contacts = contactsSchema.parse(input);
    const supplier = contactState.suppliers.find(
      (item) => item.id === supplierId,
    );
    if (!supplier) throw new Error("Supplier not found.");
    const options = structuredClone(
      contactState.options[supplierId] ?? emptyContacts(),
    );
    const next = contacts.map(contact => {
      const linkedUser = contact.userId ? userRecords.find(user => user.id === contact.userId && user.supplierId === supplierId) : undefined;
      if (contact.userId && !linkedUser) throw new Error("The selected user is unavailable.");
      const canonical = linkedUser ? { ...contact, name: `${linkedUser.firstName} ${linkedUser.lastName}`, email: linkedUser.email } : contact;
      const existing = options.find(item => item.name === canonical.name && item.email.toLowerCase() === canonical.email.toLowerCase() && item.userId === canonical.userId);
      if (existing) return existing;
      const created = { ...canonical, id: `contact-${randomUUID()}` };
      options.push(created);
      return created;
    });
    contactsSchema.parse(next);
    supplier.settings = { ...supplier.settings, contacts: next };
    contactState.options[supplierId] = options;
    return structuredClone(next);
  },
};

const userGlobal = globalThis as typeof globalThis & { __ipsosAccountUsers?: User[] };
const userRecords = (userGlobal.__ipsosAccountUsers ??= structuredClone(users));
// Pick up newly added demo accounts during hot reload without replacing edited profiles.
for (const seed of users) {
  if (!userRecords.some(user => user.id === seed.id || user.email.toLowerCase() === seed.email.toLowerCase())) {
    userRecords.push(structuredClone(seed));
  }
}

const userRepository: UserRepository = {
  async manage(supplierId, actorId, input) {
    const request = userManagementSchema.parse(input);
    const actor = userRecords.find(user => user.id === actorId && user.supplierId === supplierId && (user.status ?? "active") === "active");
    if (actor?.role !== "admin") throw new Error("FORBIDDEN");
    if (request.action === "invite") {
      if (userRecords.some(user => user.email.toLowerCase() === request.profile.email)) throw new Error("EMAIL_IN_USE");
      const user: User = { ...request.profile, id: `user-${randomUUID()}` as UserId, supplierId, status: "invited" };
      userRecords.push(user);
      return structuredClone(user);
    }
    const index = userRecords.findIndex(user => user.id === request.userId && user.supplierId === supplierId);
    if (index < 0) throw new Error("NOT_FOUND");
    const current = userRecords[index];
    if (request.action === "edit") {
      if (current.id === actorId && request.profile.role !== "admin") throw new Error("SELF_CHANGE");
      if (userRecords.some(user => user.id !== current.id && user.email.toLowerCase() === request.profile.email)) throw new Error("EMAIL_IN_USE");
      mockRecoveryStore.renameAccountEmail(current.email, request.profile.email);
      userRecords[index] = { ...current, ...request.profile };
    } else if (request.action === "deactivate" || request.action === "activate") {
      if (current.id === actorId) throw new Error("SELF_CHANGE");
      if (current.status === "invited") throw new Error("INVITATION_PENDING");
      userRecords[index] = { ...current, status: request.action === "activate" ? "active" : "inactive" };
    } else if ((current.status ?? "active") !== "active") throw new Error("USER_NOT_ACTIVE");
    return structuredClone(userRecords[index]);
  },
  async saveProfile(supplierId, userId, input) {
    const profile = accountSchema.parse(input);
    const index = userRecords.findIndex(user => user.id === userId && user.supplierId === supplierId);
    if (index < 0) throw new Error("ACCOUNT_NOT_FOUND");
    if (userRecords.some(user => user.id !== userId && user.email.toLowerCase() === profile.email)) throw new Error("EMAIL_IN_USE");
    const current = userRecords[index];
    mockRecoveryStore.renameAccountEmail(current.email, profile.email);
    const updated = { ...current, ...profile };
    userRecords[index] = updated;
    return structuredClone(updated);
  },
  async listForSupplier(supplierId: SupplierId) {
    return structuredClone(userRecords.filter((user) => user.supplierId === supplierId));
  },
  async getById(supplierId: SupplierId, userId: UserId) {
    const user = userRecords.find(
        (user) => user.supplierId === supplierId && user.id === userId,
      ) ?? null;
    return user ? structuredClone(user) : null;
  },
  async getByEmail(email: string) {
    const normalizedEmail = email.trim().toLowerCase();
    const user = userRecords.find((user) => user.email.toLowerCase() === normalizedEmail) ?? null;
    return user ? structuredClone(user) : null;
  },
};

const projectRepository: ProjectRepository = {
  async listForSupplier(supplierId: SupplierId) {
    return projects.filter((project) => project.supplierId === supplierId);
  },
  async getById(supplierId: SupplierId, projectId: ProjectId) {
    return (
      projects.find(
        (project) =>
          project.supplierId === supplierId && project.id === projectId,
      ) ?? null
    );
  },
};

const subsampleRepository: SubsampleRepository = {
  async listForSupplier(supplierId: SupplierId) {
    return structuredClone(
      contactState.subsamples.filter(
        (subsample) => subsample.supplierId === supplierId,
      ),
    );
  },
  async listByProject(supplierId: SupplierId, projectId: ProjectId) {
    return structuredClone(
      contactState.subsamples.filter(
        (subsample) =>
          subsample.supplierId === supplierId &&
          subsample.projectId === projectId,
      ),
    );
  },
  async getById(supplierId: SupplierId, subsampleId: SubsampleId) {
    return structuredClone(
      contactState.subsamples.find(
        (subsample) =>
          subsample.supplierId === supplierId && subsample.id === subsampleId,
      ) ?? null,
    );
  },
  async saveLinkConfiguration(supplierId, projectId, subsampleId, input, actorId) {
    const actor = userRecords.find(user => user.id === actorId && user.supplierId === supplierId && (user.status ?? "active") === "active");
    if (!actor) throw new Error("FORBIDDEN");
    const parsed = linkConfigurationRequestSchema.parse(input);
    const subsample = contactState.subsamples.find(item => item.id === subsampleId && item.projectId === projectId && item.supplierId === supplierId);
    if (!subsample) throw new Error("NOT_FOUND");
    subsample.settingsOverrides ??= {};
    if (parsed.section === "redirects") subsample.settingsOverrides.redirects = structuredClone(parsed.setting);
    else subsample.settingsOverrides.serverToServer = structuredClone(parsed.setting);
    return structuredClone(subsample);
  },
  async saveContacts(supplierId, projectId, subsampleId, input, actorId) {
    requireContactActor(supplierId, actorId);
    const setting = contactOverrideSchema.parse(input);
    const subsample = contactState.subsamples.find(
      (item) =>
        item.id === subsampleId &&
        item.projectId === projectId &&
        item.supplierId === supplierId,
    );
    if (!subsample) throw new Error("Subsample not found.");
    let savedSetting: NonNullable<Subsample["settingsOverrides"]>["contacts"] = { mode: "inherit" };
    if (setting.mode === "override") {
      const options = structuredClone(contactState.options[supplierId] ?? emptyContacts());
      if (setting.value.some(id => !options.some(contact => contact.id === id))) {
        throw new Error("One or more contacts are unavailable. Reload and try again.");
      }
      const selected = setting.value.map(id => options.find(contact => contact.id === id)!);
      for (const email of setting.emails ?? []) {
        if (selected.some(contact => contact.email.toLowerCase() === email)) throw new Error("Select each email address only once.");
        let contact = options.find(item => item.email.toLowerCase() === email);
        if (!contact) {
          contact = { id: `contact-${randomUUID()}`, name: "", email };
          options.push(contact);
        }
        selected.push(contact);
      }
      contactsSchema.parse(selected);
      savedSetting = { mode: "override", value: selected.map(contact => contact.id) };
      contactState.options[supplierId] = options;
    }

    subsample.settingsOverrides = {
      ...subsample.settingsOverrides,
      contacts: savedSetting,
    };
    return structuredClone(subsample);
  },
};

const reportRepository: ReportRepository = {
  async listForSupplier(supplierId: SupplierId) {
    return reportRecords.filter((report) => report.supplierId === supplierId);
  },
  async getById(supplierId: SupplierId, reportId: ReportId) {
    return (
      reportRecords.find(
        (report) => report.supplierId === supplierId && report.id === reportId,
      ) ?? null
    );
  },
  async create(report: Report) {
    if (reportRecords.some((record) => record.id === report.id)) {
      throw new Error(`Report ID already exists: ${report.id}`);
    }

    const supplier = suppliers.find(
      (record) => record.id === report.supplierId,
    );
    const requester = users.find(
      (record) =>
        record.id === report.requestedByUserId &&
        record.supplierId === report.supplierId,
    );
    const scopeTarget =
      report.scope.scopeType === "supplier" ? supplier :
      report.scope.scopeType === "subsamples" ? (report.scope.subsampleIds.length > 0 && report.scope.subsampleIds.length <= 10 && new Set(report.scope.subsampleIds).size === report.scope.subsampleIds.length && report.scope.subsampleIds.every(id => subsamples.some(s => s.id === id && s.supplierId === report.supplierId))) :
      report.scope.scopeType === "project"
        ? projects.find(
            (project) =>
              project.id === report.scope.projectId &&
              project.supplierId === report.supplierId,
          )
        : subsamples.find(
            (subsample) =>
              subsample.id === report.scope.subsampleId &&
              subsample.supplierId === report.supplierId,
          );

    if (!supplier || !requester || !scopeTarget) {
      throw new Error("Report supplier, requester, or scope is not valid.");
    }

    reportRecords.unshift(report);
    return report;
  },
};

const costRepository: CostRepository = {
  async updateInvoices(supplierId, costIds, invoices, actorId) {
    if (!users.some(user => user.id === actorId && user.supplierId === supplierId && user.role === "admin")) throw new Error("Only a supplier administrator may edit invoices.");
    const selected = [...new Set(costIds)].map(id => costRecords.find(cost => cost.id === id && cost.supplierId === supplierId));
    if (!selected.length || selected.some(cost => !cost || cost.status !== "approved" || !cost.approval)) throw new Error("Only approved costs can have invoice numbers edited.");
    const groups = groupCosts(selected as Cost[], projects, subsamples);
    if (groups.length !== 1 || !groups[0].project) throw new Error("Select approved costs from one project.");
    const entity = groups[0].project.billingEntity?.trim();
    const currencies = new Set(groups[0].records.map(cost => cost.currency));
    const seen = new Set<string>();
    if (!invoices.length) throw new Error("No invoice changes provided.");
    for (const invoice of invoices) {
      if (!entity || invoice.billingEntity !== entity || !currencies.has(invoice.currency) || seen.has(invoice.currency) || invoice.invoiceNumber.trim().length > 100) throw new Error("Invoice details do not match the selected project.");
      seen.add(invoice.currency);
    }
    const allGroups = groupCosts(costRecords.filter(cost => cost.supplierId === supplierId), projects, subsamples);
    const updates = new Map<string, Cost>();
    for (const invoice of invoices) {
      const targets = invoice.applyToRelated ? relatedInvoiceProjects(groups[0], allGroups, invoice.currency).flatMap(group => group.records) : groups[0].records.filter(cost => cost.currency === invoice.currency);
      for (const cost of targets) updates.set(cost.id, { ...cost, approval: { ...cost.approval!, invoiceNumber: invoice.invoiceNumber.trim(), billingEntity: entity } });
    }
    const updated = [...updates.values()];
    for (const cost of updated) costRecords[costRecords.findIndex(item => item.id === cost.id && item.supplierId === supplierId)] = cost;
    return updated;
  },
  async listForSupplier(supplierId: SupplierId) {
    return costRecords.filter((cost) => cost.supplierId === supplierId);
  },
  async getById(supplierId: SupplierId, costId: CostId) {
    return (
      costRecords.find(
        (cost) => cost.supplierId === supplierId && cost.id === costId,
      ) ?? null
    );
  },
  async decideMany(supplierId, costIds, decision, actorId, note, invoices) {
    const actor = users.find(
      (user) =>
        user.id === actorId &&
        user.supplierId === supplierId &&
        user.role === "admin",
    );
    if (!actor)
      throw new Error("Only a supplier administrator may decide costs.");

    const uniqueIds = [...new Set(costIds)];
    if (uniqueIds.length === 0) throw new Error("Select at least one cost.");
    const selected = uniqueIds.map((id) =>
      costRecords.find(
        (cost) => cost.id === id && cost.supplierId === supplierId,
      ),
    );
    if (selected.some((cost) => !cost)) {
      throw new Error("One or more selected costs are unavailable.");
    }
    if (selected.some((cost) => cost?.status !== "pending_approval")) {
      throw new Error("Only pending costs can be approved or rejected.");
    }

    const approvalEntities = groupCostApprovals(groupCosts(selected as Cost[], projects, subsamples));
    const invoiceByCost = new Map<string, { invoiceNumber: string; billingEntity: string }>();
    if (invoices) {
      if (decision !== "approved") throw new Error("Invoice numbers apply only to approvals.");
      const expected = new Set(approvalEntities.flatMap(entity => entity.totals.map(total => JSON.stringify([entity.billingEntity, total.currency]))));
      const seen = new Set<string>();
      for (const invoice of invoices) {
        const key = JSON.stringify([invoice.billingEntity, invoice.currency]);
        if (!expected.has(key) || seen.has(key) || !invoice.billingEntity || invoice.invoiceNumber.trim().length > 100) {
          throw new Error("Invoice details do not match the selected billing entities and currencies.");
        }
        seen.add(key);
        const entity = approvalEntities.find(item => item.billingEntity === invoice.billingEntity)!;
        for (const cost of entity.projects.flatMap(project => project.records)) {
          if (cost.currency === invoice.currency) invoiceByCost.set(cost.id, { invoiceNumber: invoice.invoiceNumber.trim(), billingEntity: entity.billingEntity });
        }
      }
      if (seen.size !== expected.size) throw new Error("Review every billing entity and currency before approving.");
    }
    const decidedAt = new Date().toISOString();
    const batchId = randomUUID();
    const updated = selected.map((cost) => ({
      ...cost!,
      status: decision,
      ipsosStatus:
        decision === "approved"
          ? ("published" as const)
          : ("rejected" as const),
      approval: {
        status: decision,
        decidedAt,
        decidedByUserId: actorId,
        batchId,
        ...(note ? { note } : {}),
        ...(invoiceByCost.get(cost!.id) ?? {}),
      },
    }));

    for (const updatedCost of updated) {
      const index = costRecords.findIndex((cost) => cost.id === updatedCost.id);
      costRecords[index] = updatedCost;
    }
    return updated;
  },
};

const settingsGlobal = globalThis as typeof globalThis & { __ipsosSupplierPreferences?: Record<string, SettingsValues> };
const preferences = (settingsGlobal.__ipsosSupplierPreferences ??= {});

export const mockRepositories: PortalRepositories = {
  settings: {
    async get(supplierId) {
      const supplier = contactState.suppliers.find(item => item.id === supplierId);
      if (!supplier) throw new Error("NOT_FOUND");
      const values = preferences[supplierId] ?? defaultSettings(supplier.name);
      return structuredClone({ ...values, redirects: { ...defaultSettings(supplier.name).redirects, ...values.redirects } });
    },
    async save(supplierId, actorId, section, input) {
      const actor = userRecords.find(user => user.id === actorId && user.supplierId === supplierId && (user.status ?? "active") === "active");
      if (actor?.role !== "admin") throw new Error("FORBIDDEN");
      const values = settingsSchema.parse(input);
      const supplier = contactState.suppliers.find(item => item.id === supplierId);
      if (!supplier) throw new Error("NOT_FOUND");
      const stored = preferences[supplierId] ?? defaultSettings(supplier.name);
      const current = { ...stored, redirects: { ...defaultSettings(supplier.name).redirects, ...stored.redirects } };
      const next = { ...current, [section]: structuredClone(values[section]) };
      preferences[supplierId] = next;
      if (section === "organization") supplier.name = values.organization.companyName;
      return structuredClone(next);
    },
  },
  suppliers: supplierRepository,
  users: userRepository,
  projects: projectRepository,
  subsamples: subsampleRepository,
  reports: reportRepository,
  costs: costRepository,
};
