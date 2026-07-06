# GitHub Branch Protection Rules

This document describes the branch protection rules that should be configured for this repository. These rules prevent direct commits to `main` and enforce quality gates.

## Configuration Steps

### 1. Go to Repository Settings

1. GitHub → Repository → Settings
2. Navigate to: **Rules** → **Rulesets** → **New ruleset**

### 2. Create Ruleset: "Main Branch Protection"

#### Basic Settings

- **Name:** `Main Branch Protection`
- **Description:** `Enforce code quality and review process for main branch`
- **Enforcement level:** `Active`
- **Target branches:** `Include` → `main`

#### Enforcement Rules

##### Restrict Updates

- [x] **Require pull request reviews before merging**
  - Required number of approvals: `1`
  - Require approval of the most recent reviewable push: `true`
  - Require code owner review: `false` (no CODEOWNERS file yet)
  - Dismiss stale pull request approvals: `true`

- [x] **Require status checks to pass**
  - Required status checks to pass:
    - `build` (CI/CD pipeline)
    - `lint` (linting)
    - `test` (tests)
    - `type-check` (TypeScript)
  - Strict requirement: `true` (must be up-to-date with main)

- [x] **Require branches to be up to date before merging**
  - Automatically update branches: `true` (auto-merge with main if CI passes)

- [x] **Require conversation resolution before merging**
  - All conversations must be resolved: `true`

- [x] **Require merge queue**
  - Enabled: `false` (overkill for small team)

- [x] **Require deployment status**
  - Enabled: `false` (not yet applicable)

##### Restrict Pushes

- [x] **Restrict who can push**
  - Restrict to roles: Admin (only)
  - OR: Select specific users/teams

##### Automatic Deletion

- [x] **Automatically delete head branches**
  - After PR merge, delete the feature branch

---

## GitHub Actions (CI/CD)

Create `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  push:
    branches: [main, 'feat/**', 'fix/**', 'refactor/**']
  pull_request:
    branches: [main]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - run: npm ci
      - run: npm run check
    name: type-check

  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - run: npm ci
      - run: npm run lint
    name: lint

  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - run: npm ci
      - run: npm test
    name: test

  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - run: npm ci
      - run: npm run build
    name: build
```

---

## How to Apply These Rules

### Option A: Via GitHub UI

1. Go to Settings → Rules → Create new ruleset
2. Follow the configuration above
3. Click "Create"

### Option B: Via Terraform (Infrastructure as Code)

If your organization uses Terraform:

```hcl
resource "github_repository_ruleset" "main" {
  repository       = github_repository.this.name
  name            = "Main Branch Protection"
  target          = "branch"
  enforcement     = "active"

  rules {
    creation                = false
    update                  = true
    deletion                = false
    required_linear_history = true
    required_deployments = {
      required_deployment_environments = ["production"]
    }
    required_pull_request_reviews = {
      required_approving_review_count = 1
      dismiss_stale_reviews           = true
      require_last_push_approval      = true
    }
    required_status_checks = {
      required_checks = [
        "type-check",
        "lint",
        "test",
        "build"
      ]
      strict_required_status_checks_policy = true
    }
  }

  conditions {
    ref_name {
      include = ["refs/heads/main"]
    }
  }
}
```

---

## What These Rules Prevent

✅ **Blocked:**

- Direct commits to `main` (must use PR)
- Merging PRs with failing tests
- Merging PRs with unresolved comments
- Merging PRs that are out-of-sync with latest `main`
- Force-pushes to `main` (except admins)
- Merging with TypeScript errors
- Merging with ESLint violations

✅ **Allowed:**

- Feature branch work (any format)
- PR review and discussion
- Merging after all checks pass + 1 approval

---

## Testing These Rules Locally

You can simulate these checks locally before pushing:

```bash
# Pre-push hook (see .husky/pre-push)
npm run verify

# Simulate PR status checks
npm run check && npm run lint && npm test && npm run build

# Check branch name
git branch -m feat/valid-name
```

---

## Troubleshooting

### "PR blocked: required status check failed"

- Run locally: `npm run verify`
- Fix errors
- Commit and push
- CI will retry automatically

### "Cannot merge: branch is out of date"

- GitHub can auto-update; ruleset has this enabled
- Or manually: `git pull origin main` then `git push origin feat/branch`

### "Cannot push to main"

- This is expected — use PR instead
- Create feature branch and open PR
- Admin can override if emergency (leaves audit trail)

---

## Monitoring Compliance

Check rule compliance with:

```bash
# Via GitHub CLI
gh api repos/:owner/:repo/rulesets

# Via UI
Settings → Rules → View detailed statistics
```

---

**Last Updated:** 2026-07-06
