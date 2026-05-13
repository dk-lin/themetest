# Work Log — internal-component-library

## 2026-03-20 — Page templates for Storybook

### What was done
Added 17 full-page template stories under `src/templates/` matching all pages from the Ant Design Pro preview site. All use a shared `PageShell` component with correct dark sidebar / light content theming.

#### Shared infrastructure
- `PageShell.tsx` — Dark sidebar (brand.dark #002664, white menu text), light content area (offWhite #F2F2F2). Full nav menu matching Ant Pro structure. Style guide comments documenting light/dark rules.

#### Templates (Storybook: Page Templates/...)

| Category | Template | File | Storybook Path |
|---|---|---|---|
| Dashboard | Analysis | `DashboardAnalysis.stories.tsx` | Dashboard/Analysis |
| Dashboard | Monitor | `DashboardMonitor.stories.tsx` | Dashboard/Monitor |
| Dashboard | Workplace | `DashboardPage.stories.tsx` | Dashboard/Workplace |
| Form | Basic Form | `BasicForm.stories.tsx` | Form/Basic Form |
| Form | Step Form | `StepFormPage.stories.tsx` | Form/Step Form |
| Form | Advanced Form | `AdvancedForm.stories.tsx` | Form/Advanced Form |
| List | Table List | `CrudTablePage.stories.tsx` | List/Table List |
| List | Basic List | `BasicList.stories.tsx` | List/Basic List |
| List | Card List | `ListPage.stories.tsx` | List/Card List |
| List | Search | `SearchList.stories.tsx` | List/Search |
| Profile | Basic | `DetailPage.stories.tsx` | Profile/Basic |
| Profile | Advanced | `ProfileAdvanced.stories.tsx` | Profile/Advanced |
| Result | Success | `ResultSuccess.stories.tsx` | Result/Success |
| Result | Fail | `ResultFail.stories.tsx` | Result/Fail |
| Exception | 403/404/500 | `ExceptionPages.stories.tsx` | Exception |
| Account | Center | `AccountCenter.stories.tsx` | Account/Center |
| Account | Settings | `AccountSettings.stories.tsx` | Account/Settings |

### Theme fix
Previous templates used white sidebar with dark-themed Menu tokens (white text on white = invisible). Fixed by:
1. Creating `PageShell` with dark sidebar matching Menu theme config
2. Using `nswTokens` consistently — no hardcoded hex values
3. Light content area uses grey['01'] for text, grey['02'] for secondary text
4. AccountSettings uses antd Menu directly (not NswMenu) for light-background settings nav

### Verification
- `npm run typecheck` — clean
- `npm run build` — success, 56 modules (templates excluded from build)

---

## 2026-03-20 — Local dev setup

### What was done
- Verified existing state: `node_modules` present, git remotes configured (`origin`, `upstream-antd`, `upstream-icons`, `upstream-pro`)
- Updated `.npmrc`: replaced `${CI_PROJECT_ID}` with hardcoded `79709137` for local development
- `npm install` — clean, all deps up to date
- `npm run typecheck` — 0 errors
- `npm run build` — success (56 modules, 5.86s)

### Environment
- Node v24.11.1, npm 11.6.2
- macOS

### .npmrc change (local dev only)
The `.npmrc` now uses the literal project ID `79709137` instead of `${CI_PROJECT_ID}`. The CI pipeline overwrites `.npmrc` at publish time (see `.gitlab-ci.yml` publish stage), so this change is safe for local use. Do not commit this to `main` — the CI variable form is correct for pipeline use.

### Auth note
`${CI_JOB_TOKEN}` is left in `.npmrc`. Locally it resolves to empty, which is fine for reading public packages. For private registry reads, set a PAT:
```
export CI_JOB_TOKEN=glpat-xxxxxxxxxxxxxxxxxxxx
```
Or add a second line to `.npmrc`:
```
//gitlab.com/api/v4/projects/79709137/packages/npm/:_authToken=glpat-xxxxxxxxxxxxxxxxxxxx
```
