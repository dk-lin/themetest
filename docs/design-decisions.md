# Payment Integrator — Design Decisions Register

## Overview

This document captures key design decisions made during the development of the Payment Integrator usability hub, Storybook component demos, and Figma integration tooling. The usability hub is a standalone Vite + React application used for usability testing with NSW Revenue operations staff.

---

## Architecture

### DR-001: Standalone Usability Hub vs Storybook-only

**Decision:** Build a standalone Vite + React app (`usability-hub/`) separate from Storybook.

**Rationale:** Storybook cross-story navigation causes full page reloads, breaking the flow for usability testing. A standalone app with React Router (HashRouter) provides seamless SPA navigation between screens. Storybook stories are maintained separately for component-level documentation.

**Trade-off:** Two codebases to maintain, but the usability hub is disposable after testing rounds.

### DR-002: HashRouter for GitLab Pages Compatibility

**Decision:** Use `HashRouter` instead of `BrowserRouter`.

**Rationale:** GitLab Pages serves static files and doesn't support server-side routing. HashRouter (`/#/path`) works without server configuration. The CI pipeline deploys the usability hub to `/usability/` on GitLab Pages.

### DR-003: Native Ant Design Components First

**Decision:** Always default to native Ant Design component behaviour. Only override when a specific NSW DDS requirement can't be achieved through antd's built-in props or theme config.

**Rationale:** Minimises custom CSS, keeps the codebase aligned with the internal component library (`@revenue-digital/nsw-component-library`), and simplifies upgrades. The internal library wraps antd components with NSW DDS theming — custom overrides bypass this layer and create maintenance debt.

**Reference:** Ant Design component API docs; NSW DDS Design System specifications.

---

## Layout & Navigation

### DR-004: Fixed App Shell with Scrollable Content

**Decision:** The masthead, header, and sidebar are pinned (`height: 100vh`, `overflow: hidden` on outer layout). Only the content area scrolls.

**Implementation:** Uses antd `Layout`, `Header`, `Sider`, `Content` with `overflow: auto` only on `Content`. Sidebar uses `overflow: hidden` to prevent nav scrolling.

**Rationale:** Users need persistent access to navigation and status information. Scrolling the entire page loses the sidebar context.

### DR-005: Split View Pattern for Detail Panels

**Decision:** Error Resolution and File Management use a 33/67 split layout (table left, detail panel right) instead of drawers.

**Rationale:** Split views keep context visible — users can see the table and detail simultaneously. Drawers overlay content and lose table context. The split ratio was tested at 25/75, 35/65, and 33/67 before settling on 33/67 for Error Resolution (detail-heavy) and 65/35 for File Management (table-heavy).

**Interaction:** Clicking a row opens the panel. Clicking the same row dismisses it. Panel content scrolls independently.

### DR-006: Breadcrumb Navigation in Split Panel

**Decision:** Use antd `Breadcrumb` in the split panel header for drill-down navigation (e.g. Transaction → Remitter payments).

**Rationale:** Ant Design recommends breadcrumbs in page/section headers for navigation hierarchy. The previous pattern of updating the main table on drill-down was confusing — users lost their place. Breadcrumbs in the panel header keep the main table stable and provide clear back-navigation.

**Reference:** Ant Design Breadcrumb component documentation.

---

## Data Display

### DR-007: StatusBadge with NSW DDS Brand Colours

**Decision:** Use a custom `StatusBadge` component with NSW DDS status token pairs (e.g. `#B81237` error on `#F7E7EB` background) instead of antd's default `Tag` colour presets.

**Statuses:** Imported (grey), Pending (orange), Processing (orange), Exported (green), Error (red), Suspense (red), Ready to export (blue).

**Rationale:** Antd's default colour presets don't match NSW DDS specifications. The StatusBadge uses NSW DDS tokens for colour, background, and icon, ensuring accessibility compliance with the design system's contrast ratios.

**Reference:** NSW DDS colour tokens — `status.error: #B81237`, `status.errorBg: #F7E7EB`, etc.

### DR-008: Dollar Sign Prefix on All Financial Values

**Decision:** All financial values display with `$` prefix. InputNumber fields use `formatter`/`parser` to include `$` inline with the value.

**Rationale:** Basic UX — financial values must be unambiguous. The `$` sits directly against the number (no space). Right-aligned in tables and forms.

### DR-009: DTG Format for Timestamps

**Decision:** Use DTG (Date-Time Group) format: `20MAR25 0645 AEST`.

**Rationale:** Consistent with government/operations conventions. Unambiguous timezone. Compact for table columns.

### DR-010: File Dates in Source Names

**Decision:** All payment source names include the file receipt date (e.g. "Australia Post AP Invoices 19/03/2025").

**Rationale:** Multiple files can arrive for the same source on different dates. The date disambiguates which file is being referenced, especially for the AusPost/SNSW timing mismatch scenario.

---

## Error Resolution

### DR-011: Editable vs Immutable Fields

**Decision:** Transaction ID, Amount, Bank BSB, Bank Account, Import date, Receipt date, and Status are immutable. Channel, Credit/Debit, Remitter, Details, Revenue type, and Return period are editable.

**Rationale:** Financial amounts and bank details are system-of-record fields that shouldn't be modified in the error resolution workflow. Status changes happen via the "Ready for export" checkbox, not direct editing.

### DR-012: Ready for Export Checkbox

**Decision:** A checkbox at the bottom of the detail panel marks a transaction as "Ready to export" instead of a status dropdown.

**Rationale:** The primary action in error resolution is to review and approve for export. A checkbox is a clearer affordance than finding "Ready to export" in a dropdown. The status field remains read-only to prevent accidental changes.

### DR-013: Save Button State Machine

**Decision:** Three-state button: hidden (no changes) → "Save" (changes pending) → "Saved" (green tick, auto-resets after 3s). No confirmation dialogue.

**Rationale:** Users requested the ability to save work incrementally. The confirmation modal added friction. The visual state change (Save → Saved with green tick) provides sufficient feedback.

### DR-014: Error Reason Banner

**Decision:** Error/Suspense transactions show a compact `Alert` banner (antd `banner` variant) at the top of the Details tab with the specific EPS error code and description.

**Rationale:** Users need to immediately see why a transaction errored. The banner variant is compact and doesn't require dismissal. Error codes follow the EPS codebase conventions (ERR-XXXX for errors, SUS-XXXX for suspense).

### DR-015: Remitter Drill-Down in Split Panel

**Decision:** Clicking the remitter link in the detail panel shows all that remitter's payments (across all statuses) in a table within the split panel. The main table is not affected.

**Rationale:** Users need to see a remitter's full payment history to resolve errors (e.g. duplicate payments, misallocations). Updating the main table lost context. The split panel drill-down keeps the error list stable.

---

## Import Reconciliation

### DR-016: Shorts and Overs for Date Mismatches Only

**Decision:** The reconciliation form only shows Australia Post and Service NSW entries — the two sources with timing mismatches between system and bank amounts.

**Rationale:** Other channels (BPAY, Direct Credit, etc.) reconcile automatically. The form focuses on the manual reconciliation work users actually need to do.

### DR-017: Editable Closing Balance

**Decision:** The bank statement closing balance is an editable InputNumber field.

**Rationale:** Users may need to adjust the closing balance if the bank statement differs from the system value.

### DR-018: Transfer Bucket Balancing

**Decision:** In the Daily Transfer Calculation, the total transfer is fixed at the closing balance. Changing one account's amount automatically adjusts the other to maintain the total.

**Rationale:** The total transfer must equal the closing balance. Auto-balancing prevents arithmetic errors and speeds up the workflow.

### DR-019: Save Draft + Complete Reconciliation

**Decision:** Two buttons: "Save draft" (secondary, saves immediately) and "Complete reconciliation" (primary, confirmation modal, locks the record).

**Rationale:** Users want to save work incrementally, leave, and return later. "Complete" is a deliberate action that locks the reconciliation.

### DR-020: Expandable Summary Table Rows

**Decision:** The Import Reconciliation summary table uses antd Table's built-in `children` property for expandable rows (e.g. multiple Direct Credit files nested under a parent row).

**Rationale:** Multiple files can arrive for the same source. Expandable rows show the breakdown without cluttering the default view. Rows are expanded by default (`defaultExpandAllRows`).

---

## File Management

### DR-021: Split View with Processing Timeline

**Decision:** Clicking a file row opens a split panel showing file details, a processing timeline (antd `Timeline`), and for error files, a "Logs" tab with verbose output.

**Rationale:** Users need to see the processing history of a file — when it was received, validated, parsed, and imported/exported. The timeline component naturally represents sequential processing stages.

### DR-022: BPAY CAF Error Detail

**Decision:** The BPAY error file shows detailed CAF-format-specific error information: line number, raw line data, field position overflow, trailer count mismatch, and resolution steps.

**Rationale:** Operations staff need to understand exactly what went wrong to contact the source (BPAY/CSL) with specific remediation instructions. Generic error messages are insufficient.

### DR-023: Manual Upload Button

**Decision:** A "Manual upload" button in the page header opens an antd `Upload.Dragger` modal for ad-hoc file uploads.

**Rationale:** Occasionally files need to be manually uploaded outside the automated batch process.

---

## Export Reconciliation

### DR-024: EPS vs RECOUPS Comparison

**Decision:** The export reconciliation table shows Revenue Type, EPS amount, RECOUPS amount, and Reconciled status — matching the legacy spreadsheet format.

**Rationale:** This is a direct replacement for the existing Excel-based reconciliation. Maintaining the same column structure reduces training overhead. The Voids section is separated with a distinct header.

---

## Theming & Branding

### DR-025: NSW DDS Error Colour Override

**Decision:** Set `colorError: #B81237` in the antd theme config to override antd's default red across all components (Alert, Badge, etc.).

**Rationale:** NSW DDS specifies `#B81237` as the error colour. Antd's default `#ff4d4f` doesn't meet NSW DDS specifications.

**Reference:** NSW DDS colour tokens; antd `ConfigProvider` theme customisation.

### DR-026: Test Mode Toggle

**Decision:** A red "Test" button at the bottom of the sidebar toggles test mode, which shows/hides the error alert on the Status page.

**Rationale:** Usability testing requires the ability to trigger specific states (e.g. file processing error) on demand without modifying code. The toggle persists in `sessionStorage` and communicates via a custom DOM event.

---

## Figma Integration

### DR-027: html-figma for Page Capture

**Decision:** Use the `html-figma` library to extract DOM styles from the usability hub and convert them to native Figma nodes.

**Rationale:** Direct DOM-to-Figma conversion produces editable vector nodes. Screenshot fallback is available for complex layouts that don't convert well.

### DR-028: Dedicated Routes for Variant States

**Decision:** Each page variant (e.g. split view open, upload modal visible, past reconciliations tab) has its own dedicated route with the state passed as a React prop.

**Rationale:** URL query params and click simulation in Playwright were unreliable for capturing variant states. Dedicated routes with hardcoded props render the correct state immediately on page load, making Figma capture deterministic.

---

## CI/CD

### DR-029: Path-Based CI Rules for Fork Builds

**Decision:** Fork build/security jobs only run when `antd-forks/` code changes.

**Rationale:** Saves ~5 minutes per pipeline for library-only changes. Fork builds are expensive (large `node_modules`, compilation).

### DR-030: Usability Hub Deployment to GitLab Pages

**Decision:** The CI pipeline builds the usability hub and deploys it to `/usability/` on GitLab Pages alongside Storybook.

**Rationale:** Provides a stable URL for usability testing sessions without requiring local development setup.


---

## Status Page — Files Received Table

### DR-031: Unified Files Received Table

**Decision:** Replace the separate "Awaiting export" and "Imported files" tables with a single "Files received" table showing all files with their status.

**Columns:** File type, File name, Status, Date received, Count, Amount.

**Rationale:** A single table gives users a complete view of all files in one place. Status pills (IMPORTED, EXPORTED, ERROR) distinguish file states visually. Reduces cognitive load vs scanning two separate tables.

### DR-032: Status Pills — Grey for Normal, Red for Errors

**Decision:** IMPORTED and EXPORTED use antd's `default` Tag colour (grey). ERROR uses `error` (red). Uppercase text, bold weight.

**Rationale:** Grey is neutral — imported and exported are expected states that don't need attention. Red draws the eye to errors that need action. Follows the NSW DDS principle of using colour purposefully for status communication.

### DR-033: Checkbox Selection with Export Action

**Decision:** Checkbox column on the left. EXPORTED rows have disabled checkboxes. IMPORTED rows are selectable. ERROR rows are disabled. "Export files" button in the Card header (using antd Card `extra` prop) — disabled when nothing selected, shows count when files are checked.

**Rationale:** Users need to select which imported files to export. Already-exported files can't be re-exported. Error files need resolution first. The button placement follows antd's toolbar pattern — primary actions right-aligned in the card header, not below the table.

**Reference:** Ant Design Card `title`/`extra` pattern; ProTable toolbar conventions.

### DR-034: ERROR Status Navigates to File Management

**Decision:** Clicking the ERROR status pill navigates to the File Management page.

**Rationale:** Users need to investigate and resolve file errors. The status pill is the natural affordance — it's the element that communicates the problem, so it should also be the path to resolution.

### DR-035: Morning Mode — Happy Path Testing

**Decision:** A "Morning" toggle in the sidebar sets all files to IMPORTED status with zero exports/errors, simulating the start-of-day state before any exports have run.

**Rationale:** Usability testing requires testing the happy path (all files imported, ready to export) separately from the error path. The toggle avoids maintaining separate data sets.

---

## Transaction List Updates

### DR-036: Column Naming Conventions

**Decision:** Standardised column names across the transaction table: Channel (payment channel), Transaction (ID, clickable), Trace (9-digit bank reference), Date, Client, Type (as Tag pill), Revenue Type, Period, Status, Amount (rightmost, right-aligned).

**Rationale:** Column names match the domain language used by NSW Revenue operations staff. Channel and Type render as antd Tag pills since they're predefined categorical values — visually distinct from free-text fields.

### DR-037: Amount Always Rightmost Column

**Decision:** Financial amount columns are always the rightmost column in any table, right-aligned, pinned with `fixed: 'right'` where horizontal scroll is enabled.

**Rationale:** Standard financial table convention. Users scan amounts by looking at the right edge. Pinning prevents the amount from scrolling off-screen.

---

## Link Styling

### DR-038: NSW DDS Link Style via Global Theme

**Decision:** Set `colorLink: #002664`, `colorLinkHover: #146CFD`, and `linkDecoration: 'underline'` in the antd theme config. Remove all inline link colour overrides.

**Rationale:** Consistent link styling across the entire app via theme, not per-component overrides. NSW DDS specifies brand dark for links with persistent underline for accessibility. The supplementary blue on hover provides clear interaction feedback.

**Reference:** NSW DDS link specifications; antd Typography `linkDecoration` token.

### DR-039: Drill-Down Links with Chevron Affordance

**Decision:** Links that trigger drill-down navigation (e.g. remitter name in error resolution) show a right chevron icon (`›`) and persistent underline to signal they lead somewhere.

**Rationale:** Plain text links have low affordance in data-dense tables. The chevron communicates "this takes you deeper" vs a regular link that might open a detail view.

---

## Remitter Drill-Down

### DR-040: Drill-Down in Split Panel with Breadcrumb

**Decision:** Clicking a remitter link in the error resolution detail panel shows that remitter's full payment history in a table within the same panel. Navigation uses antd Breadcrumb in the panel header.

**Previous pattern:** Drill-down updated the main table, losing the error list context.

**Rationale:** The main table should always show the error/suspense transactions. Remitter history is contextual information for resolving the current error — it belongs in the detail panel. Breadcrumb navigation (Transaction SR-XXX / Remitter Name) follows antd's recommended pattern for hierarchical navigation.

---

## Export Reconciliation

### DR-041: EPS vs RECOUPS Format

**Decision:** The export reconciliation table matches the legacy spreadsheet format: Revenue Type, EPS amount, RECOUPS amount, Reconciled status. Includes a Voids section with sub-totals and grand total.

**Rationale:** Direct replacement for the existing Excel-based reconciliation. Same column structure reduces training overhead. All 16 NSW Revenue revenue types represented.
