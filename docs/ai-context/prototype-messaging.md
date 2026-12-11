# Prototype messaging

## Current UI baseline — December 11, 2026

For the current delivered behavior, read [Costs/Monthly Billing handoff](costs-monthly-billing-continuation.md)
and [shared UI baseline](design-system.md#current-ui-baseline--december-11-2026).
These supersede historical entries below about the empty Monthly Billing shell, gradient headers,
unpaginated lists, rejected Costs History, red numeric Tools badge and dashboard project-cost list.
The dashboard now uses Pending Approval summaries; Monthly Billing is a complete local mock workflow.
Final browser/responsive, resize and multi-download checks remain pending; no live finance integration.


Prototype Tools is task-oriented. UI content contains useful page-specific actions,
not repository, storage, persistence or implementation explanations. Operational
errors/success and production-style email copy remain separate.

## Actions by screen

| Screen | Tools content |
| --- | --- |
| Login | Valid Credentials: admin@supplier.com, user@supplier.com; no extra guidance |
| Forgot Password Confirmation | Open Reset Password Email only |
| Reset Password | Open Reset Password Email |
| Password Updated | Open Password Changed Email |
| Reports | Open Sample Report; Show Empty Reports State / Restore Reports |
| Report creation | Open Sample Report |
| Projects | Reports: Show Empty Reports State / Restore Reports; Costs: Show Empty Costs State / Restore Costs |
| Costs | Show Empty Costs State / Restore Costs |
| Other routes | No trigger when there are no relevant actions |

Login starts collapsed; confirmation starts expanded without stealing focus. Other
Tools panels start collapsed. Panels open upward from a muted bottom-right trigger
and support close, Escape/outside dismissal, reopening and viewport scrolling.
Expired/invalid reset preview routes remain available for engineering validation,
but are no longer exposed as Tools actions. No Mock Inbox workflow exists.
Report downloads no longer open informational Tools panels automatically.

## Temporary empty previews

Root mounts PrototypeEnvironment. A pathname-keyed PrototypeStateProvider shares
local React state between Tools and the active module. Empty previews replace only
the displayed Reports/Costs arrays; fixtures, repositories and server records are
untouched. No requests or storage writes occur. Leaving the pathname or reloading
resets the preview. Module tabs can be tested while empty.

While previewing, Tools offers Restore Reports/Costs. Reports also provides an
inline preview notice with Restore. Costs has no inline preview banner; restore it
through Prototype Tools. Restoring returns
to the latest supplied module data and retains the module's filters/tab choices.
Projects has separate local Reports/Costs Activity toggles. Each swaps only its widget
for the same widget with an empty array; Projects, Subsamples, and the other panel
remain unchanged. The two toggles can be enabled/restored independently via Tools.
Existing report creation and cost authorization/decision logic are unchanged.

## Badge and motion

The red badge precedes the Tools icon/label, with an accessible count and polite
atomic announcement. It counts primary page-specific entries; zero removes Tools.
Only badge numerals shimmer, once for four seconds on action availability identity
changes. Popover reopening does not replay it; reduced motion disables animation.
See [ShadCN shimmer-once](https://ui.shadcn.com/docs/utils/shimmer).

## Email previews

Reset email previews use the latest browser receipt; unknown accounts or missing/
expired receipts have no message. The preview query state=expired|invalid is still
supported for direct validation. Other templates use sample data. Templates live
under public/emails/; email links open a new tab with noopener/noreferrer.
Account Created and User Invitation assets remain engineering assets until those
workflows exist. Login credentials, mock lifecycle and persistence constraints are
engineering documentation concerns, not Tools content.

## Subsample Overview scenarios

Contextual Prototype Tools now offers Details, Field Progress, Costs, Contacts
and Configuration previews with descriptions and Restore Current Data. State
is temporary, resets on pathname change/reload and never writes fixtures or
saved data. Contact and Configuration previews are read-only; Configuration
editors remain unfinished. See [subsample-state-audit.md](subsample-state-audit.md)
for the reference comparison, exact scenarios and remaining gaps. Costs fixtures
contain only three direct pending records across 180 Subsamples; published,
discounted and rejected records are now available as local previews.


## Member Info review - November 12, 2026

Current Reports behavior supersedes older entries here: see [Approved Member Info review](handoff.md#approved-member-info-review--november-12-2026). Supports 1–10 owned subsamples or all, Project child selection, Organization-zone dates (two-week default, three-month limit), multiple status/substatus codes, both link types by default and optional respondent deduplication. Upload URL/partial responses removed. Duplicate toast and unavailable-file states are reversible Prototype Tools previews only. Queue execution, emails and file generation remain absent; static CSV sample retained. Child suppliers remain pending.


## Redirect/S2S review implemented November 13, 2026

This supersedes earlier statements that Redirects/S2S are unsaved local editors or placeholders. [Redirects and S2S](redirects-s2s.md) documents the approved nine redirect URLs, seven S2S endpoints, field notes/token help, shared URL validation, independent process-local overrides with Save/Cancel, and Subsample-only HTTP Method (POST provisional default). The new links PUT route checks supplier, Project, Subsample and active actor; both supplier roles may save owned Subsamples. Blank custom fields never inherit individually. Prototype Tools includes token/invalid-URL examples without saving; Current data restores the baseline. Routing controls remain with clarifying copy and may later be removed. Pixel HTML and internal-admin capabilities remain unchanged. No real integration engine or durable storage is introduced. New UI copy avoids the long dash character.
