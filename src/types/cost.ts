import type { CostId, SupplierId, UserId } from "./ids";
import type { CostScope } from "./scopes";
import type { CostStatus } from "./status";

export type BillingMode = "project_level" | "survey_level";

export type CostInvoice = { billingEntity: string; currency: string; invoiceNumber: string; applyToRelated?: boolean };

export type CostApproval = {
  status: Exclude<CostStatus, "pending_approval">;
  decidedAt: string;
  decidedByUserId: UserId;
  note?: string;
  invoiceNumber?: string;
  billingEntity?: string;
  batchId?: string;
};

export type SupplierCostStatus = "default" | "submitted";
export type IpsosCostStatus = "pending" | "published" | "rejected";

export type Cost = {
  id: CostId;
  supplierId: SupplierId;
  scope: CostScope;
  completes: number;
  cpi: number;
  totalCost: number;
  currency: string;
  status: CostStatus;
  country: string;
  supplierProjectId: string;
  billingMode: BillingMode;
  apiEnabled: boolean;
  discountAmount?: number;
  discountReason?: string;
  publishedAt?: string;
  /** Entry-level values supplied by the costs source; absence is not zero. */
  updatedAt?: string;
  incidence: number;
  fieldIncidence?: number;
  loi: number;
  fieldLoi?: number;
  completesPercentage?: number;
  /** Project-level sample and adjustments reconcile to totalCost. */
  /** Sample component of a project-level record, excluding fees and discounts. */
  sampleCost?: number;
  minimumFee?: number;
  otherFees?: number;
  otherFeesReason?: string;
  supplierStatus?: SupplierCostStatus;
  ipsosStatus?: IpsosCostStatus;
  approval?: CostApproval;
};
