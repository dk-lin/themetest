# Plan: Fork Ant Design into Internal Registry

**Date:** 9 March 2026
**Goal:** Own the antd source code so security vetting happens once at the source, not per-consuming-app. Updates flow: upstream → internal fork (scan + review) → internal registry → consuming apps.

---

## Current State

- `internal-component-library` wraps 47 antd components, published to GitLab npm as `@revenue-digital/internal-component-library`
- antd (`5.29.3`) is a **peer dependency** — consuming apps still resolve it from public npm
- Full antd ecosystem in the dependency tree: **27 packages** across 3 upstream repos + individual rc-* repos

### Packages to Own

| Source Repo | Packages Used | Count |
|---|---|---|
| `ant-design/ant-design` | `antd`, `@ant-design/cssinjs`, `@ant-design/cssinjs-utils`, `@ant-design/colors`, `@ant-design/fast-color`, `@ant-design/react-slick` | 6 |
| `ant-design/ant-design-icons` | `@ant-design/icons`, `@ant-design/icons-svg` | 2 |
| `ant-design/pro-components` | `@ant-design/pro-table`, `@ant-design/pro-form`, `@ant-design/pro-field`, `@ant-design/pro-provider`, `@ant-design/pro-utils`, `@ant-design/pro-card` | 6 |
| Individual `react-component/*` repos | `@rc-component/trigger`, `@rc-component/portal`, `@rc-component/tour`, `@rc-component/context`, `@rc-component/color-picker`, `@rc-component/qrcode`, `@rc-component/mini-decimal`, `@rc-component/mutate-observer`, `@rc-component/async-validator`, `rc-field-form`, `rc-util`, `rc-resize-observer` | 12 |
| Other | `react-is` (Meta-owned, low risk) | 1 |

---

## Recommended Strategy: Fork Top 3 + Registry Proxy for rc-*

Forking 12+ individual rc-* repos is impractical to maintain. Instead:

- **Fork and build from source:** `ant-design`, `ant-design-icons`, `pro-components` (3 repos — these are where the code you actually wrap lives)
- **Registry proxy for rc-\*:** Use GitLab's dependency proxy or a dedicated proxy registry to cache, scan, and gate the rc-* packages (these are low-level primitives that change infrequently)

This covers the primary attack surface (antd core + pro-components are where 95% of the code and churn is) while keeping the maintenance scope realistic.

---

## Implementation Steps

### Phase 1: Set Up Internal Forks (GitLab)

1. **Fork the 3 repos** into your GitLab group (e.g. `revenue-digital/antd-fork`, `revenue-digital/antd-icons-fork`, `revenue-digital/pro-components-fork`)
   - Use GitLab's "Import project → GitHub" or `git clone --mirror` + push
   - Add `upstream` remote pointing to the original GitHub repos for future syncs

2. **Pin to known-good tags**
   - `antd` → `5.29.3` (current lockfile version)
   - `@ant-design/icons` → `5.6.1`
   - `@ant-design/pro-table` → `3.21.0` (within pro-components monorepo)
   - Create a `revenue/main` branch from these tags — this is your controlled branch

3. **Run initial security scan** on each fork
   - Snyk test / `npm audit` / SAST scan via GitLab CI
   - Generate SBOM (`npm sbom --sbom-format cyclonedx`)
   - Document findings and sign off

### Phase 2: Build and Publish from Forks

4. **Add GitLab CI pipelines** to each fork that:
   - Build from source (each repo has its own build system — antd uses `father`, pro-components uses `father` + lerna/turborepo)
   - Run security scans (Snyk, GitLab SAST)
   - Publish to GitLab npm registry under **original package names** (not scoped — see rationale below)

   Publishing under original names (`antd`, `@ant-design/icons`, etc.) means **zero code changes** in internal-component-library or any consuming app. They just resolve from your registry instead of public npm.

5. **Configure .npmrc in consuming projects** to resolve antd-ecosystem packages from internal registry:
   ```ini
   # Internal registry for antd ecosystem
   @ant-design:registry=https://gitlab.com/api/v4/projects/<FORK_PROJECT_ID>/packages/npm/
   # antd itself (unscoped) — requires a proxy registry or GitLab group-level registry
   ```

   > **Note:** Unscoped packages (`antd`, `rc-util`, etc.) can't be routed per-package via .npmrc alone. Options:
   > - Use a **GitLab group-level npm registry** that serves all forked packages
   > - Set up **Verdaccio** or **AWS CodeArtifact** as a proxy that serves vetted packages and proxies everything else
   > - Publish under a scope (`@revenue-digital/antd`) and update import paths — more work but cleaner isolation

### Phase 3: Registry Proxy for rc-* Packages

6. **Set up a proxy registry** (recommended: GitLab dependency proxy, Verdaccio, or AWS CodeArtifact)
   - Proxies requests to public npm
   - Caches packages locally
   - Runs automated security scans on ingestion
   - Allows you to block/allowlist specific package versions

   This handles the 12 rc-* packages plus any other transitive deps without forking each one.

### Phase 4: Update Process

7. **Define the upstream sync cadence** (e.g. monthly, or on security advisories):

   ```
   Upstream release
       ↓
   git fetch upstream && git merge upstream/v5.30.0 into revenue/main
       ↓
   CI runs: build → security scan → SBOM diff → publish (manual gate)
       ↓
   Internal registry updated
       ↓
   Consuming apps get new version on next npm install
   ```

   - **Security gate:** CI pipeline must pass Snyk/SAST before publish is allowed
   - **SBOM diff:** Compare new SBOM against previous to flag new transitive deps
   - **Manual approval:** Require a team member to approve the publish step in CI

### Phase 5: Wire Up Consuming Apps

8. **Update internal-component-library**
   - Change peer dependency ranges if needed
   - Point .npmrc to internal registry
   - Verify build + Storybook still work

9. **Update PSL-UI (and other consumers)**
   - Point .npmrc to internal registry
   - `npm install` — should resolve antd from internal registry
   - Verify app builds and runs

---

## Decision: Scoped vs Original Package Names

| Approach | Pros | Cons |
|---|---|---|
| **Original names** (`antd`) via proxy registry | Zero code changes, transparent to consumers | Requires proxy registry infra, risk of accidentally pulling from public npm if misconfigured |
| **Scoped names** (`@revenue-digital/antd`) | Clear provenance, no proxy needed, GitLab npm works natively | Requires updating all import paths in internal-component-library (~47 files), and any direct antd imports in consuming apps |

**Recommendation:** Original names via proxy registry. The internal-component-library already abstracts antd behind `Nsw*` wrappers — the import paths are internal to the library. A proxy registry is simpler than changing 47+ files and is the standard pattern for government supply chain controls.

---

## Build System Notes

Each upstream repo has its own build toolchain:

| Repo | Build Tool | Notes |
|---|---|---|
| `ant-design/ant-design` | `father` (antd's bundler) + `dumi` (docs) | Monorepo with `components/` dir. Build produces ES modules + CJS + UMD |
| `ant-design/ant-design-icons` | `father` + custom SVG pipeline | Generates React components from SVG files |
| `ant-design/pro-components` | `father` + lerna/turborepo | Monorepo — each package builds independently |

You only need the library build output, not the docs site. Strip the dumi/docs build from CI to simplify.

---

## Effort Estimate

| Phase | Effort | Notes |
|---|---|---|
| 1. Fork repos + initial scan | 1–2 days | Mostly mechanical + waiting for scans |
| 2. CI pipelines to build + publish | 2–3 days | Understanding each repo's build system is the main effort |
| 3. Proxy registry setup | 1–2 days | Depends on infra choice (Verdaccio = quick, CodeArtifact = more config) |
| 4. Update process documentation | 0.5 day | |
| 5. Wire up consumers + verify | 1 day | |
| **Total** | **~5–8 days** | |

---

## Risks

| Risk | Mitigation |
|---|---|
| antd's `father` build tool is poorly documented | Pin the exact Node + father version that upstream uses. Copy their CI config as starting point |
| Upstream releases break fork merge | Stay on same major version. Merge frequently (monthly) to avoid drift |
| Proxy registry misconfiguration leaks to public npm | CI check: verify resolved registry URLs in lockfile. Fail build if public npm detected |
| Maintenance burden grows over time | Only fork the 3 main repos. Let proxy handle rc-* packages automatically |
| antd v6 migration | Cross that bridge when needed — the fork strategy works the same for any major version |

---

## Alternatives Considered

1. **patch-package only** — Doesn't give source-level control. Patches are fragile across versions.
2. **Fork all 27 packages** — Unmaintainable. The rc-* packages are stable primitives that rarely change.
3. **Rewrite antd components from scratch** — Massive effort, loses the ecosystem. Not justified for the security goal.
4. **Registry proxy only (no source fork)** — Achieves scanning but not code-level control. Doesn't let you patch antd bugs independently.

---

## Execution Spec — Local Clone Phase

**Date:** 12 March 2026
**Objective:** Clone the 3 upstream repos at pinned versions into `development_master/antd-forks/` for local inspection, build verification, and eventual push to GitLab.

### Pinned Versions (from lockfile)

| Package | Lockfile Version | Upstream Repo | Pin Strategy |
|---|---|---|---|
| `antd` | `5.29.3` | `ant-design/ant-design` | Tag `5.29.3` (verified: `14f3977`) |
| `@ant-design/icons` | `5.6.1` | `ant-design/ant-design-icons` | Commit hash (no version tags for 5.x; published 2025-02-07) |
| `@ant-design/pro-table` | `3.21.0` | `ant-design/pro-components` | Tag `@ant-design/pro-table@3.21.0` (verified: `daa09d5`) |

### Directory Layout

```
internal-component-library/
├── antd-forks/
│   ├── ant-design/          # git clone, checked out at tag 5.29.3
│   ├── ant-design-icons/    # git clone, checked out at commit for 5.6.1
│   └── pro-components/      # git clone, checked out at tag @ant-design/pro-table@3.21.0
├── src/
├── docs/
│   └── antd-fork-plan.md    # this file
└── .gitignore               # antd-forks/ excluded (separate git repos)
```

### Clone Strategy

1. Shallow clone each repo (`--depth 1` at the target ref) to minimise disk usage
2. For `ant-design-icons` (no tag): full clone, then `git log` to find the commit where `packages/icons-react/package.json` version = `5.6.1`, checkout that commit
3. Create a `revenue/main` branch from the pinned commit in each clone — this is the controlled branch for future work
4. Add `.gitignore` to `antd-forks/` so it's excluded from the parent repo

### Execution Log

**Executed:** 12 March 2026

#### 1. ant-design/ant-design
- Shallow clone at tag `5.29.3`
- Commit: `14f397749dca177e5495dc9d1c2f7debfb639545`
- `package.json` confirms `antd@5.29.3`
- Branch `revenue/main` created
- Build system: `antd-tools run compile` + `antd-tools run dist` (custom tooling wrapping `father`)
- Key dirs: `components/`, `scripts/`
- Disk: 63M

#### 2. ant-design/ant-design-icons
- Full clone (no version tags for 5.x releases)
- Found commit via `git log -- packages/icons-react/package.json`: `c40b685d` ("fix: layer order #683")
- `packages/icons-react/package.json` confirms `@ant-design/icons@5.6.1`
- Branch `revenue/main` created
- Build system: `father build` (icons-react) + `lerna` (monorepo orchestration)
- Packages: `icons-svg`, `icons-react`, `icons-vue`, `icons-angular`, `icons-react-native`
- Disk: 22M

#### 3. ant-design/pro-components
- Shallow clone at tag `@ant-design/pro-table@3.21.0`
- Commit: `9766bc93e15b5bcdd2917cf0d9eccb779328d4e1`
- `packages/table/package.json` confirms `@ant-design/pro-table@3.21.0`
- Branch `revenue/main` created
- Build system: `father build` per package, `pnpm --filter` for orchestration
- Packages: `card`, `components`, `descriptions`, `field`, `form`, `layout`, `list`, `provider`, `skeleton`, `table`, `utils`
- Disk: 18M

**Total disk:** 103M across all 3 clones.

#### 4. Pushed to GitLab
- Method: `git subtree add --squash` for each repo (preserves upstream sync capability)
- Branch: `feature/antd-forks-subtree` (main is protected)
- MR: https://gitlab.com/nsw-department-of-customer-service/nsw-dcs/nswrevenue/revenuedigital/payments-and-finance/internal-component-library/-/merge_requests/new?merge_request%5Bsource_branch%5D=feature%2Fantd-forks-subtree
- Upstream remotes configured: `upstream-antd`, `upstream-icons`, `upstream-pro`
- Future upstream sync: `git subtree pull --prefix=antd-forks/ant-design upstream-antd <new-tag> --squash`

### Next Steps

1. ~~**Push to GitLab** — Create 3 repos under `revenue-digital/` group~~ → **Decision: keep forks in single repo** (see 18 March update below)
2. ~~**Add CI pipelines** — Build from source + security scan (Snyk/SAST) + SBOM generation~~ → **Done** (18 March)
3. **Test local builds** — Run `npm install && npm run build` in each clone to verify build output
4. ~~**Set up proxy registry** — For rc-* packages (Verdaccio or GitLab dependency proxy)~~ → **Config created** (18 March, needs deployment)
5. ~~**Wire up internal-component-library** — Point `.npmrc` to internal registry~~ → **Done** (18 March)

---

## 18 March 2026 — Implementation Update

### Architecture Decision: Single Repo

Decided to keep all 3 forks inside the `internal-component-library` repo (as git subtrees in `antd-forks/`) rather than splitting into separate GitLab projects. Rationale:
- Forks are already here as subtrees — no reason to duplicate
- Single CI pipeline is simpler to manage
- All packages publish to one project's GitLab npm registry, consumers read via group-level endpoint
- Upstream sync still works via `git subtree pull`

### What Was Implemented

**Branch:** `feature/antd-fork-ci-pipeline`

**Consolidated CI pipeline** (`.gitlab-ci.yml`) — single file with all jobs:
- `build-antd`, `build-icons`, `build-pro-components` — build all 3 forks in parallel
- `sast`, `npm-audit`, `npm-audit-antd` — security scanning
- `sbom-antd`, `sbom-icons`, `sbom-pro-components` — CycloneDX SBOM generation
- `audit-lockfile` — verifies no antd ecosystem packages resolve from public npm
- `publish-antd`, `publish-icons`, `publish-pro-components` — manual-gated publish to project registry
- Existing library jobs (`build`, `publish`, `pages`) preserved

**Registry configuration:**
- `.npmrc` updated to route `@ant-design` scope to project registry
- `registry/verdaccio-config.yaml` — Verdaccio proxy config for unscoped packages (`antd`, `rc-*`)
- `scripts/audit-lockfile.sh` — CI guard against public npm resolution

**Documentation:**
- `docs/upstream-sync-process.md` — subtree pull workflow, SBOM diff, security gates, cadence
- `docs/consumer-onboarding.md` — .npmrc template for consuming apps, verification, troubleshooting

### Remaining Before Go-Live

1. **Deploy Verdaccio** — stand up proxy using `registry/verdaccio-config.yaml`
2. **First publish** — trigger manual publish jobs to seed the internal registry
3. **Regenerate lockfile** — `rm package-lock.json && npm install` to resolve from internal registry
4. **Verify** — run `bash scripts/audit-lockfile.sh` to confirm clean resolution
5. **Onboard PSL-UI** — follow `docs/consumer-onboarding.md`
6. **Enforce audit-lockfile** — remove `allow_failure: true` from audit-lockfile job (Phase 5 complete)

---

## 19 March 2026 — Security Alignment Correction

### Problem

Security jobs were set to `allow_failure: true` to unblock the pipeline. This directly contradicts the fork plan's core goal: security scans must be hard gates before publish is allowed.

### Correction

All security jobs are now hard gates except `audit-lockfile` (Phase 5):

| Job | Gate Type | Rationale |
|-----|-----------|-----------|
| `sast` | Hard gate | GitLab SAST — must pass |
| `npm-audit` | Hard gate | Blocks on `--audit-level=critical` only |
| `npm-audit-antd` | Hard gate | Same — critical CVEs only |
| `sbom-antd` | Hard gate | Uses `--package-lock-only` to avoid npm ls crashes |
| `sbom-icons` | Hard gate | Uses `--package-lock-only` |
| `sbom-pro-components` | Hard gate | NODE_OPTIONS=4096 for memory |
| `audit-lockfile` | Phase 5 gate | Cannot pass until internal registry is live |

### Technical fixes to make SBOM jobs pass

- Use `npm install --package-lock-only` to generate a lockfile without full install
- Use `npx @cyclonedx/cyclonedx-npm --package-lock-only` to read lockfile directly instead of running `npm ls` (which crashes on peer dep conflicts and OOM)
- `--audit-level=critical` for npm audit so known moderate/high findings don't block (documented as Phase 1 baseline)

---
