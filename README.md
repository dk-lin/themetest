# @revenue-digital/internal-component-library

NSW Digital Design System (DDS) themed [Ant Design](https://ant.design/) component library for Revenue Digital applications.

All components apply NSW DDS design tokens (colours, typography, spacing, elevation) via Ant Design's `ConfigProvider` theming — ensuring visual consistency across PSL-UI, EPS, and future frontends without duplicating wrapper code.

## Install

### 1. Configure registry

Add to your project's `.npmrc`:

```
@revenue-digital:registry=https://gitlab.com/api/v4/packages/npm/
```

For local development, add a personal access token (scope: `read_api`):

```
//gitlab.com/api/v4/packages/npm/:_authToken=<YOUR_PAT>
```

CI pipelines use `CI_JOB_TOKEN` automatically.

### 2. Install

```bash
npm install @revenue-digital/internal-component-library
```

Peer dependencies (must already be in your project):

```
react ^18 · react-dom ^18 · antd ^5.12 · @ant-design/icons ^5
@ant-design/pro-table ^3 · @ant-design/pro-provider ^2
styled-components ^5 · dayjs ^1
```

## Usage

```tsx
import { ConfigProvider } from 'antd';
import { nswTheme } from '@revenue-digital/internal-component-library/theme';
import { NswButton, NswTable } from '@revenue-digital/internal-component-library';

const App = () => (
  <ConfigProvider theme={nswTheme}>
    <NswButton variant="primary">Submit</NswButton>
  </ConfigProvider>
);
```

### Theme only

```tsx
import { nswTheme, nswTokens } from '@revenue-digital/internal-component-library/theme';
```

`nswTheme` is a ready-to-use Ant Design `ThemeConfig`. `nswTokens` exposes the raw NSW DDS token values for custom styling.

## Component Inventory

| Category | Components |
|---|---|
| **Buttons** | NswButton |
| **Status & Feedback** | StatusBadge · NswAlert · NswProgress · NswProgressStepper · NswSpin · NswResult · NswSkeleton |
| **Form Controls** | NswInput · NswTextArea · NswInputNumber · NswSelect · NswDatePicker · NswRangePicker · NswCheckbox · NswCheckboxGroup · NswRadio · NswRadioGroup · NswSwitch · NswUpload · NswDragger · NswCascader · NswTreeSelect · NswRate · NswSlider |
| **Data Display** | NswTable · NswProTable · NswCard · NswStatistic · NswDescriptions · NswEmpty · NswTypography · NswCollapse · NswTimeline · NswTooltip · NswPopconfirm · NswAvatar · NswBadge · NswTag · NswList · NswTree · NswImage · NswCalendar |
| **Navigation** | NswTabs · NswPagination · NswBreadcrumb · NswSteps · NswMenu · NswDropdown · NswSegmented |
| **Overlays** | NswModal · NswDrawer |
| **Layout** | NswLayout · NswSpace · NswDivider |

Every component re-exports its Ant Design props interface as `Nsw<Name>Props` for full type safety.

## Storybook

```bash
npm run storybook        # dev server on :6006
npm run build-storybook  # static build
```

Storybook is auto-deployed to GitLab Pages on every push to `main`.

## Development

```bash
npm install
npm run typecheck   # full type check (including stories)
npm run build       # tsc + vite library build → dist/
```

## Release

Tagging triggers the CI publish pipeline:

```bash
npm version patch   # bumps package.json, creates git tag
git push && git push --tags
```

The `publish` stage in `.gitlab-ci.yml` runs on tags matching `v*` and publishes to the GitLab npm package registry.

## Contributing

1. Create a feature branch from `main`
2. Add/modify components in `src/components/` with a matching `.stories.tsx`
3. Export new components from `src/components/index.ts`
4. Ensure `npm run typecheck && npm run build` pass
5. MR → review → merge → tag release
