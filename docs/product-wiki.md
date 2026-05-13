# Internal Component Library — Product Wiki

`@revenue-digital/internal-component-library`

> A shared, NSW Digital Design System (DDS) themed UI toolkit for Revenue Digital applications, published as a private npm package to our GitLab registry.

---

## What Is It?

The internal component library is a **private npm package** that provides 47 pre-built, NSW DDS-branded React components for use across Revenue Digital frontends (PSL-UI, EPS, and future applications).

It is built on top of [Ant Design v5](https://ant.design/) — the most widely used enterprise React component library — and applies NSW brand colours, typography (Public Sans), spacing, elevation, and accessibility enhancements automatically through Ant Design's theming system.

**For non-technical stakeholders:** Think of it as a "brand kit for developers." Instead of a PDF style guide that teams interpret differently, it's working code that enforces the NSW look and feel automatically. Every button, form, table, and modal comes pre-styled and accessible out of the box.

### Why It Exists

- Multiple frontends need NSW DDS styling — without a shared library, each team re-implements the same components
- Eliminates inconsistent look & feel, duplicated effort, and accessibility gaps across applications
- Third-party UI dependencies (Ant Design) require security vetting before use in government systems
- Centralises supply chain control for the entire antd ecosystem

---

## How It Works

```
┌──────────────────────────────────────────────────┐
│  Your Application (PSL-UI, EPS, etc.)            │
│                                                  │
│  ┌────────────────────────────────────────────┐  │
│  │  <ConfigProvider theme={nswTheme}>         │  │
│  │                                            │  │
│  │  NswButton · NswTable · NswForm · ...      │  │
│  └────────────────────────────────────────────┘  │
│                                                  │
│  npm install @revenue-digital/                   │
│    internal-component-library                    │
└──────────────────────────────────────────────────┘
```

1. Install the package from our internal GitLab npm registry
2. Wrap your app root in `<ConfigProvider theme={nswTheme}>`
3. Import and use `Nsw*` components — they are already branded and accessible

The library itself contains only wrapper code and theme tokens. Ant Design, React, and other dependencies are **peer dependencies** — they are not bundled into the package. The consuming application provides them.

---

## Package Details

| Property | Value |
|---|---|
| Package name | `@revenue-digital/internal-component-library` |
| Current version | `0.2.1` |
| Registry | GitLab project-level npm registry |
| Module format | ES Modules |
| Entry points | `.` (all components + theme), `./theme` (theme only) |
| Build tooling | TypeScript + Vite (library mode) |
| Peer dependencies | `react ^18`, `react-dom ^18`, `antd 5.29.3`, `@ant-design/icons 5.6.1`, `@ant-design/pro-table 3.21.0`, `@ant-design/pro-provider 2.16.2`, `styled-components ^5`, `dayjs ^1` |

### Two Export Paths

```tsx
// Everything — components + theme
import { NswButton, NswTable, nswTheme } from '@revenue-digital/internal-component-library';

// Theme only
import { nswTheme, nswTokens } from '@revenue-digital/internal-component-library/theme';
```

---

## Component Inventory

47 components across 8 categories:

| Category | Components |
|---|---|
| **Buttons** | NswButton (primary / secondary / danger / ghost variants) |
| **Status & Feedback** | StatusBadge, NswAlert, NswProgress, NswProgressStepper, NswSpin, NswResult, NswSkeleton |
| **Form** | NswForm, NswForm.Item |
| **Form Controls** | NswInput, NswTextArea, NswInputNumber, NswSelect, NswDatePicker, NswRangePicker, NswCheckbox, NswCheckboxGroup, NswRadio, NswRadioGroup, NswSwitch, NswUpload, NswDragger, NswCascader, NswTreeSelect, NswRate, NswSlider |
| **Data Display** | NswTable, NswProTable, NswCard, NswStatistic, NswDescriptions, NswEmpty, NswTypography (Title/Text/Paragraph/Link), NswCollapse, NswTimeline, NswTooltip, NswPopconfirm, NswAvatar, NswBadge, NswTag, NswList, NswTree, NswImage, NswCalendar |
| **Navigation** | NswTabs, NswPagination, NswBreadcrumb, NswSteps, NswMenu, NswDropdown, NswSegmented |
| **Overlays** | NswModal, NswDrawer |
| **Layout** | NswLayout (Header/Content/Footer/Sider), NswSpace, NswDivider |

Every component exports its props type as `Nsw<Name>Props` for full TypeScript autocompletion. `NswProTable` also re-exports the `ProColumns` type.

### Component Wrapper Patterns

Components follow one of three patterns:

**1. Thin pass-through** — Re-exports the Ant Design component with a typed props alias. No behavioural changes. Examples: NswTable, NswCard, NswModal, NswDrawer, NswTabs, NswSteps.

**2. Accessibility-enhanced** — Adds `label`, `helperText`, `error`, and `required` props with automatic ARIA wiring (`aria-describedby`, `aria-invalid`, `aria-required`, `role="alert"` on errors). Examples: NswInput, NswSelect, NswDatePicker, NswCheckbox, NswRadio, NswSwitch, NswUpload, and all other form controls.

**3. Behaviourally opinionated** — Changes defaults or API surface to align with NSW DDS requirements:
- **NswButton** — Replaces antd's `type` prop with a `variant` enum (`primary`/`secondary`/`danger`/`ghost`)
- **NswAlert** — Forces `showIcon` always on (NSW DDS: never rely on colour alone)
- **NswForm** — Defaults to `layout="vertical"` with NSW-styled required marks
- **NswTag** — Adds `variant` prop (`default`/`info`/`success`/`warning`/`error`) with NSW DDS colour mapping
- **StatusBadge** — Fully custom component (not an antd wrapper) for status display
- **NswLayout** — Adds semantic ARIA roles (`banner`, `main`, `contentinfo`, `complementary`)

---

## Built-In Accessibility

Accessibility compliance is baked in, not bolted on:

- Form controls include `label`, `helperText`, and `error` props with automatic ARIA attribute wiring
- NswLayout sub-components add semantic roles (`role="banner"`, `role="main"`, `role="contentinfo"`)
- NswAlert always renders with an icon (NSW DDS requirement — never rely on colour alone)
- NswProTable wraps in `role="region"` with `aria-label`
- Storybook includes the `@storybook/addon-a11y` addon for automated accessibility auditing during development

---

## How Teams Install and Use It

### For Developers — 3 Steps

**Step 1: Configure `.npmrc`**

Add to your project's `.npmrc`:

```ini
@revenue-digital:registry=https://gitlab.com/api/v4/projects/<PROJECT_ID>/packages/npm/
//gitlab.com/api/v4/projects/<PROJECT_ID>/packages/npm/:_authToken=${CI_JOB_TOKEN}
```

For local development, use a GitLab Personal Access Token (scope: `read_api`) instead of `CI_JOB_TOKEN`.

> The project-level registry endpoint is required because the `@revenue-digital` scope does not match the GitLab root namespace.

**Step 2: Install**

```bash
npm install @revenue-digital/internal-component-library
```

Ensure peer dependencies are present in your project (`react`, `react-dom`, `antd`, `@ant-design/icons`, etc.).

**Step 3: Apply the theme and use components**

```tsx
import { ConfigProvider } from 'antd';
import { nswTheme } from '@revenue-digital/internal-component-library/theme';
import { NswButton, NswInput } from '@revenue-digital/internal-component-library';

const App = () => (
  <ConfigProvider theme={nswTheme}>
    <NswButton variant="primary">Submit</NswButton>
    <NswInput label="Business name" required helperText="As registered with ASIC" />
  </ConfigProvider>
);
```

### For CI/CD Pipelines

Authentication uses `CI_JOB_TOKEN` — no secrets to manage. The consuming project needs to add the internal-component-library project to its **Settings → CI/CD → Token Access** allowlist.

### For Custom Styling

When you need to style something not covered by a component, use `nswTokens` to stay on-brand:

```tsx
import { nswTokens } from '@revenue-digital/internal-component-library/theme';

const CustomCard = styled.div`
  padding: ${nswTokens.spacing.lg}px;
  border: ${nswTokens.borders.width}px solid ${nswTokens.grey['03']};
  font-family: ${nswTokens.typography.fontFamily};
`;
```

Available token categories: `brand`, `grey`, `status`, `interactive`, `spacing`, `typography`, `borders`, `elevation`, `breakpoints`, `transition`, `layout`.

---

## Interactive Documentation (Storybook)

Every component has a live, interactive Storybook story with controls, code examples, and accessibility checks.

- **Live:** Auto-deployed to GitLab Pages on every push to `main`
- **Local:** Clone the repo and run `npm run storybook` (opens on `http://localhost:6006`)
- Includes full-page template examples: dashboards, CRUD tables, step forms, list pages, search pages

**For non-technical stakeholders:** Storybook is a living catalogue. Designers and product owners can browse components, see how they look in different states, and verify they match the design system — without writing code.

---

## How Designers Use It

The library is the **single source of truth** for how NSW DDS tokens translate into live UI. Designers don't need to write code — Storybook is the primary interface.

### Storybook as a Living Style Guide

Storybook is auto-deployed to GitLab Pages on every merge to `main`. Designers can:

- **Browse all 47 components** — see every variant, state, and configuration with interactive controls
- **Toggle pseudo-states** — view hover, focus, active, and disabled states without interacting (via the pseudo-states addon)
- **Switch backgrounds** — preview components on white, off-white (`#F2F2F2`), and brand dark (`#002664`) backgrounds to verify contrast
- **Check accessibility** — the a11y addon panel shows WCAG violations, colour contrast ratios, and ARIA issues in real time
- **View full-page templates** — pre-built page compositions (dashboards, CRUD tables, step forms, list pages, search pages) show how components work together at page scale

No local setup required — just open the GitLab Pages URL in a browser.

### Design Token Reference

The **Foundation / Design Tokens** section in Storybook provides a visual catalogue of every token used in the library:

| Token Category | What It Shows |
|---|---|
| Brand Colors | Swatches for dark (`#002664`), light (`#CBEDFD`), supplementary (`#146CFD`), accent (`#D7153A`) |
| Grey Scale | Full grey ramp from `01` (`#22272B`) through off-white (`#F2F2F2`) to white |
| Status Colors | Info, success, warning, error — both foreground and background variants |
| Spacing | Visual bars showing the 4px base grid (2px → 64px) |
| Typography | Public Sans at every size and weight, rendered live |
| Elevation | Shadow previews from `sm` through `xl` |
| Borders | Radius and width values |
| Breakpoints | xs through xl with proportional bars |

These tokens are sourced from [NSW DDS v3.24.2](https://designsystem.nsw.gov.au) and are the exact values applied to every component.

### Design-to-Dev Workflow

1. **Design in Figma** using NSW DDS tokens (colours, spacing, type scale)
2. **Verify in Storybook** that the component library renders those tokens correctly — compare Figma mocks against live Storybook components
3. **Flag gaps** — if a component doesn't exist or a variant is missing, raise a GitLab issue. The team will add it to the library so all apps benefit
4. **Reference token names** in design specs — developers can map directly from `brand.dark` or `spacing.lg` in a design annotation to `nswTokens.brand.dark` or `nswTokens.spacing.lg` in code

### What Designers Should Know

- Every `Nsw*` component is already themed — developers don't need to manually apply colours or fonts
- The library enforces NSW DDS accessibility requirements (e.g. alerts always show icons, form errors use `role="alert"`)
- Custom one-off styling should reference `nswTokens` values to stay on-brand — designers can specify token names rather than raw hex values
- New component requests go through the standard MR process: the component is added with a Storybook story, so designers can review it visually before it ships

---

## Security

### How the Library Protects Against XSS and Code Injection

**React's built-in escaping** is the primary defence. React automatically escapes all values embedded in JSX before rendering them to the DOM. If a user-supplied string contains `<script>alert('xss')</script>`, React renders it as literal text — not executable HTML. This applies to every component in the library because both Ant Design and our `Nsw*` wrappers are built entirely with React's JSX rendering model.

This means:
- Text passed to component props (`message`, `title`, `description`, `label`, `placeholder`, column `render` functions, etc.) is escaped by default
- There is no path for user input to become executable code through normal component usage
- Developers do not need to manually sanitise values before passing them to library components

**No `dangerouslySetInnerHTML` in shipped code.** We verified the antd `components/` source directory and our own `src/` wrapper layer — neither contains any use of `dangerouslySetInnerHTML` or direct `innerHTML` assignment. The only instances in the antd fork exist in `.dumi/theme/` files (the documentation site theme), which are not part of the published package.

### Content Security Policy (CSP) Support

Ant Design generates some dynamic `<style>` tags at runtime for component styling (e.g. wave effects, CSS-in-JS tokens). If your application enforces a Content Security Policy, these inline styles would be blocked.

Ant Design's `ConfigProvider` supports a `csp` prop to handle this:

```tsx
<ConfigProvider csp={{ nonce: 'your-csp-nonce' }}>
  <App />
</ConfigProvider>
```

This tags all dynamically injected styles with the provided nonce, allowing them to pass CSP validation. This works alongside the `nswTheme` — both can be passed to the same `ConfigProvider`.

### What the Library Does NOT Do

The library is a UI rendering layer. It does not handle:

- **Input validation or sanitisation** — that is the responsibility of the consuming application's form validation and API layer
- **Authentication or authorisation** — no tokens, sessions, or access control
- **Data fetching** — `NswProTable`'s `request` prop accepts an async function, but the application controls what that function does
- **Server-side rendering of user HTML** — if your application needs to render user-supplied HTML (e.g. rich text), you must sanitise it before passing it to any component (using a library like DOMPurify). This is a React-wide concern, not specific to this library

### Supply Chain Security

The deeper security risk with any third-party UI library is not the component code itself — it's the supply chain. A compromised npm package in the dependency tree could inject malicious code that runs in every user's browser.

This is why the library includes a full supply chain control layer:

| Control | What It Does |
|---|---|
| **Source fork** | Ant Design, Icons, and Pro Components source code is forked into our repo via `git subtree`. We control what code enters the build. |
| **SAST scanning** | GitLab SAST runs on every pipeline — static analysis of all source code for security vulnerabilities |
| **npm audit** | Blocks on critical-severity vulnerabilities in all dependency trees (library + each fork) |
| **SBOM generation** | CycloneDX Software Bill of Materials generated for every fork on every build, retained 30 days. New transitive dependencies are flagged for review. |
| **Lockfile audit** | CI script verifies that antd ecosystem packages (`antd`, `@ant-design/*`, `rc-*`, `@rc-component/*`) resolve from internal registries, not public npm |
| **Manual publish gate** | Fork package publishes require a second team member to review the SBOM diff and manually trigger the CI job |
| **Upstream sync review** | Monthly sync from upstream goes through MR with full security pipeline before merge. Internal patches take precedence unless the upstream change is a security fix. |
| **Pinned versions** | All fork versions are pinned to exact commits/tags. No floating ranges for the antd ecosystem. |

### Threat Model Summary

| Threat | Mitigation |
|---|---|
| XSS via component props | React's automatic JSX escaping — all text is rendered as text, not HTML |
| XSS via `dangerouslySetInnerHTML` | Not used in any shipped component code (verified in antd `components/` and our `src/`) |
| Compromised npm package (supply chain) | Source fork + internal registry + SAST + npm audit + SBOM + lockfile audit + manual publish gate |
| CSP bypass via dynamic styles | `ConfigProvider` `csp` prop with nonce support |
| Prototype pollution via props | React's prop system does not merge into prototypes. Ant Design uses standard React patterns. |
| Dependency confusion attack | Lockfile audit CI gate ensures antd ecosystem resolves from internal registries only |
| Malicious upstream commit | Upstream syncs go through MR review + full security pipeline. SBOM diff flags new dependencies. |

### Responsibilities

| Layer | Responsible Party |
|---|---|
| Component rendering safety (XSS escaping) | React + Ant Design (built-in) |
| Supply chain integrity | Library maintainers (fork, CI gates, SBOM review) |
| Input validation and sanitisation | Consuming application |
| CSP configuration | Consuming application's infrastructure team |
| Authentication and authorisation | Consuming application |
| Rendering user-supplied HTML safely | Consuming application (use DOMPurify or equivalent) |

---

## The Ant Design Fork — Supply Chain Control

### Why Fork?

Government systems require supply chain assurance. We cannot blindly pull updates from public npm into production systems.

### How It Works

The Ant Design source code is forked into this repository under `antd-forks/` using `git subtree`. This gives us source-level control — updates flow from upstream through review, security scanning, and approval before reaching consuming applications.

| Fork | Directory | Upstream | Pinned Version |
|---|---|---|---|
| Ant Design | `antd-forks/ant-design` | [ant-design/ant-design](https://github.com/ant-design/ant-design) | `5.29.3` |
| Ant Design Icons | `antd-forks/ant-design-icons` | [ant-design/ant-design-icons](https://github.com/ant-design/ant-design-icons) | `5.6.1` |
| Pro Components | `antd-forks/pro-components` | [ant-design/pro-components](https://github.com/ant-design/pro-components) | `3.21.0` |

Forked packages are published to our internal registries under their **original package names** — no code changes are needed in consuming applications. Teams configure their `.npmrc` to resolve from internal registries instead of public npm.

### Consumer Registry Configuration

- **Scoped packages** (`@ant-design/*`) → GitLab group-level npm registry
- **Unscoped packages** (`antd`, `rc-*`) → Verdaccio proxy (serves internal builds first, falls back to public npm)

---

## CI/CD Pipeline & Security Gates

### Pipeline Stages

```
Push to branch ──→ Build ──→ SAST ──→ npm Audit ──→ SBOM ──→ Lockfile Audit
                                                                     │
Tag (v*) ────────────────────────────────────────────────→ Auto-publish to registry
                                                                     │
Push to main ────────────────────────────────────────────→ Storybook → GitLab Pages
                                                                     │
Fork updates ────────────────────────────────────────────→ Manual approval required
```

### Security Gates

| Gate | What It Checks |
|---|---|
| SAST | Static Application Security Testing (GitLab SAST template) |
| npm audit | No critical vulnerabilities in any dependency tree |
| SBOM generation | Software Bill of Materials for every fork (CycloneDX format), retained 30 days |
| Lockfile audit | Ensures antd ecosystem packages resolve from internal registries, not public npm |
| Manual publish approval | Fork publishes require a second team member to review and trigger |

### Publish Rules

| Trigger | What Publishes |
|---|---|
| Git tag matching `v*` | Library package auto-publishes to GitLab npm registry |
| Manual trigger on `main` | Fork packages (antd, icons, pro-components) publish after approval |
| Push to `main` | Storybook auto-deploys to GitLab Pages |

---

## How It's Maintained

### Ongoing Activities

| Activity | Cadence | Responsible |
|---|---|---|
| Upstream sync (Ant Design updates) | Monthly + ad-hoc for security advisories | Library maintainers |
| SBOM diff review | Every upstream sync | Library maintainers + security |
| Component additions | As needed (feature branch → MR → review) | Any contributing developer |
| Version releases | `npm version patch/minor/major` → tag → auto-publish | Library maintainers |
| Storybook updates | Automatic on every merge to `main` | CI/CD (automated) |
| Security scanning | Every pipeline run | CI/CD (automated) |

### Upstream Sync Process

1. Fetch upstream changes via `git subtree pull --squash`
2. Resolve conflicts (internal patches take precedence unless upstream change is a security fix)
3. Generate SBOM diff — review any new transitive dependencies
4. Push to merge request — CI runs all security gates
5. Second team member reviews SBOM diff and approves
6. Manual trigger to publish updated fork packages

### Versioning

Follows [semver](https://semver.org/):
- **Patch** — Bug fixes, token adjustments
- **Minor** — New components, non-breaking enhancements
- **Major** — Breaking API changes

Changelog is auto-generated via `standard-version`.

### Rollback

If issues are found after an upstream merge, revert the subtree merge commit and push. Consuming applications are unaffected until they update their dependency version.

---

## What Teams Don't Need to Worry About

- ❌ Implementing NSW DDS tokens manually
- ❌ Writing ARIA attributes for standard form patterns
- ❌ Vetting Ant Design npm packages individually
- ❌ Keeping component styling consistent across applications
- ❌ Building table, form, modal, or layout primitives from scratch

**Teams focus on business logic. The library handles the UI foundation.**

---

## What's Not Included

The library is deliberately scoped to UI primitives and theming. It does not include:

- Routing, Redux, HTTP/API layers, or business logic
- Content/i18n systems
- App-specific components (branded headers, footers, error modals)
- Ant Pro components beyond ProTable (no ProLayout, ProForm, ProDescriptions, PageContainer)
- Form validation logic (validators live in consuming applications)
- Utility functions (date formatting, currency, ABN validation)

---

## Quick Reference

| I want to... | Do this |
|---|---|
| Theme my whole app | `<ConfigProvider theme={nswTheme}>` |
| Use a component | `import { NswButton } from '@revenue-digital/internal-component-library'` |
| Use NSW colours in custom CSS | `import { nswTokens } from '.../theme'` |
| Browse available components | Open Storybook on GitLab Pages |
| Request a new component | Open a GitLab issue or submit an MR |
| Report a bug | GitLab issue on the internal-component-library project |
| Check full setup instructions | See [Getting Started](./getting-started.md) |
| Understand the architecture | See [Architecture Overview](./architecture-overview.md) |
| Configure consuming app registries | See [Consumer Onboarding](./consumer-onboarding.md) |
| Understand the fork sync process | See [Upstream Sync Process](./upstream-sync-process.md) |

---

## Roadmap

- Additional component wrappers (Notification, Message, Transfer, AutoComplete, etc.)
- Page-level templates (prototyped: Dashboard, CRUD Table, Step Form, List Page, Search Page)
- Verdaccio proxy deployment for full supply chain isolation of unscoped packages
- Lockfile audit enforcement (currently soft gate — becomes hard gate after first publish to internal registry)

---

## Contributing

1. Create a feature branch from `main`
2. Add or modify components in `src/components/` with a matching `.stories.tsx`
3. Export new components from `src/components/index.ts`
4. Ensure `npm run typecheck && npm run build` pass
5. Submit MR → review → merge → tag release
