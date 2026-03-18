# Consumer Onboarding Guide

How to configure consuming applications (PSL-UI, etc.) to use the internally-forked antd ecosystem packages.

## Overview

The internal-component-library publishes forked antd packages under their **original package names** (`antd`, `@ant-design/icons`, `@ant-design/pro-components`). No code changes are needed in consuming apps — only registry configuration.

- **Scoped packages** (`@ant-design/*`) → GitLab group registry (revenue-digital group)
- **Unscoped packages** (`antd`, `rc-*`) → Verdaccio proxy (serves internal builds first, falls back to public npm)

## .npmrc Configuration

Add this `.npmrc` to your project root:

```ini
# Scoped @ant-design/* packages via GitLab group registry
@ant-design:registry=https://gitlab.com/api/v4/groups/<GROUP_ID>/-/packages/npm/
//gitlab.com/api/v4/groups/<GROUP_ID>/-/packages/npm/:_authToken=${GITLAB_TOKEN}

# Unscoped packages (antd, rc-*) via Verdaccio proxy
registry=https://verdaccio.internal.revenue.nsw.gov.au/
```

Replace `<GROUP_ID>` with the revenue-digital GitLab group ID.

## How It Works

All forked packages are built and published from the single `internal-component-library` GitLab project. The group-level registry aggregates all packages published within the `revenue-digital` group.

- **Scoped packages** (`@ant-design/icons`, `@ant-design/pro-table`, etc.) resolve via the GitLab group registry
- **Unscoped packages** (`antd`, `rc-*`) resolve via Verdaccio, which serves internally-published versions first and proxies to public npm as fallback

## Verification

### Check resolved package source

```bash
# Should show the internal version (matches our fork's package.json version)
npm ls antd

# Check that resolved URLs point to internal registries, not registry.npmjs.org
grep '"resolved"' package-lock.json | grep -i antd
```

Expected: resolved URLs should point to `verdaccio.internal.revenue.nsw.gov.au` or `gitlab.com`, **not** `registry.npmjs.org`.

### Run the audit script

```bash
# From the internal-component-library repo
bash scripts/audit-lockfile.sh
```

Exit 0 = clean. Exit 1 = packages resolving from public npm.

## Troubleshooting

### Auth failures (401/403)

- Ensure `GITLAB_TOKEN` is set in your environment (personal access token with `read_api` scope)
- For CI, use `CI_JOB_TOKEN` instead
- Verify the group ID is correct: GitLab → revenue-digital group → Settings → General

### Wrong registry (packages from public npm)

- Confirm `.npmrc` is in the project root (not just `~/.npmrc`)
- Delete `node_modules/` and `package-lock.json`, then `npm install` to regenerate
- Check `npm config list` to verify registry resolution order

### Version conflicts

- If npm complains about version mismatches, ensure the internal fork version matches what your `package.json` expects
- Use `npm ls antd` to inspect the resolved dependency tree
- Pin exact versions if needed: `"antd": "5.x.x"` matching the fork's published version
