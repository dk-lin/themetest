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
react ^18 · react-dom ^18 · antd 5.29.3 · @ant-design/icons 5.6.1
@ant-design/pro-table 3.21.0 · @ant-design/pro-provider 2.16.2
styled-components ^5 · dayjs ^1
```

> **Pinned versions:** The antd ecosystem packages are pinned to exact versions matching our internal fork. See [Ant Design Fork](#ant-design-fork) below.

## Ant Design Fork

The antd source code is forked into this repo under `antd-forks/` using `git subtree`. This gives us source-level control for security vetting — updates flow from upstream through review before reaching consuming apps.

### Forked Repos

| Directory | Upstream | Pinned Version |
|---|---|---|
| `antd-forks/ant-design` | [ant-design/ant-design](https://github.com/ant-design/ant-design) | `5.29.3` |
| `antd-forks/ant-design-icons` | [ant-design/ant-design-icons](https://github.com/ant-design/ant-design-icons) | `5.6.1` (commit `c40b685d`) |
| `antd-forks/pro-components` | [ant-design/pro-components](https://github.com/ant-design/pro-components) | `3.21.0` |

### Upstream Sync

Remotes are configured for pulling upstream updates:

```bash
# Example: update antd to 5.30.0
git subtree pull --prefix=antd-forks/ant-design upstream-antd 5.30.0 --squash

# Example: update pro-components
git subtree pull --prefix=antd-forks/pro-components upstream-pro '@ant-design/pro-table@3.22.0' --squash

# Icons (no version tags — fetch master, find commit, then pull)
git fetch upstream-icons
git subtree pull --prefix=antd-forks/ant-design-icons upstream-icons <commit-sha> --squash
```

After syncing, update the pinned versions in `package.json` to match.

See `docs/antd-fork-plan.md` for the full strategy, build system notes, and security scanning plan.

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

## Publishing a New Version

The library is published to the [GitLab Package Registry](https://gitlab.com/nsw-department-of-customer-service/nsw-dcs/nswrevenue/revenuedigital/payments-and-finance/internal-component-library/-/packages) automatically by CI when a version tag (`v*`) is pushed. No manual `npm publish` is needed.

### How It Works

1. The `publish` job in `.gitlab-ci.yml` only runs on tags matching `^v\d+` (e.g. `v0.3.0`).
2. It writes a `.npmrc` with the `CI_JOB_TOKEN` for authentication, builds the library, and runs `npm publish`.
3. The package appears in the GitLab Package Registry and consumers can install it.

### Step-by-Step: Release a New Version

#### 1. Ensure your changes are merged to `main`

All feature/fix branches should be merged via MR before releasing. The tag must be created on `main`.

```bash
git checkout main
git pull origin main
```

#### 2. Bump the version

This project uses [standard-version](https://github.com/conventional-changelog/standard-version) which reads your [Conventional Commits](https://www.conventionalcommits.org/) to determine the version bump and generate the changelog.

```bash
# Automatic bump based on commit types (feat → minor, fix → patch):
npm run release

# Or force a specific bump:
npm run release:minor    # e.g. 0.2.1 → 0.3.0
npm run release:major    # e.g. 0.2.1 → 1.0.0
```

This does three things automatically:
- Bumps `version` in `package.json`
- Updates `CHANGELOG.md` with entries from conventional commits
- Creates a git commit (`chore(release): X.Y.Z`) and a git tag (`vX.Y.Z`)

#### 3. Push the commit and tag

```bash
git push origin main --follow-tags
```

> `--follow-tags` pushes the annotated tag along with the commit in a single command.

#### 4. Monitor the pipeline

Go to **Build → Pipelines** in GitLab. You should see a pipeline triggered by the `vX.Y.Z` tag. Wait for the `publish` stage to complete with a green checkmark.

#### 5. Verify the package

Go to **Deploy → Package Registry** and confirm the new version appears.

### Consuming the New Version

In the consuming project, update the version:

```bash
npm install @revenue-digital/internal-component-library@X.Y.Z
```

Or update `package.json` manually and run `npm install`.

### Commit Message Conventions

The version bump and changelog are driven by commit prefixes:

| Prefix | Effect | Changelog Section |
|---|---|---|
| `feat:` | Minor bump (0.2.0 → 0.3.0) | Features |
| `fix:` | Patch bump (0.2.0 → 0.2.1) | Bug Fixes |
| `perf:` | Patch bump | Performance |
| `feat!:` or `BREAKING CHANGE:` | Major bump (0.2.0 → 1.0.0) | Breaking Changes |
| `refactor:`, `chore:`, `docs:`, `style:`, `test:`, `ci:` | No bump, hidden from changelog | — |

### Troubleshooting Publish Failures

| Symptom | Cause | Fix |
|---|---|---|
| `ENEEDAUTH` in publish job | `.npmrc` auth token not set correctly | Ensure the `publish` job writes `.npmrc` **before** `npm ci`. Check that `CI_JOB_TOKEN` is available (it's automatic for GitLab CI). |
| Tag pipeline doesn't appear | Tag not pushed | Run `git push origin vX.Y.Z` explicitly. Verify with `git ls-remote --tags origin`. |
| `403 Forbidden` on publish | Package with same version already exists | You cannot overwrite a published version. Bump to a new version instead. |
| Pipeline runs but no publish job | Tag doesn't match `^v\d+` | Ensure the tag starts with `v` followed by a digit, e.g. `v0.3.0`. Tags like `release-0.3.0` won't trigger it. |
| Publish succeeds but consumers get 404 | Consumers using wrong registry URL | Consumers must use the **project-level** endpoint. See [Install](#install). |

### Quick Reference

```bash
# Full release flow (from main):
git checkout main
git pull origin main
npm run release            # or release:minor / release:major
git push origin main --follow-tags

# Check current version:
node -p "require('./package.json').version"

# List all tags:
git tag --sort=version:refname

# Check latest tag:
git describe --tags --abbrev=0
```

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
4. Use [conventional commit messages](#commit-message-conventions) (e.g. `feat: add NswTimePicker`, `fix: correct NswButton hover colour`)
5. Ensure `npm run typecheck && npm run build` pass
6. MR → review → merge
7. Follow [Publishing a New Version](#publishing-a-new-version) to release
