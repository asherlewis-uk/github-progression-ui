# 🗺️ Guardrails Documentation Index

Quick reference to find what you need.

---

## 📍 Start Here

**New to this repo?**

1. Read: [`GUARDRAILS_OVERVIEW.md`](GUARDRAILS_OVERVIEW.md) (10 min)
2. Read: [`AI_AGENT_GUIDE.md`](AI_AGENT_GUIDE.md) (15 min)
3. Do: Set up local environment (see `GUARDRAILS_SETUP.md`)

---

## 📚 Complete Documentation Map

### Executive Level (High-level overview)

| File | Audience | Time | What It Covers |
|------|----------|------|---|
| **`GUARDRAILS_OVERVIEW.md`** | Everyone | 10 min | Philosophy, benefits, quick reference |

### Implementation Level (Rules & procedures)

| File | Audience | Time | What It Covers |
|------|----------|------|---|
| **`GUARDRAILS.md`** | Developers, AI | 30 min | Complete rulebook (10 sections) |
| **`AI_AGENT_GUIDE.md`** | AI agents | 20 min | Workflow, code patterns, examples |
| **`COMMIT_GUIDELINES.md`** | Developers | 5 min | Commit format standards (if exists) |

### Setup & Deployment (Installation & configuration)

| File | Audience | Time | What It Covers |
|------|----------|------|---|
| **`GUARDRAILS_SETUP.md`** | Developers | 15 min | Local setup, troubleshooting |
| **`GUARDRAILS_CHECKLIST.md`** | DevOps | 10 min | Implementation status, setup phases |
| **`BRANCH_PROTECTION.md`** | DevOps, Admin | 20 min | GitHub rules, CI/CD config |

### Project Documentation (Project-specific)

| File | Audience | Time | What It Covers |
|------|----------|------|---|
| **`CHANGELOG.md`** | Everyone | 5 min | Version history & tracking |
| **`.github/PULL_REQUEST_TEMPLATE.md`** | Developers | 2 min | PR format & checklist |

### Configuration Files (Not meant to be read, but important)

| File | Purpose | Auto-enforced |
|------|---------|---|
| `.editorconfig` | Editor formatting standards | ✅ Yes (IDE support) |
| `.prettierignore` | Files to skip formatting | ✅ Yes (Prettier) |
| `.commitlintrc.json` | Commit message validation | ✅ Yes (Git hook) |
| `.husky/pre-commit` | Pre-commit hook (check/lint/test) | ✅ Yes (Git) |
| `.husky/prepare-commit-msg` | Commit message suggestions | ✅ Yes (Git) |
| `.husky/commit-msg` | Commit message validation | ✅ Yes (Git) |
| `.husky/pre-push` | Pre-push safety checks | ✅ Yes (Git) |

### Utility Scripts

| File | Purpose |
|------|---------|
| `scripts/setup-husky.js` | Verify Husky is working |

---

## 🎯 Find by Use Case

### "I'm new to this project"

1. Read [`GUARDRAILS_OVERVIEW.md`](GUARDRAILS_OVERVIEW.md)
2. Run `node scripts/setup-husky.js`
3. Read [`AI_AGENT_GUIDE.md`](AI_AGENT_GUIDE.md)

### "I need to set up this repo"

1. Read [`GUARDRAILS_SETUP.md`](GUARDRAILS_SETUP.md)
2. Run setup commands
3. Verify with `node scripts/setup-husky.js`

### "I need to configure GitHub"

1. Read [`BRANCH_PROTECTION.md`](BRANCH_PROTECTION.md)
2. Follow setup steps in "Configuration Steps" section
3. Test with sample PR

### "My commit was rejected"

1. Read the error message
2. Check [`AI_AGENT_GUIDE.md`](AI_AGENT_GUIDE.md) section "When Something Goes Wrong"
3. Fix the issue and retry

### "I want to understand all the rules"

1. Read [`GUARDRAILS.md`](GUARDRAILS.md) completely
2. Reference specific sections as needed

### "I need to update/change a rule"

1. Update [`GUARDRAILS.md`](GUARDRAILS.md)
2. Update affected hooks (if applicable)
3. Merge via PR
4. Document in PR why change was needed

### "I'm reviewing a PR"

1. Check [`GUARDRAILS.md`](GUARDRAILS.md) section 5 (PR Standards)
2. Verify PR template is filled out
3. Check automated checks are green
4. Focus on logic/design (syntax is already verified)

### "I need to make a release"

1. Check `CHANGELOG.md` format
2. Update `CHANGELOG.md` with new version
3. Follow version guidelines (semver)
4. Tag: `git tag v1.2.3`
5. Push tag: `git push origin v1.2.3`

---

## 🔍 Find by Topic

### Commits

- **Format:** [`GUARDRAILS.md`](GUARDRAILS.md) section 1
- **Examples:** [`AI_AGENT_GUIDE.md`](AI_AGENT_GUIDE.md) section on Conventional Commits
- **Validation:** `.commitlintrc.json`

### Branching

- **Strategy:** [`GUARDRAILS.md`](GUARDRAILS.md) section 2
- **How to create:** [`AI_AGENT_GUIDE.md`](AI_AGENT_GUIDE.md) workflow section
- **Protection:** [`BRANCH_PROTECTION.md`](BRANCH_PROTECTION.md)

### Code Quality

- **Requirements:** [`GUARDRAILS.md`](GUARDRAILS.md) section 3
- **Pre-commit checks:** `.husky/pre-commit`
- **Configuration:** `tsconfig.json`, `eslint.config.js`

### Testing

- **Requirements:** [`GUARDRAILS.md`](GUARDRAILS.md) section 3
- **How to write:** [`AI_AGENT_GUIDE.md`](AI_AGENT_GUIDE.md) section "Common Patterns"
- **Framework:** `vitest.config.ts`

### Security

- **Forbidden patterns:** [`GUARDRAILS.md`](GUARDRAILS.md) section 4
- **Files to ignore:** `.gitignore`, `.prettierignore`
- **Secrets scanning:** `.husky/pre-commit`

### Documentation

- **What to maintain:** [`GUARDRAILS.md`](GUARDRAILS.md) section 6
- **Versioning:** `CHANGELOG.md`
- **Template:** `.github/PULL_REQUEST_TEMPLATE.md`

### Releases

- **Process:** [`GUARDRAILS.md`](GUARDRAILS.md) section 7
- **Versioning:** `CHANGELOG.md`

### AI Agent Rules

- **All rules:** [`AI_AGENT_GUIDE.md`](AI_AGENT_GUIDE.md) section 8
- **Workflow:** [`AI_AGENT_GUIDE.md`](AI_AGENT_GUIDE.md) sections 1-7

---

## 📊 Document Statistics

| Document | Lines | Sections | Read Time |
|----------|-------|----------|-----------|
| `GUARDRAILS_OVERVIEW.md` | 250 | 12 | 10 min |
| `GUARDRAILS.md` | 500 | 10 | 30 min |
| `AI_AGENT_GUIDE.md` | 400 | 10 | 20 min |
| `GUARDRAILS_SETUP.md` | 350 | 8 | 15 min |
| `BRANCH_PROTECTION.md` | 300 | 6 | 20 min |
| `GUARDRAILS_CHECKLIST.md` | 250 | 8 | 10 min |

**Total documentation:** ~2,000 lines, ~1-2 hours to fully read

---

## 🔗 Quick Links

### Most Important Files

- [`GUARDRAILS.md`](GUARDRAILS.md) — The rulebook
- [`AI_AGENT_GUIDE.md`](AI_AGENT_GUIDE.md) — For AI agents
- [`.husky/pre-commit`](.husky/pre-commit) — Main enforcement hook

### Configuration

- [`.commitlintrc.json`](.commitlintrc.json) — Commit validation
- [`.editorconfig`](.editorconfig) — Formatting standards
- [`app/.prettierignore`](app/.prettierignore) — Prettier config

### GitHub Integration

- [`BRANCH_PROTECTION.md`](BRANCH_PROTECTION.md) — Branch rules
- [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md) — PR template

### Status & Tracking

- [`CHANGELOG.md`](CHANGELOG.md) — Version history
- [`GUARDRAILS_CHECKLIST.md`](GUARDRAILS_CHECKLIST.md) — Implementation status

---

## 🆘 Troubleshooting Guide

### Problem → Solution Path

| Problem | Read This | Then Do This |
|---------|-----------|---|
| Commit rejected | [`AI_AGENT_GUIDE.md`](AI_AGENT_GUIDE.md) "When Something Goes Wrong" | Fix errors, retry |
| Don't understand rules | [`GUARDRAILS.md`](GUARDRAILS.md) | Find specific section |
| Husky not working | [`GUARDRAILS_SETUP.md`](GUARDRAILS_SETUP.md) troubleshooting | Run `node scripts/setup-husky.js` |
| Can't push to main | [`AI_AGENT_GUIDE.md`](AI_AGENT_GUIDE.md) workflow | Create feature branch |
| Need to set up GitHub | [`BRANCH_PROTECTION.md`](BRANCH_PROTECTION.md) | Follow setup steps |
| Release process | [`GUARDRAILS.md`](GUARDRAILS.md) section 7 | Follow checklist |

---

## 📞 Getting Help

1. **Check this index first**
2. **Find the relevant document**
3. **Search within the document**
4. **Check troubleshooting section**
5. **If still stuck:** Leave a note in PR or issue

---

## 📝 Contributing to Documentation

Want to improve these docs?

1. Create PR with changes
2. Title: `docs: clarify [topic]`
3. Explain why change improves clarity
4. Wait for review

---

## 🗓️ Last Updated

| Document | Date | Version |
|----------|------|---------|
| `GUARDRAILS_OVERVIEW.md` | 2026-07-06 | 1.0 |
| `GUARDRAILS.md` | 2026-07-06 | 1.0 |
| `AI_AGENT_GUIDE.md` | 2026-07-06 | 1.0 |
| `GUARDRAILS_SETUP.md` | 2026-07-06 | 1.0 |
| `BRANCH_PROTECTION.md` | 2026-07-06 | 1.0 |
| `GUARDRAILS_CHECKLIST.md` | 2026-07-06 | 1.0 |

---

**All guardrails documentation created on:** 2026-07-06
