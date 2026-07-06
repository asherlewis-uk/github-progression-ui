# 🚀 Quick Start Guide

**First time here?** Follow these steps to get started.

---

## ⚡ 5-Minute Setup

```bash
# 1. Install app dependencies (the app lives in app/)
cd app && npm install && cd ..

# 2. Activate Git hooks (no npm package needed)
git config core.hooksPath .husky

# 3. Verify setup (also self-heals activation)
node scripts/setup-husky.js
```

If the verification passes, you're done! Your commits will now be automatically checked.

---

## 📖 Know Before You Code

### Read These (5-10 minutes)

- [`GUARDRAILS_OVERVIEW.md`](GUARDRAILS_OVERVIEW.md) — Philosophy & benefits
- [`AI_AGENT_GUIDE.md`](AI_AGENT_GUIDE.md) — How to work here

### Reference These (when needed)

- [`GUARDRAILS.md`](GUARDRAILS.md) — Complete rulebook
- [`AI_AGENT_GUIDE.md`](AI_AGENT_GUIDE.md) — Troubleshooting

---

## 🔄 Development Workflow

Everything stays on `main`. The AI agent does the work and reviews it locally;
the human does the actual push. **No feature branches, no GitHub PRs.**

### 1. Agent codes & verifies (in app/)

```bash
cd app
npm run check    # TypeScript
npm run lint     # ESLint
npm test         # Tests
npm run build    # Build
cd ..
```

### 2. Agent commits locally

```bash
git add .
git commit -m "feat(scope): description"
# Pre-commit + commit-msg hooks run automatically
```

### 3. Agent runs the local PR

```bash
node scripts/local-pr.js
# Reviews every commit ahead of origin/main and runs
# typecheck + lint + tests + build. Reports CLEAN or NOT CLEAN.
```

### 4. Human pushes — only if CLEAN

```bash
# The human reviews the local-PR verdict, then pushes to main:
git push origin main
# Pre-push hook re-verifies cleanliness and blocks if anything fails.
```

---

## ✅ Commit Message Format

```
type(scope): subject
```

**Types:** `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `chore`, `ci`, `style`, `revert`

**Scopes:** `backend`, `frontend`, `db`, `config`, `tests`, `docs`, `deps`

**Examples:**

```
✓ feat(backend): add GitHub OAuth
✓ fix(frontend): resolve sidebar collapse state
✓ test(backend): add email validation coverage
✓ docs: update deployment guide
✓ chore(deps): bump React to 18.3
```

---

## 🚫 Will Get Rejected

```bash
# ❌ Bad commit message
git commit -m "updates"

# ❌ Console logs in production code
console.log('debug');

# ❌ Using 'any' type
const x: any = data;

# ❌ Test with .only()
it.only('test', () => {});

# ❌ Committing secrets
git add .env

# ❌ Pushing code that fails verify (typecheck / lint / build)
git push origin main   # pre-push hook blocks it if not CLEAN
```

---

## 🆘 If Something Fails

### Commit rejected

```bash
# Read the error message
# Fix the issue
npm run verify
git add .
git commit -m "feat(scope): description"
```

### Can't understand a rule

```bash
# Read: GUARDRAILS.md
# or: GUARDRAILS_INDEX.md (find by topic)
```

### Husky not working

```bash
# Verify and auto-repair setup
node scripts/setup-husky.js

# Or activate manually
git config core.hooksPath .husky
chmod +x .husky/*
```

### Want to bypass (emergency only)

```bash
git commit --no-verify  # Skips pre-commit
git push --no-verify    # Skips pre-push
# ⚠️ This leaves an audit trail
```

---

## 📚 Full Documentation

- **Overview:** [`GUARDRAILS_OVERVIEW.md`](GUARDRAILS_OVERVIEW.md)
- **Rules:** [`GUARDRAILS.md`](GUARDRAILS.md)
- **AI Agents:** [`AI_AGENT_GUIDE.md`](AI_AGENT_GUIDE.md)
- **Setup:** [`GUARDRAILS_SETUP.md`](GUARDRAILS_SETUP.md)
- **GitHub:** [`BRANCH_PROTECTION.md`](BRANCH_PROTECTION.md)
- **Index:** [`GUARDRAILS_INDEX.md`](GUARDRAILS_INDEX.md)

---

**Ready?** Start coding on `main` — commit, review, hand off.

```bash
# after committing your work:
node scripts/local-pr.js   # then the human pushes if CLEAN
# 🎯 Go build something awesome
```
