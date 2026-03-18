# Upstream Sync Process

Procedure for merging upstream antd ecosystem changes into our internal forks managed as git subtrees under `antd-forks/`.

## Subtree Remotes

| Fork | Subtree prefix | Remote name | Upstream repo |
|------|---------------|-------------|---------------|
| ant-design | `antd-forks/ant-design` | `upstream-antd` | https://github.com/ant-design/ant-design |
| ant-design-icons | `antd-forks/ant-design-icons` | `upstream-icons` | https://github.com/ant-design/ant-design-icons |
| pro-components | `antd-forks/pro-components` | `upstream-pro` | https://github.com/ant-design/pro-components |

## Adding Remotes (one-time setup)

```bash
git remote add upstream-antd https://github.com/ant-design/ant-design.git
git remote add upstream-icons https://github.com/ant-design/ant-design-icons.git
git remote add upstream-pro https://github.com/ant-design/pro-components.git
```

## Merge Workflow

### 1. Fetch and merge upstream

```bash
# ant-design
git fetch upstream-antd
git subtree pull --prefix=antd-forks/ant-design upstream-antd <new-tag> --squash

# ant-design-icons
git fetch upstream-icons
git subtree pull --prefix=antd-forks/ant-design-icons upstream-icons <new-tag> --squash

# pro-components
git fetch upstream-pro
git subtree pull --prefix=antd-forks/pro-components upstream-pro <new-tag> --squash
```

Replace `<new-tag>` with the upstream release tag (e.g. `5.22.0`).

### 2. Resolve conflicts

Resolve any merge conflicts in our patched files. Our internal patches take precedence unless the upstream change is a security fix.

### 3. SBOM diff

```bash
# Generate new SBOM
npx @cyclonedx/cyclonedx-npm --output-file sbom-new.json

# Diff against previous
diff <(jq -r '.components[].purl' sbom.json | sort) \
     <(jq -r '.components[].purl' sbom-new.json | sort)
```

Review any new transitive dependencies before proceeding. Flag and investigate unknown packages.

### 4. Security gate

Push to a merge request. CI must pass all of:
- SAST scan
- `npm audit --audit-level=moderate`
- `scripts/audit-lockfile.sh` (no public npm resolved URLs for antd ecosystem)

### 5. Manual approval

The `publish` stage in GitLab CI requires manual trigger (`when: manual`). A second team member must review the SBOM diff and approve.

### 6. Publish

Once approved, trigger the manual publish job to push updated packages to the internal registry.

## Rollback

If issues are found after merge, revert the subtree merge commit:

```bash
git log --oneline  # find the squash merge commit hash
git revert <commit-hash>
git push
```

## Cadence

- **Monthly**: sync all three forks on the first week of each month
- **Ad-hoc**: immediately on upstream security advisories (check https://github.com/ant-design/ant-design/security/advisories)
