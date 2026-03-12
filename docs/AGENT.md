# Steering Agent Spec — internal-component-library

**Last updated:** 12 March 2026

This document is the authoritative guide for any agent (human or AI) working in this repository. Read this before making changes.

---

## Purpose

This repo is the single controlled source for all Ant Design components consumed by Revenue Digital frontends (PSL-UI, EPS, future apps). It exists to solve two problems:

1. **Supply chain security** — Own the antd source so security vetting happens once here, not per-consuming-app
2. **Design consistency** — Wrap antd components with NSW DDS theming and accessibility enhancements so consuming apps get compliant UI out of the box

## Architecture — How It Works

```
antd-forks/              ← Upstream source (git subtree, auditable, version-pinned)
  ├── ant-design/        ← antd 5.29.3
  ├── ant-design-icons/  ← @ant-design/icons 5.6.1
  └── pro-components/    ← @ant-design/pro-table 3.21.0

src/
  ├── theme/             ← NSW DDS tokens → Ant Design ThemeConfig
  └── components/        ← 47 Nsw* wrappers that import from antd

dist/                    ← Published to GitLab npm as @revenue-digital/internal-component-library
```

The `antd-forks/` directory contains the upstream source for reference and audit. The `src/` directory imports from the npm `antd` package (pinned to the same version as the fork). The published `dist/` contains only wrapper code and theme tokens — antd itself is a peer dependency.

## Version Pinning Strategy

All antd ecosystem packages are pinned to **exact versions** (no caret, no tilde):

| Package | Pinned Version | Fork Location |
|---|---|---|
| `antd` | `5.29.3` | `antd-forks/ant-design` |
| `@ant-design/icons` | `5.6.1` | `antd-forks/ant-design-icons` |
| `@ant-design/pro-table` | `3.21.0` | `antd-forks/pro-components` |
| `@ant-design/pro-provider` | `2.16.2` | `antd-forks/pro-components` |

**Rule:** When updating any antd version, you MUST:
1. Pull the new version into the fork via `git subtree pull`
2. Update the exact version in both `peerDependencies` and `devDependencies` in `package.json`
3. Run `npm install && npm run typecheck && npm run build` to verify compatibility
4. Document the change in the execution log in `docs/antd-fork-plan.md`

## Rules for Agents

### DO

- **Draw on the fork source** — When building or modifying Nsw* wrappers, read the antd source in `antd-forks/ant-design/components/<name>/` to understand props, behaviour, and internals
- **Follow existing wrapper patterns** — See `docs/architecture-overview.md` for the 3 patterns (thin pass-through, accessibility-enhanced, behaviourally opinionated)
- **Pin versions exactly** — No caret ranges for antd ecosystem packages
- **Export props types** — Every component exports `Nsw<Name>Props`
- **Add ARIA attributes** — Form controls must have `label`, `helperText`, `error` props with proper `aria-*` bindings
- **Keep wrappers minimal** — Only add behaviour that enforces NSW DDS compliance or accessibility. Don't add business logic
- **Check the fork source before assuming API** — The pinned version in `antd-forks/` is the source of truth for what props/features are available

### DO NOT

- **Do not install or build inside `antd-forks/`** — These directories are source reference only. No `npm install`, no `node_modules`, no build output in the forks
- **Do not modify files in `antd-forks/`** — Changes to fork source come only via `git subtree pull` from upstream
- **Do not use caret/tilde ranges** for antd ecosystem packages
- **Do not add business logic** — No routing, API calls, validation rules, or app-specific behaviour
- **Do not bundle antd** — It stays as a peer dependency, externalised in the Vite build
- **Do not add antd components without an Nsw* wrapper** — Consuming apps should never import from `antd` directly

## Upstream Sync Process

```bash
# 1. Pull new version
git subtree pull --prefix=antd-forks/ant-design upstream-antd <new-tag> --squash

# 2. Update package.json versions
# 3. npm install && npm run typecheck && npm run build
# 4. Review CHANGELOG diff in the fork source
# 5. Update docs/antd-fork-plan.md execution log
# 6. Commit, push, MR
```

Configured remotes:
- `upstream-antd` → https://github.com/ant-design/ant-design.git
- `upstream-icons` → https://github.com/ant-design/ant-design-icons.git
- `upstream-pro` → https://github.com/ant-design/pro-components.git

## How to Use the Fork Source

When creating or modifying a wrapper, reference the fork:

```bash
# See what props a component accepts
cat antd-forks/ant-design/components/button/index.tsx

# Understand internal behaviour
cat antd-forks/ant-design/components/button/button.tsx

# Check available sub-components
ls antd-forks/ant-design/components/table/

# Review pro-table source
ls antd-forks/pro-components/packages/table/src/

# Check icon definitions
ls antd-forks/ant-design-icons/packages/icons-react/src/
```

This is the controlled, version-matched source — use it instead of reading docs or guessing at API surface.

## File Ownership

| Path | Owner | Change Process |
|---|---|---|
| `antd-forks/**` | Upstream (read-only) | `git subtree pull` only |
| `src/theme/` | This repo | MR with design review |
| `src/components/Nsw*.tsx` | This repo | MR with a11y check |
| `package.json` versions | This repo | Must match fork versions |
| `docs/` | This repo | Update with every structural change |

## Related Documents

- `docs/architecture-overview.md` — Component patterns, theme layer, CI/CD
- `docs/antd-fork-plan.md` — Full fork strategy, execution log, risk register
- `docs/getting-started.md` — Consumer integration guide
- `README.md` — Quick start and fork summary
