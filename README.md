# @revenue-digital/internal-component-library

NSW Digital Design System (DDS) themed [Ant Design](https://ant.design/) component library for Revenue Digital applications.

All components apply NSW DDS design tokens (colours, typography, spacing, elevation) via Ant Design's `ConfigProvider` theming — ensuring visual consistency across PSL-UI, EPS, and future frontends without duplicating wrapper code.

## Install

### 1. Find the project ID

Open the [internal-component-library project](https://gitlab.com/nsw-department-of-customer-service/nsw-dcs/nswrevenue/revenuedigital/payments-and-finance/internal-component-library) in GitLab. The numeric **Project ID** is shown below the project name on the main page (or under Settings → General).

### 2. Configure registry

Add to your project's `.npmrc`, replacing `<PROJECT_ID>` with the numeric ID from step 1:

```
@revenue-digital:registry=https://gitlab.com/api/v4/projects/<PROJECT_ID>/packages/npm/
//gitlab.com/api/v4/projects/<PROJECT_ID>/packages/npm/:_authToken=${CI_JOB_TOKEN}
```

For **local development**, create a personal access token (scope: `read_api`) and add a second `.npmrc` line (or use an environment variable):

```
//gitlab.com/api/v4/projects/<PROJECT_ID>/packages/npm/:_authToken=<YOUR_PAT>
```

> **Why project-level?** The npm scope `@revenue-digital` doesn't match the GitLab root namespace, so the instance-level endpoint (`/api/v4/packages/npm/`) cannot resolve the package. The project-level endpoint is required.

### 3. Install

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

Both exports are also available from the root import if you prefer:

```tsx
import { nswTheme, nswTokens } from '@revenue-digital/internal-component-library';
```

## Component Inventory

| Category | Components |
|---|---|
| **Buttons** | NswButton |
| **Status & Feedback** | StatusBadge · NswAlert · NswProgress · NswProgressStepper · NswSpin · NswResult · NswSkeleton |
| **Form** | NswForm · NswFormItem |
| **Form Controls** | NswInput · NswTextArea · NswInputNumber · NswSelect · NswDatePicker · NswRangePicker · NswCheckbox · NswCheckboxGroup · NswRadio · NswRadioGroup · NswSwitch · NswUpload · NswDragger · NswCascader · NswTreeSelect · NswRate · NswSlider |
| **Data Display** | NswTable · NswProTable · NswCard · NswStatistic · NswDescriptions · NswEmpty · NswTypography (NswTitle · NswText · NswParagraph · NswLink) · NswCollapse · NswTimeline · NswTooltip · NswPopconfirm · NswAvatar · NswBadge · NswTag · NswList · NswTree · NswImage · NswCalendar |
| **Navigation** | NswTabs · NswPagination · NswBreadcrumb · NswSteps · NswMenu · NswDropdown · NswSegmented |
| **Overlays** | NswModal · NswDrawer |
| **Layout** | NswLayout · NswSpace · NswDivider |

Every component re-exports its Ant Design props interface as `Nsw<Name>Props` for full type safety. `NswProTable` also re-exports the `ProColumns` type.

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

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `npm install` returns **401 Unauthorized** | Missing or expired auth token | Ensure your `.npmrc` has a valid PAT with `read_api` scope. Regenerate if expired. |
| `npm install` returns **404 Not Found** | Wrong registry URL | You must use the **project-level** endpoint (`/api/v4/projects/<PROJECT_ID>/packages/npm/`). The instance-level endpoint does not work for this package — see [Install](#install). |
| `ERR_PACKAGE_PATH_NOT_EXPORTED` for `./theme` | Outdated package version | Update to ≥ 0.3.0. Earlier versions had a build bug that omitted `dist/theme/index.js`. As a workaround, import from the root: `import { nswTheme } from '@revenue-digital/internal-component-library'`. |
| Peer dependency warnings | Missing peer deps | Install the peer dependencies listed above. `@ant-design/pro-table` and `@ant-design/pro-provider` are only needed if you use `NswProTable`. |
| `CI_JOB_TOKEN` auth fails in consuming pipeline | Missing CI/CD job token scope | In the **consuming** project, go to Settings → CI/CD → Token Access and add this project to the allowlist. |

## Contributing

1. Create a feature branch from `main`
2. Add/modify components in `src/components/` with a matching `.stories.tsx`
3. Export new components from `src/components/index.ts`
4. Ensure `npm run typecheck && npm run build` pass
5. MR → review → merge → tag release
