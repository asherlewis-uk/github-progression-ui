# 🛡️ Repository Guardrails — Setup & Enforcement

This repository enforces automated guardrails to maintain code quality and Git best practices. **AI agents manage this code. Humans review as a fallback.**

## 📚 Quick Navigation

| Document | Purpose |
|----------|---------|
| **`GUARDRAILS.md`** | The main rulebook — all enforced standards |
| **`AI_AGENT_GUIDE.md`** | Step-by-step instructions for AI agents working here |
| **`COMMIT_GUIDELINES.md`** | Commit message format requirements (if exists) |
| **`BRANCH_PROTECTION.md`** | GitHub branch protection rules to configure |
| **This file** | Overview & setup instructions |

---

## 🚀 What's Enforced?

### Pre-Commit Checks ✅

- **TypeScript:** `npm run check` — no `any` types, strict mode
- **ESLint:** `npm run lint` — code quality rules
- **Prettier:** Format verification — consistent style
- **Forbidden patterns:** No secrets, .DS_Store, console.log, etc.
- **Commit message:** Conventional Commits format (`type(scope): subject`)

### Pre-Push Checks ✅

- No direct pushes to `main` branch
- Build verification before pushing
- Commit message format validation

### GitHub Branch Protection ✅

- Requires PR for all changes to `main`
- Requires 1 human approval
- Requires CI/CD checks to pass
- Blocks merging with unresolved comments
- Auto-deletes feature branches after merge

---

## 🔧 Setup Instructions

### For Local Development

#### 1. Install Dependencies

```bash
# The app and its package.json live in app/
cd app && npm install && cd ..
```

#### 2. Set Up Husky (Git Hooks)

```bash
# Activate Git hooks — no npm package required.
# The hooks in .husky/ are wired via Git's core.hooksPath.
git config core.hooksPath .husky

# Verify setup (also self-heals activation and permissions)
node scripts/setup-husky.js
```

#### 3. Test the Setup

```bash
# Try a test commit (will be rejected by hooks)
echo "test" > test.txt
git add test.txt
git commit -m "test"  # Will fail — not conventional format

# Fix and retry
rm test.txt
git reset

# Commit correctly
git add .
git commit -m "chore: cleanup"
```

### For GitHub Repository

#### 1. Configure Branch Protection

Follow instructions in `BRANCH_PROTECTION.md`:

- Enable main branch protection
- Require PR reviews (1 approval)
- Require status checks to pass
- Require branches up-to-date

#### 2. Set Up CI/CD

Copy the CI workflow from `BRANCH_PROTECTION.md`:

```bash
mkdir -p .github/workflows
# Create .github/workflows/ci.yml with workflow from BRANCH_PROTECTION.md
```

#### 3. Configure Default Branch

- Go to Repository Settings
- Under "General", set "Default branch" to `main`
- Ensure all branches are set to merge with `main`

---

## 📋 How the Guardrails Work

### Commit Workflow

```
Your code changes
    ↓
git commit
    ↓
Pre-commit hook (local)
  ├─ TypeScript check
  ├─ Lint check
  ├─ Forbidden pattern scan
  ├─ Commit message validation
    ↓ (all pass)
Prepare-commit-msg hook
  └─ Suggest proper format
    ↓
Commit recorded
    ↓
Commit-msg hook (validate message)
    ↓ (valid)
git push
    ↓
Pre-push hook
  ├─ Verify not pushing to main
  ├─ Check build
  └─ Validate commits
    ↓ (all pass)
Push to remote
    ↓
GitHub CI/CD (automated)
  ├─ TypeScript check
  ├─ Lint check
  ├─ Build
  ├─ Tests
    ↓ (all pass)
PR awaits review
    ↓
Human review + approval
    ↓
Branch protection allows merge
    ↓
Merge to main
```

---

## 🚫 What Gets Blocked?

### Automatic Rejection (Pre-commit)

```bash
# ❌ Console logs in production code
console.log('debugging');

# ❌ Using 'any' type
const x: any = data;

# ❌ Unresolved test helpers
describe('test', () => { it.only('test', () => {}); });

# ❌ Committing .env files
git add .env

# ❌ Invalid commit message
git commit -m "updates"  # Should be: feat(scope): description
```

### Manual Review (but documented)

```bash
# ⚠️ TODO/FIXME on main branch (OK on feature branch)
// TODO: implement this

# ⚠️ Long commit subject (discouraged but allowed)
git commit -m "feat: this is a very long subject that exceeds 72 chars"

# ⚠️ Pushing to branch for first time (expected)
git push origin feat/my-new-branch
```

---

## 🆘 Troubleshooting

### "Pre-commit hook failed"

```bash
# 1. Read the error message
# 2. Fix the issue
npm run check      # Fix TypeScript errors
npm run lint       # Fix linting errors
npm run build      # Fix build errors

# 3. Try commit again
git add .
git commit -m "fix: resolve issues"
```

### "Husky hooks not running"

```bash
# Verify and auto-repair setup
node scripts/setup-husky.js

# Or re-activate manually
git config core.hooksPath .husky

# Check hook permissions
ls -l .husky/
# Should see -rwxr-xr-x (executable bit)
```

### "Cannot push to main"

```bash
# This is expected — use a feature branch
git checkout main
git pull origin main
git checkout -b feat/your-feature  # New branch

# Make changes
git add .
git commit -m "feat(scope): description"

# Push and open PR
git push origin feat/your-feature
```

### "Build fails on push"

```bash
# Run locally first
npm run verify    # check + lint + build

# Fix any errors
# Then try push again
git push origin feat/your-branch
```

### Need to bypass hooks (emergency only)

```bash
# ⚠️ THIS LEAVES AN AUDIT TRAIL
git commit --no-verify  # Skips pre-commit hook
git push --no-verify    # Skips pre-push hook

# Document why you bypassed
git notes add -m "bypassed hooks because: [reason]"
```

---

## 📊 Monitoring & Audits

### Weekly Checklist

```bash
# Check recent commits follow format
git log --oneline main..HEAD -10

# Verify tests pass
npm test

# Verify build is clean
npm run verify

# Check for TODOs left behind
grep -r "TODO\|FIXME" app/src --include="*.ts" --include="*.tsx"
```

### Before Release

```bash
# Verify all systems
npm run verify
npm test
npm run build

# Check commit history since last release
git log --oneline v1.0.0..HEAD

# Create release tag
git tag -a v1.1.0 -m "Release 1.1.0"
git push origin v1.1.0
```

---

## 🔑 Key Rules (TL;DR)

1. **Always start with**: `git checkout -b feat/your-feature` (never work on main)
2. **Before committing**: `npm run verify` must pass
3. **Commit format**: `type(scope): subject` (e.g., `feat(backend): add OAuth`)
4. **Before pushing**: `npm run verify` again
5. **Never force-push** to main (normal branches: use with caution)
6. **All changes via PR** to main
7. **Human review** gates main branch merges

---

## 📖 For More Details

- **Full guardrails**: Read `GUARDRAILS.md`
- **AI agent instructions**: Read `AI_AGENT_GUIDE.md`
- **GitHub setup**: Read `BRANCH_PROTECTION.md`
- **Commit format**: Run `git commit --help` (shows Conventional Commits)
- **Conventional Commits**: <https://www.conventionalcommits.org/>

---

## 🎯 Philosophy

> **Automate guardrails. Minimize human gatekeeping.**

These rules exist because:

- ✅ AI agents can follow strict, documented rules reliably
- ✅ Automated checks catch mistakes before human review
- ✅ Human review becomes a refinement step, not a gatekeeper
- ✅ Audit trails are preserved for all decisions

**Follow the guardrails, and success will follow.**

---

**Last Updated:** 2026-07-06  
**Maintained By:** Repository Guardrails System  
**Questions?** See `GUARDRAILS.md` or `AI_AGENT_GUIDE.md`
