---
inclusion: auto
---

# Design Principles (Ant Design Spec)

These principles are derived from Ant Design's specification guidelines and adapted for our NSW DDS-themed application. They ensure consistent, standardised, and uniform user experiences.

## Navigation

Reference: https://ant.design/docs/spec/navigation

- **Side navigation** is our primary pattern (not top nav). Suitable for multi-level, operation-intensive, dashboard-like applications.
- Page depth should be ≤3 levels. Never exceed 5.
- Use breadcrumbs for hierarchical context when depth > 1.
- Minimise page transitions — reduce the number of navigations required to complete a task.
- Provide visual and contextual cues to prevent users from getting lost.
- Maintain consistency between form and behaviour.

## Data Entry

Reference: https://ant.design/docs/spec/data-entry

- Reduce input effort: use defaults, auto-fill, and smart formatting.
- Provide immediate inline validation — don't wait for form submission.
- Use appropriate input types: InputNumber for amounts, DatePicker for dates, Select for bounded options.
- Group related fields logically.
- Use placeholder text as guidance, not as labels (labels should be explicit when forms are complex).
- For search forms with obvious fields, placeholders alone are acceptable (Ant Pro convention).

## Data Display

Reference: https://ant.design/docs/spec/data-display

- **Overview first, details on demand** — show summary metrics before detailed tables.
- Use progressive disclosure: don't overwhelm users with all data at once.
- Highlight key information through visual weight (colour, size) not decoration.
- Tables are for comparison; cards are for overview; descriptions are for detail.
- Right-align numeric values in tables for easy scanning.
- Use consistent formatting: dates in `DD/MM/YYYY` or `DD/MM/YYYY HH:MM:SS`, amounts with `$` prefix and comma separators.

## Data Format

Reference: https://ant.design/docs/spec/data-format

- Numbers: use locale-appropriate formatting (`toLocaleString('en-AU')`).
- Currency: always prefix with `$`, two decimal places, comma thousands separator.
- Dates: `DD/MM/YYYY` for date-only display, `DD/MM/YYYY HH:MM:SS` when time is required. Per Australian Government Style Manual (stylemanual.gov.au). Never use DTG military format in user-facing UI.
- Percentages: one decimal place maximum.
- Empty/null values: display `—` (em dash), never leave cells blank.
- Truncation: use `ellipsis` for long text, with tooltip on hover.

## Data List (Tables)

Reference: https://ant.design/docs/spec/data-list

- Default sort by date descending (newest first) when a date column exists.
- Column order: date → identifier → categorical → numeric → status → amount (rightmost).
- Amount column is always rightmost and right-aligned.
- Use ProTable for primary data views (with toolbar, filters, density toggle).
- Use standard Table for simple display (summaries, reference data, drill-down lists).
- Never use `bordered` or `size` overrides on standard tables — let the theme handle it.
- Column headers use sentence case (only first word capitalised).
- Filterable columns: use column header filter dropdowns (not toolbar search).
- Sortable columns: only Date and Amount are sortable in transaction tables.

## Stay (Page Stability)

Reference: https://ant.design/docs/spec/stay

- Page header height is fixed — content below never shifts when navigating.
- Split views maintain their position — only internal content scrolls.
- Search results are preserved in memory during drill-down navigation.
- Form state persists during tab switches.
- Avoid layout shifts: use fixed heights for headers, consistent card heights via CSS grid.

## Lightweight

Reference: https://ant.design/docs/spec/lightweight

- Reduce visual noise: no unnecessary borders, shadows, or decorations.
- Status indicators use compact pills (not large badges).
- Table density follows Ant defaults — no custom size overrides.
- Use colour purposefully: only for status communication, not decoration.
- Typography hierarchy through weight and size, not colour variations.
- Remove redundant information: don't repeat `$` in column headers when values already show it.

## Transition

Reference: https://ant.design/docs/spec/transition

- Use Ant's built-in motion tokens (`motionDurationFast`, `motionDurationMid`, `motionDurationSlow`).
- Transitions should be subtle and purposeful — indicate state changes, not decorate.
- Split view panels appear/disappear without jarring jumps.
- Tab switches are instant (no animation needed for content swap).

## Reaction (Feedback)

Reference: https://ant.design/docs/spec/reaction

- Provide immediate feedback for user actions: button state changes, loading indicators.
- Use `message.success` for confirmations (e.g. "Amount copied", "Exported to Excel").
- Error states use Alert banners with clear descriptions and resolution paths.
- Selected rows highlight immediately on click.
- Hover states on clickable cards provide affordance before click.
- Save operations show visual state progression: idle → Save → Saved (with auto-reset).
