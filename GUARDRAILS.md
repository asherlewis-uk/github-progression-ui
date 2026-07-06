# Repository Guardrails for AI-Managed Code

This document enforces Git, code quality, and development standards. **AI agents MUST follow these rules.** Human review is the last resort, not the primary gatekeeper.

---

## 1. Commit Standards

### Format: Conventional Commits

All commits MUST follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat` — New feature
- `fix` — Bug fix
- `refactor` — Code restructuring (no feature, no bug)
- `perf` — Performance improvement
- `test` — Test additions/fixes
- `docs` — Documentation changes
- `chore` — Tooling, dependencies, build config
- `ci` — CI/CD configuration
- `style` — Formatting only (whitespace, semicolons, etc.)
- `revert` — Revert a previous commit

### Scope

Use one of:

- `backend` — Backend code (`app/api/`)
- `frontend` — Frontend code (`app/src/`)
- `db` — Database schema/migrations (`app/db/`)
- `config` — Configuration files
- `tests` — Test files
- `docs` — Documentation
- `deps` — Dependency updates

### Subject Line Rules

1. **Imperative, present tense:** "add" not "added" or "adds"
2. **No period at end**
3. **Max 50 characters**
4. **Lowercase first letter** (unless proper noun)
5. **Specific, not vague** ("Add GitHub OAuth" not "Update code")

### Commit Body

- **Why** the change, not what (the diff shows what)
- **Impact** on existing systems
- **Breaks** or **Closes** references
- Examples:

  ```
  Closes #42
  Breaking change: API /reports endpoint now requires auth
  ```

### Examples (GOOD ✅)

```
feat(backend): add GitHub OAuth integration
fix(frontend): resolve sidebar collapse state persistence
refactor(db): normalize user preferences schema
test(backend): add coverage for email validation
docs: update deployment guide with K8s steps
```

### Examples (BAD ❌)

```
updates
WIP: stuff
fixed things
bump version
URGENT: fix this bug
```

---

## 2. Branching Strategy

This repository is **trunk-based**: all work happens on `main`. There are no
feature branches and no GitHub pull requests.

### Main Branch (`main`)

- **Always deployable**
- The AI agent commits to `main` locally
- Before anything is pushed, the agent runs the **local PR**
  (`node scripts/local-pr.js`): typecheck + lint + tests + build
- Only when the local PR is **CLEAN** does the **human push** to `main`
- The pre-push hook re-verifies cleanliness and blocks a failing push

### Why no feature branches / server-side PRs

- The agent is the primary safeguard; the human's push is the last resort
- Keeping everything on `main` keeps history linear and the remote simple
- Quality is enforced locally (hooks + local PR), not by GitHub review

---

## 3. Code Quality Gates (Automated)

### Pre-Commit Checks

**MUST pass before any commit is recorded:**

- ✅ No `console.log()` in production code
- ✅ No `.only()` or `.skip()` in tests
- ✅ No `TODO` / `FIXME` comments on main branch
- ✅ No debugging statements (debugger, console)
- ✅ No environment secrets in files
- ✅ TypeScript strict mode: `tsc -b` passes
- ✅ ESLint: `eslint .` passes (0 errors, warnings OK)
- ✅ Prettier: `prettier --check .` passes
- ✅ No trailing whitespace
- ✅ LF line endings (not CRLF)
- ✅ Max 100 characters per line (warnings at 80)

### Build Requirements

**MUST build successfully:**

```bash
npm run check    # TypeScript
npm run lint     # ESLint
npm run build    # Vite + esbuild
```

### Test Requirements

**MUST be present for:**

- Any new feature (`app/api/**/*.test.ts` or `.spec.ts`)
- Any critical bug fix
- Database migrations
- API route changes

**Run with:**

```bash
npm test
```

---

## 4. Forbidden Patterns (Blockers)

These patterns trigger **AUTOMATIC REJECTION**:

### Files

- ❌ `.DS_Store`, `.env` actual values (use `.env.example` template)
- ❌ IDE workspace files (`.vscode/workspace.json`)
- ❌ `node_modules/`, `dist/`, `build/`
- ❌ `*.log`, `*.tmp`, `*.bak`
- ❌ Private keys, tokens, secrets (check `.gitignore`)
- ❌ Compiled artifacts (`.tsbuildinfo`)
- ❌ Generated Gortex skill files (auto-generated in `.claude/skills/generated/`)

### Code

- ❌ `any` type in TypeScript (use `unknown` + narrowing)
- ❌ Empty catch blocks without explanation
- ❌ Floating promises (uncaught async)
- ❌ `eval()` or `new Function()`
- ❌ Direct database mutations in API routes (must use data layer)
- ❌ Hardcoded credentials or API keys
- ❌ Dead code (unreachable, unused functions)

### Commits

- ❌ Merge commits (use rebase, squash, or fast-forward)
- ❌ Commits > 500 lines changed (split into logical units)
- ❌ Empty commits or no-op changes
- ❌ "WIP", "temp", "fix typo" on main
- ❌ Multiple unrelated changes in one commit

---

## 5. Pull Request Standards

### PR Title Format

Same as commits: `feat(scope): description`

### PR Body MUST Include

```markdown
## Description
What does this change do?

## Type
- [ ] Feature
- [ ] Bug Fix
- [ ] Refactor
- [ ] Documentation
- [ ] Other

## Checklist
- [ ] Code follows style guide
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Documentation updated
- [ ] Tests added/updated
- [ ] `npm run verify` passes locally
- [ ] No breaking changes (or documented)

## Related Issues
Closes #123

## Breaking Changes
(List any if applicable)
```

### Review Requirements

- Minimum 1 human review (override if automated checks pass 100%)
- Automated checks MUST be green
- At least 1 approval before merge

---

## 6. Documentation Requirements

### Update When

- ✏️ API routes change → update `app/README.md` endpoints section
- ✏️ Database schema changes → document in `SCHEMA.md`
- ✏️ Environment variables added → update `.env.example`
- ✏️ Dependencies added/removed → note in CHANGELOG
- ✏️ Breaking changes → add to migration guide

### Files to Maintain

- `README.md` — Project overview, setup, running locally
- `.env.example` — All env vars with descriptions
- `CHANGELOG.md` — Version history (semver)
- `SCHEMA.md` — Database schema
- `API.md` — Endpoint documentation (if not auto-generated)

---

## 7. Release Process

### Versioning: Semantic Versioning (semver)

- `MAJOR.MINOR.PATCH` (e.g., `1.2.3`)
- MAJOR: breaking changes
- MINOR: backwards-compatible features
- PATCH: backwards-compatible bug fixes

### Release Checklist

```
- [ ] All PRs merged to main
- [ ] `npm run verify` passes
- [ ] CHANGELOG.md updated
- [ ] Version bumped in package.json
- [ ] Tag created: `git tag v1.2.3`
- [ ] Push tag: `git push origin v1.2.3`
- [ ] Build artifact created
```

---

## 8. AI Agent Rules (Mandatory)

### Before Any Edit

1. ✅ Check Git status: `git status`
2. ✅ Ensure you're on correct branch (never work on `main`)
3. ✅ Pull latest: `git pull origin <branch>`
4. ✅ Run `npm run check` to verify no breaking errors exist

### Before Any Commit

1. ✅ Run full verification: `npm run verify`
2. ✅ Review diff: `git diff --cached`
3. ✅ Check for secrets: `git diff --cached | grep -i "password\|token\|secret\|key"`
4. ✅ Ensure commit message follows Conventional Commits
5. ✅ Verify no staged changes are unrelated

### When Tests Fail

1. ✅ Fix the test or the code (don't skip tests)
2. ✅ Run `npm test` locally first
3. ✅ Add new tests for new features
4. ✅ Never commit with failing tests

### When Creating a PR

1. ✅ Use Conventional Commits format for title
2. ✅ Fill out entire PR template
3. ✅ Link related issues
4. ✅ Await human review before merging
5. ✅ If conflicts arise, resolve thoughtfully (don't blindly pick one side)

### When in Doubt

1. 🚫 **STOP** — Don't commit
2. 📝 Create a note: `git notes add -m "blocking issue: ..."`
3. 🔔 Flag for human review with a detailed comment

---

## 9. Enforcement Mechanisms

### Husky Pre-Commit Hook

Runs before every commit:

- TypeScript type check
- ESLint
- Prettier format check
- Forbidden pattern scan

**Cannot be bypassed** except with `git commit --no-verify` (audit trail left).

### GitHub Branch Protection

- Requires status checks to pass (CI/CD)
- Requires PR review (human gate)
- Enforces conventional commit format in merge commit

### Automated CI/CD

- Runs on every PR
- Rejects if:
  - Type check fails
  - Tests fail
  - Linting errors
  - Build fails
  - Coverage drops >5%

---

## 10. Monitoring & Escalation

### Weekly Audit

Run this to spot violations:

```bash
git log --oneline --all | head -20
npm run lint
npm test
```

### Escalation Path

1. **Automated rejection** → Fix and retry
2. **Human review comment** → Address feedback
3. **Merge blocked** → Debug locally, ask clarifying questions
4. **Multiple rejections** → Escalate to human, discuss approach

---

## Exceptions

None. These guardrails exist because human review is a **last resort**, not the primary safeguard.

If an exception seems necessary, it must be:

1. Documented in a commit comment
2. Approved in writing by maintainer
3. Added to this file with rationale

---

## Quick Reference

```bash
# Before starting
git pull origin main
git checkout -b feat/your-feature

# Before committing
npm run verify          # Check + Lint + Build
npm run test           # Run tests
git diff --cached      # Review changes

# Commit
git commit -m "feat(scope): description"

# Push & PR
git push origin feat/your-feature
# Create PR with template on GitHub

# After merge
git checkout main
git pull origin main
```

---

**Last Updated:** 2026-07-06  
**Enforced By:** Husky + GitHub Branch Protection + AI Agent Rules  
**Audited By:** Human review (fallback only)
