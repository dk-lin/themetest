# @revenue-digital/internal-component-library — Architecture Overview

A shared, publishable npm package that wraps Ant Design v5 components with NSW Digital Design System (DDS) theming and accessibility enhancements. Consumed by PSL-UI, EPS, and future Revenue Digital frontends. Published to GitLab's npm package registry; Storybook auto-deployed to GitLab Pages on `main`.

## Structure

```
internal-component-library/
├── src/
│   ├── index.ts                  ← Root barrel: re-exports all components + theme
│   ├── components/
│   │   ├── index.ts              ← Component barrel (all Nsw* exports)
│   │   ├── Nsw*.tsx              ← 47 component files
│   │   ├── Nsw*.stories.tsx      ← 40 Storybook stories
│   │   └── StatusBadge.tsx       ← One custom (non-antd-wrapper) component
│   └── theme/
│       ├── index.ts              ← nswTheme (Ant Design ThemeConfig) + nswTokens re-export
│       └── nswTokens.ts          ← Raw NSW DDS design tokens
├── .storybook/                   ← Storybook 10 config (react-vite, a11y addon, pseudo-states)
├── vite.config.ts                ← Library build (ES modules, externals react/antd/etc)
├── .gitlab-ci.yml                ← Build → Publish (on tag) → Pages (Storybook on main)
├── package.json                  ← @revenue-digital/internal-component-library
└── CHANGELOG.md
```

Two entry points are exported:

- `@revenue-digital/internal-component-library` → all components + theme
- `@revenue-digital/internal-component-library/theme` → just `nswTheme` + `nswTokens`

## Theme Layer (`src/theme/`)

**`nswTokens.ts`** — Single source of truth for NSW DDS v3.24.2 tokens:

- Brand colours (`#002664` dark, `#D7153A` accent, etc.)
- Grey scale, status colours (with background variants)
- Spacing (4px base grid), typography (Public Sans), borders, elevation, breakpoints, layout dimensions

**`index.ts`** — Maps those tokens into an Ant Design `ThemeConfig` object (`nswTheme`) with:

- Global tokens (colors, fonts, spacing, shadows, breakpoints)
- Per-component overrides (Button, Alert, Badge, Progress, Steps, Timeline, Result, Tag, Message, Notification, Layout, Menu)

Consumers wrap their app in `<ConfigProvider theme={nswTheme}>` and everything gets NSW DDS styling.

## Component Patterns

Three distinct wrapper patterns are used:

### 1. Thin pass-through

Re-exports the antd component with a typed props alias. No behavioral changes:

```
NswTable, NswCard, NswModal, NswDrawer, NswTooltip, NswPopconfirm,
NswSteps, NswTabs, NswPagination, NswCollapse, NswTimeline, NswDivider,
NswSpace, NswSpin, NswStatistic, NswDescriptions, NswMenu, NswSegmented,
NswBreadcrumb, NswCalendar, NswSkeleton, NswTree, NswDropdown
```

### 2. Accessibility-enhanced wrappers

Add ARIA roles, labels, error/helper text patterns:

- **NswLayout** — Adds `role="banner"`, `role="main"`, `role="contentinfo"`, `role="complementary"` to Header/Content/Footer/Sider
- **Form controls** (`NswInput`, `NswTextArea`, `NswInputNumber`, `NswSelect`, `NswDatePicker`, `NswRangePicker`, `NswCascader`, `NswTreeSelect`, `NswCheckbox`, `NswRadio`, `NswSwitch`, `NswUpload`, `NswRate`, `NswSlider`) — Add `label`, `helperText`, `error` props with `aria-describedby`, `aria-invalid`, `aria-required`, `role="alert"` on errors
- **NswProTable** — Wraps in `role="region"` with `aria-label`

### 3. Behaviorally opinionated wrappers

Change defaults or API surface:

- **NswButton** — Replaces antd's `type` prop with `variant` enum (`primary`/`secondary`/`danger`/`ghost`)
- **NswAlert** — Forces `showIcon` always on (NSW DDS: never rely on colour alone)
- **NswForm** — Defaults to `layout="vertical"`, custom required mark styling, bridges error state to child controls
- **NswTag** — Adds `variant` prop (`default`/`info`/`success`/`warning`/`error`) with NSW DDS colour mapping
- **StatusBadge** — Fully custom component (not a direct antd wrapper) — renders a styled Tag with icon for status types (`success`/`error`/`warning`/`info`/`pending`)
- **NswProTable** — Defaults to `size="large"` and `search.labelWidth="auto"`

## Component Inventory (47 components)

| Category | Components |
|---|---|
| **Buttons** | `NswButton` |
| **Status & Feedback** | `StatusBadge` · `NswAlert` · `NswProgress` · `NswProgressStepper` · `NswSpin` · `NswResult` · `NswSkeleton` |
| **Form** | `NswForm` · `NswForm.Item` |
| **Form Controls** | `NswInput` · `NswTextArea` · `NswInputNumber` · `NswSelect` · `NswDatePicker` · `NswRangePicker` · `NswCheckbox` · `NswCheckboxGroup` · `NswRadio` · `NswRadioGroup` · `NswSwitch` · `NswUpload` · `NswDragger` · `NswCascader` · `NswTreeSelect` · `NswRate` · `NswSlider` |
| **Data Display** | `NswTable` · `NswProTable` · `NswCard` · `NswStatistic` · `NswDescriptions` · `NswEmpty` · `NswTypography` (Title/Text/Paragraph/Link) · `NswCollapse` · `NswTimeline` · `NswTooltip` · `NswPopconfirm` · `NswAvatar` · `NswBadge` · `NswTag` · `NswList` · `NswTree` · `NswImage` · `NswCalendar` |
| **Navigation** | `NswTabs` · `NswPagination` · `NswBreadcrumb` · `NswSteps` · `NswMenu` · `NswDropdown` · `NswSegmented` |
| **Overlays** | `NswModal` · `NswDrawer` |
| **Layout** | `NswLayout` (Header/Footer/Content/Sider) · `NswSpace` · `NswDivider` |

Every component exports its props type as `Nsw<Name>Props`. `NswProTable` also re-exports `ProColumns`.

## What's NOT Included

- No routing, Redux, HTTP/API layer, or business logic
- No content/i18n system (no `getContent()`)
- No app-specific components (headers with logos, footers with links, error modals, loaders)
- No Ant Pro components beyond `ProTable` — no `ProLayout`, `ProForm`, `ProDescriptions`, `PageContainer`
- No form validation logic (validators live in PSL-UI's `antComponent/validator/`)
- No utility functions (date formatting, currency, ABN validation — those are in PSL-UI)
- Antd components without Nsw wrappers yet: `Notification`, `Message`, `Popover`, `Affix`, `BackTop`, `Anchor`, `FloatButton`, `Watermark`, `Tour`, `QRCode`, `ColorPicker`, `Transfer`, `Mentions`, `AutoComplete`, `InputOTP`

## Where Are the Ant Components?

`antd ^5.12` and `@ant-design/pro-table ^3` are **peer dependencies** — not bundled. The library expects the consuming app to provide them. Each `Nsw*` component imports from `antd` or `@ant-design/pro-table` internally, wraps it, and re-exports.

The Vite build config externalizes `react`, `antd`, `@ant-design/icons`, `@ant-design/pro-table`, `@ant-design/pro-provider`, `styled-components`, and `dayjs` — so the published `dist/` contains only wrapper code and theme tokens.

## CI/CD

- **Build stage** — `npm ci` → `typecheck` → `vite build` (on every push)
- **Publish stage** — Publishes to GitLab npm registry (on tags matching `v*`)
- **Pages stage** — Builds and deploys Storybook to GitLab Pages (on `main`)
