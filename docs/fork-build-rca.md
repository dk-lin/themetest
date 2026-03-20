# Root Cause Analysis: Fork Build Pipeline Failures

**Date:** 18 March 2026
**Branch:** `feature/antd-fork-ci-pipeline`

---

## Summary

All 3 fork builds failed in CI due to mismatches between the upstream build assumptions and our GitLab CI environment. The upstream repos were never designed to be built from a clean clone — they rely on specific package managers, pre-generated files, and lockfile states that don't exist in our subtree copies.

---

## build-antd (ant-design 5.29.3)

### Failures encountered

| # | Error | Root Cause | Fix |
|---|-------|-----------|-----|
| 1 | `npm ci` fails | `.npmrc` has `package-lock=false` — no lockfile exists by design | Use `npm install --legacy-peer-deps` |
| 2 | OOM / core dump on dist | Webpack bundles entire library (4 bundles) — needs 4GB heap | Set `NODE_OPTIONS=--max-old-space-size=4096` as job variable |
| 3 | TS2322 in OTPInput.tsx | `@types/react@^19.2.0` resolves to newer version than upstream used. `ChangeEventHandler` incompatible with `onInput` prop | Patched: `FormEventHandler` + explicit target cast |

### Build chain (traced)

```
npm run build
  → precompile → prestart → version (gen version.ts) + token:statistic (SSR all components) + token:meta (typedoc)
  → clean → rimraf es/ lib/ dist/
  → antd-tools run compile → gulp-typescript + gulp-babel in parallel (es/ + lib/)
  → cross-env NODE_OPTIONS=4096 → antd-tools run dist → webpack (dist/)
```

### Remaining risks

- **Non-deterministic deps**: No lockfile means `@types/react`, `rc-*` packages float on every install. The OTPInput type error could recur if `@types/react` changes again.
- **Chinese mirrors**: `.npmrc` points to `cdn.npmmirror.com` for sharp/puppeteer binaries — may timeout from AU CI runners. Not blocking (these are devDeps for testing, not build).
- **Memory**: `token:statistic` SSR-renders every component. Could OOM in constrained runners. The `NODE_OPTIONS` job variable covers all steps.

---

## build-icons (ant-design-icons @ 5.6.1)

### Failures encountered

| # | Error | Root Cause | Fix |
|---|-------|-----------|-----|
| 1 | `npm ci` fails | No lockfile — all lockfiles gitignored | Use `npm install` |
| 2 | `cross-env: not found` | `cross-env` is a per-package devDep, only available after lerna bootstrap installs it | Run `npx lerna bootstrap` before build |
| 3 | `TS18003: No inputs found` in icons-svg | `src/` is gitignored — must be generated from SVGs via gulp pipeline | Add `npm run generate` before `npm run build` in icons-svg |
| 4 | `cd packages/icons-react: No such file` | `&&` chaining broke when previous command failed — working directory was wrong | Use sequential `cd` steps |

### Critical issue: lerna.json uses yarn

```json
{ "npmClient": "yarn" }
```

`lerna bootstrap` calls `yarn install` in each package. The `node:20` Docker image does NOT include yarn. Must install yarn first: `npm install -g yarn`.

### Build chain (traced)

```
yarn install (root — installs lerna)
npx lerna bootstrap (yarn install in each package + symlink local deps)
  → icons-svg: npm run generate (gulp: SVG → TypeScript in src/)
  → icons-svg: npm run build (tsc: src/ → es/ + lib/)
  → icons-react: npm run generate (reads icons-svg lib/ + inline-namespaced-svg/ → creates src/icons/)
  → icons-react: npm run compile (father build → es/ + lib/)
```

**Order is critical**: icons-react generate imports from `@ant-design/icons-svg` which resolves via lerna symlink to the local icons-svg package. `lib/index.js` must exist.

### Remaining risks

- **Lerna 3.x on Node 20**: Ancient (last release 2020), uses deprecated Node APIs. Works but fragile.
- **SVGO v1**: Deprecated but functional on Node 20.

---

## build-pro-components (pro-table @ 3.21.0)

### Failures encountered

| # | Error | Root Cause | Fix |
|---|-------|-----------|-----|
| 1 | `pnpm install --frozen-lockfile` specifier mismatch | Lockfile was generated against previous package versions. 32 inter-package deps have version mismatches (e.g., lockfile says `pro-provider@2.16.1`, package.json says `2.16.2`) | Use `--no-frozen-lockfile` + regenerate lockfile |

### Build chain (traced)

```
pnpm install
npm run version (gen_version.js → packages/components/src/version.ts)
pnpm --filter "@ant-design/**" build (father build in each package → es/ + lib/)
node scripts/readApi.mjs (extracts API docs → packages/components/dist/api.json)
```

### Architecture note

Inter-package deps use exact npm versions (NOT `workspace:*`). During install, pnpm resolves them from the npm registry. This works because the upstream versions exist on public npm. If we ever modify and republish under different versions, we'd need to switch to `workspace:*` protocol.

### Fix applied

Regenerated `pnpm-lock.yaml` locally with `pnpm install --no-frozen-lockfile` to sync all 32 specifier mismatches. CI can now use `--frozen-lockfile` for reproducible builds.

---

## Fixes Applied (this commit)

| File | Change |
|------|--------|
| `.gitlab-ci.yml` | build-antd: add `--legacy-peer-deps`; build-icons: add `npm install -g yarn` before bootstrap |
| `antd-forks/ant-design/components/input/OTP/OTPInput.tsx` | Type fix: `FormEventHandler` + target cast (previous commit) |
| `antd-forks/pro-components/pnpm-lock.yaml` | Regenerated to match current package.json versions |

---

## Prevention

1. **Pin @types/react in antd fork**: Consider adding `"overrides": {"@types/react": "19.2.0"}` to antd's package.json to prevent type drift
2. **Regenerate lockfiles on upstream sync**: After every `git subtree pull`, regenerate lockfiles before committing
3. **Monitor lerna 3.x**: If it breaks on a future Node 20 patch, upgrade to lerna 7+ or replace with nx/turborepo
