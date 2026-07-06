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

### Start a feature

```bash
git checkout -b feat/your-feature-name
npm run verify  # Verify baseline
```

### Code normally

```bash
# Edit files, write tests
npm run check    # TypeScript
npm run lint     # ESLint
npm test         # Tests
npm run build    # Build
```

### Commit

```bash
git add .
git commit -m "feat(scope): description"
# Pre-commit hook runs automatically
# If it fails, fix and retry
```

### Push

```bash
git push origin feat/your-feature-name
# Pre-push hook runs automatically
# If it fails, fix and retry
```

### Create PR

1. Go to GitHub
2. Open PR from your feature branch
3. Fill out the template
4. CI checks run automatically
5. Wait for approval
6. Merge when approved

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

# ❌ Pushing to main
git push origin main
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

**Ready?** Create a feature branch and start coding!

```bash
git checkout -b feat/my-feature
# 🎯 Go build something awesome
```
