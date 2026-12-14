# UI review — December 14, 2026

## Implemented for the presentation

- Search within Country and Languages in Advanced Filters; option lists have bounded scrolling. Searching options preserves selected filters.
- All Subsamples puts search, status, language and date controls on one row when the content area is wide enough, and stacks them in smaller panels. Counts use neutral badges.
- Project subsample navigation has a separate internal search by name, displayed ID or country, a bounded scrolling list and a persistent View All Subsamples action. This search only finds navigation destinations; the All Subsamples search continues to filter records and update Filtering by chips. Existing unsaved-contact navigation confirmation remains in place.
- Field Metrics colors differences by direction: lower LOI/Total Abandon and higher Incidence/Conversion are favorable. Missing, equal and differences rounded to zero remain neutral. Screen reader text identifies favorable/unfavorable results.
- Costs aligns metadata baselines, controls and value rows, including rows with fee/discount help buttons. Empty Costs disables Select all.
- Monthly Billing distinguishes a genuinely empty catalogue from a date/entity filter with no matches, retaining the All periods action when matching pending records exist elsewhere.

## Deferred

- Monthly Billing Report creation UI: define entity/period selection and the relationship to existing published reports before building it. Current static report downloads remain unchanged.
- Security Rules UI optimization: review grouping, criteria tables, statuses and expansion with representative rules; the current implementation remains a read-only prototype.
- Reconsider shared filtering/navigation state only if product review identifies a need. Current decision is to keep the destination search separate from list filters.

## Validation

Validation results are recorded in the December 14 changelog entry. No deployment is included in this change.
