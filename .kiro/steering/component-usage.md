---
inclusion: auto
---

# Component Library Usage & Design Principles

## Purpose

The `@revenue-digital/internal-component-library` is the single source of truth for UI components across all Revenue Digital applications. It wraps Ant Design with NSW Digital Design System (DDS) theming and tokens. Every consuming app — including the usability hub — must use these components to ensure consistency, accessibility, and maintainability.

## Import Paths

**Usability hub (same repo):**
```tsx
import { StatusBadge, NswTable, NswCard } from '../../../src/components';
import { nswTokens } from '../../../src/theme/nswTokens';
```

**External consuming apps:**
```tsx
import { StatusBadge, NswTable, NswCard } from '@revenue-digital/internal-component-library';
import { nswTheme, nswTokens } from '@revenue-digital/internal-component-library/theme';
```

## Rules

### 1. Always use library components
Never import directly from `antd` when an Nsw-prefixed wrapper exists. The library handles theming, accessibility attributes, and NSW DDS compliance.

### 2. Never hardcode values
All colours, spacing, typography sizes, weights, and border radii must reference `nswTokens`. No hex codes, no pixel literals, no magic numbers.

### 3. Use StatusBadge for all status indicators
The library's `StatusBadge` implements the NSW DDS Status Label spec (solid-fill pill, bold text, 999px radius). Never create local Tag-based status components. Map your status strings to the library's `StatusType`: success, error, warning, info, neutral, pending.

### 4. Follow NSW DDS component specs
When implementing a UI pattern, check the NSW DDS first:
- https://designsystem.nsw.gov.au/components/
- Figma working file for component variants
- GEL library (gel.service.nsw.gov.au) for Service NSW patterns

If the library doesn't have a component for a pattern, add it to the library — don't create one-off local implementations.

### 5. No custom styling overrides
Do not override component styles with inline CSS that contradicts the theme. If a component doesn't look right, the fix belongs in the library's theme config or component implementation — not in the consuming app.

### 6. Typography hierarchy uses tokens only
- Page titles: `nswTokens.typography.size.xl` (18px), bold
- Section/card titles: `nswTokens.typography.size.md` (14px), semibold
- Body/labels: `nswTokens.typography.size.md` (14px), regular
- Secondary labels: Use Ant's `type="secondary"` or `nswTokens.grey['02']`
- Small text: `nswTokens.typography.size.sm` (13px)

### 7. Colour usage
- Status colours: Only via `StatusBadge` or `nswTokens.status.*`
- Text: `nswTokens.grey['01']` (primary), `nswTokens.grey['02']` (secondary)
- Backgrounds: `nswTokens.grey.white`, `nswTokens.grey.offWhite`
- Borders: Use theme's `colorBorder` token (applied via ConfigProvider)
- Brand: `nswTokens.brand.dark` for primary actions and links

### 8. Table usage

Two table components are available. Use the right one for the context:

**`NswProTable` (ProTable)** — for primary data views with toolbar capabilities:
- Transaction reports, search results, file management lists
- Provides: column settings, density toggle, fullscreen, toolbar search, export button
- Use when: the table IS the page content and users need to customise their view

**`NswTable` (Table)** — for simple data display:
- Summary tables, reconciliation data, reference lists, drill-down child views
- Default styling: no `bordered`, no `size` prop (uses theme defaults)
- No vertical borders (row dividers only)
- Use when: the table displays fixed data without user customisation needs

**Never use:**
- `bordered` prop on standard tables
- `size="small"` or `size="middle"` — let the theme handle cell padding
- Custom table styling that contradicts the theme

### 9. Anti-patterns to avoid
- ❌ Creating local wrapper components that duplicate library functionality
- ❌ Using `style={{ color: '#B81237' }}` instead of `nswTokens.status.error`
- ❌ Using `fontSize: 14` instead of `nswTokens.typography.size.md`
- ❌ Importing `Tag` from antd and styling it as a status indicator
- ❌ Using `type="secondary"` for labels that need to be readable (contrast too low)
- ❌ Mixing Ant's default theme values with NSW DDS tokens
- ❌ Adding `!important` overrides to component styles

### 10. When to extend the library
Add a new component to `src/components/` when:
- A pattern is used in 2+ places across apps
- The NSW DDS defines a component we don't have yet
- A Figma design introduces a new reusable element

Always add a `.stories.tsx` file and export from `src/components/index.ts`.

## Component Inventory

| Category | Components |
|---|---|
| **Status** | StatusBadge |
| **Data Display** | NswTable, NswProTable, NswCard, NswTag, NswStatistic, NswDescriptions, NswTimeline, NswBadge, NswList, NswCollapse, NswTree, NswImage, NswCalendar |
| **Typography** | NswText, NswTitle, NswParagraph, NswLink |
| **Form** | NswForm, NswInput, NswTextArea, NswInputNumber, NswSelect, NswDatePicker, NswRangePicker, NswCheckbox, NswRadio, NswSwitch, NswUpload, NswDragger, NswCascader, NswTreeSelect, NswRate, NswSlider |
| **Navigation** | NswTabs, NswPagination, NswBreadcrumb, NswSteps, NswMenu, NswDropdown, NswSegmented |
| **Feedback** | NswAlert, NswModal, NswDrawer, NswProgress, NswProgressStepper, NswSpin, NswResult, NswSkeleton, NswTooltip, NswPopconfirm |
| **Layout** | NswLayout, NswSpace, NswDivider |
| **Buttons** | NswButton |
