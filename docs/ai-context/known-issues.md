# Known issues

## Current UI baseline — December 11, 2026

For the current delivered behavior, read [Costs/Monthly Billing handoff](costs-monthly-billing-continuation.md)
and [shared UI baseline](design-system.md#current-ui-baseline--december-11-2026).
These supersede historical entries below about the empty Monthly Billing shell, gradient headers,
unpaginated lists, rejected Costs History, red numeric Tools badge and dashboard project-cost list.
The dashboard now uses Pending Approval summaries; Monthly Billing is a complete local mock workflow.
Final browser/responsive, resize and multi-download checks remain pending; no live finance integration.


Source review: 2026-10-22. Open items only. This is not a feature roadmap. Working
prototype slices and absent integrations are distinguished in [prototype-status.md](prototype-status.md).
Severity reflects operational impact, not implementation complexity.

## UX / workflow

| ID    | Severity | Verified behavior / impact                                                                                                                                                                                                         | Evidence                                                                                                                                                  |
| ----- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| UX-01 | High     | Session expiry lacks a consistent re-authentication/return path. Projects throws when its page sees no user; Reports uses not-found; Contact APIs explain expiry but drafts are not restored after sign-in.                        | `src/lib/auth/session.ts`, `src/app/(portal)/projects/page.tsx`, `src/app/(portal)/reports/page.tsx`                                                      |
| UX-02 | High     | Sign-out does not check HTTP success; rejected network promises have no visible recovery. A failed DELETE can be followed by a misleading local sign-out.                                                                          | `src/components/auth/mock-auth-provider.tsx`, `src/components/portal/primary-navigation.tsx`                                                              |
| UX-03 | Medium   | Reports empty wording checks search but not status/date restrictions. Queue also permits Finished/Error filters, yielding impossible result sets.                                                                                  | `src/features/reports/components/report-workspace.tsx`                                                                                                    |
| UX-04 | Medium   | Costs renders invalid-date alerts together with no-match empty states.                                                                                                                                                 | `src/features/costs/components/costs-workspace.tsx`                                             |
| UX-05 | Medium   | Costs filters clear selection without explaining the lost selection; Users receive no Administrator-only explanation for missing decision controls.                                                                                | `src/features/costs/components/costs-workspace.tsx`                                                                                                       |
| UX-06 | Medium   | Contacts, report creation and Costs requests lack timeouts. Contact Cancel and cost-dialog Cancel disable during submission, so stalled requests can leave an indefinite pending state. Recovery forms do have 15-second timeouts. | `src/features/contacts/contact-request.ts`, `src/features/reports/components/report-create-form.tsx`, `src/features/costs/components/costs-workspace.tsx` |
| UX-07 | Medium   | Report scope silently defaults to the first live Subsample (or first Project); the scope selector suggests search but is a plain Select.                                                                                           | `src/features/reports/components/report-create-form.tsx`                                                                                                  |
| UX-08 | Medium   | Subsample switching always opens Details, losing the current section. Landing filters/expansion are local state. Create New Report in the Projects widget opens Reports, not creation.                                             | `src/features/subsamples/components/project-context-panel.tsx`, `src/features/projects/components/recent-reports-widget.tsx`                              |
| UX-09 | Medium   | Cost confirmation identifies only record count, not targets/amounts. Total/discount gross-vs-net semantics are not explained; displayed totals are fixture values.                                                                 | `src/features/costs/components/costs-workspace.tsx`, `src/data/costs.json`                                                                                |
| UX-10 | Low      | Subsample Costs says approval is managed in Costs without a direct context-preserving action.                                                                                                                                      | `src/features/subsamples/components/costs-panel.tsx`                                                                                                      |

## Accessibility

| ID      | Severity | Verified gap                                                                                                                                                              | Evidence                                                                 |
| ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| A11Y-01 | High     | Cost selection/expansion names repeat the Project name for different Subsamples; expansion state is on the row rather than its button, with no detail-region association. | `src/features/costs/components/costs-workspace.tsx`                      |
| A11Y-02 | Medium   | Report validation renders alerts without consistent `aria-invalid`/error associations or first-invalid-field focus.                                                       | `src/features/reports/components/report-create-form.tsx`                 |
| A11Y-03 | Medium   | Costs date filter labels remain screen-reader-only; Projects uses an accessible named Field end date range trigger.                                                                       | Projects explorer and Costs workspace                                    |
| A11Y-05 | Medium   | Route-driven Subsample tabs and Costs view tabs do not have corresponding tabpanel relationships. Reports activity does use TabsContent.                                  | `src/features/subsamples/components/workspace-tabs.tsx`, Costs workspace |

No formal screen-reader/contrast/WCAG certification has been performed. Existing
labels, focus styling, role/status feedback and Radix primitives are not proof of full conformance.

## Responsive

- RSP-01 (Medium): primary navigation now uses an inline hamburger below 1024px,
  but full Project context still stacks before the Subsample task. Prior browser checks at 384×844 put the
  Subsample heading around 717px and tabs around 765px. No compact context behavior exists.
- Other wide tables may scroll horizontally; no sticky identifier column or overflow hint. Costs uses bounded desktop columns and labeled stacked rows on smaller screens.
  Treat usability at very narrow widths as a validation gap, not proof of a broken table.
- Recent branded header/notification changes have not received a full breakpoint
  and assistive-technology regression pass.

## Technical / prototype limitations

- Process-local mutations, credentials and inboxes disappear on restart; no durable
  store, multi-instance consistency, cross-tab push or concurrent-edit versions.
- Report creation never advances beyond queued automatically. Existing Executing,
  Finished and Error entries are fixtures. Failed report rows have no retry action;
  report results are a static synthetic CSV, not generated from selected parameters.
- Reports, both Costs tabs and Monthly Billing entities use client-side 10/20/50 pagination.
  Dashboard Reports shows five items; Pending Approval uses count/action summaries. Large-dataset performance beyond the synthetic fixtures remains
  unverified, not a measured regression.
- One-supplier fixtures do not prove tenant isolation comprehensively. Repository
  and API ownership checks exist; tests cover selected foreign-actor/path failures.
- Mock sign-in/recovery is not production authentication: no rate limiting, account
  lockout, real mail, durable credentials, or global session revocation. The public
  test preview can reveal simulated delivery; never use real accounts/data/passwords.
- Unsaved-change protection uses DOM events, native confirms and popstate recovery
  via pushState. It is not a Next router-level blocker; repeated history traversals,
  all programmatic-navigation paths and in-flight navigation races lack automated tests.
- Reset success and recovery confirmation pages are directly addressable; they are
  presentation states, not independent proof of a completed write.
- Contact options retain old identities so custom selections survive default edits;
  the editor has no separate contact-directory lifecycle or pruning UI.
- Dependency installation reported ESLint peer-version warnings and five high
  audit findings in the previous validation session. No dependency remediation or
  fresh audit was run in this documentation-only pass; inspect the current lockfile
  before attributing severity or affected packages.

Do not reopen fixed findings: the finished download asset exists; Project entry
redirects to All Subsamples; cost errors are inside dialogs; report drafts are
guarded; creation/approval/rejection have success feedback; Projects 1024px and
Costs 768px filter overflow was corrected; recovery and contact saves are implemented.

## Supplier Settings boundaries

Settings has six implemented UI sections with process-local saves and user actions.
No invitation acceptance/SMTP, external key rotation, endpoint execution, required-field
enforcement or non-contact Subsample inheritance is implemented. The Time Zone list
is curated. See settings.md. The replacement Default Contacts editor keeps its Save/Cancel controls mounted. A dev restart may be needed after repository interface changes (fresh builds
work); the existing demo process was left running to preserve its local data.


## Member Info review - November 12, 2026

Current Reports behavior supersedes older entries here: see [Approved Member Info review](handoff.md#approved-member-info-review--november-12-2026). Supports 1–10 owned subsamples or all, Project child selection, Organization-zone dates (two-week default, three-month limit), multiple status/substatus codes, both link types by default and optional respondent deduplication. Upload URL/partial responses removed. Duplicate toast and unavailable-file states are reversible Prototype Tools previews only. Queue execution, emails and file generation remain absent; static CSV sample retained. Child suppliers remain pending.


## Redirect/S2S review implemented November 13, 2026

This supersedes earlier statements that Redirects/S2S are unsaved local editors or placeholders. [Redirects and S2S](redirects-s2s.md) documents the approved nine redirect URLs, seven S2S endpoints, field notes/token help, shared URL validation, independent process-local overrides with Save/Cancel, and Subsample-only HTTP Method (POST provisional default). The new links PUT route checks supplier, Project, Subsample and active actor; both supplier roles may save owned Subsamples. Blank custom fields never inherit individually. Prototype Tools includes token/invalid-URL examples without saving; Current data restores the baseline. Routing controls remain with clarifying copy and may later be removed. Pixel HTML and internal-admin capabilities remain unchanged. No real integration engine or durable storage is introduced. New UI copy avoids the long dash character.
