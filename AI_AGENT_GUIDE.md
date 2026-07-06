# AI Agent Development Guide

**This document is for AI agents working on this codebase.** It provides step-by-step instructions for safe, effective development when human review is a last resort, not the primary safeguard.

---

## 🎯 Core Principle

**Automate guardrails. Minimize human gatekeeping.**

Your commits will be reviewed by humans, but only *after* automated checks pass. These guardrails exist because you—not human review—are the primary safeguard. Follow them religiously.

---

## 📋 Before You Write Any Code

### 1. Read & Understand

- [ ] Read `GUARDRAILS.md` (the main rulebook)
- [ ] Read `COMMIT_GUIDELINES.md` (if it exists)
- [ ] Run `npm run verify` to check baseline
- [ ] Understand the git workflow below

### 2. Check Current State

```bash
git status                    # What's modified?
git log --oneline -5          # Recent commits (study the format)
npm run check                 # Any TypeScript errors?
npm run lint                  # Any lint issues?
```

### 3. Start From a Clean main

```bash
git checkout main
git pull origin main          # Always start fresh on main
# You work on main. No feature branches — the local PR plus the human's
# push are the review gate (see the workflow below).
```

---

## 🔄 The Development Workflow

### Step 1: Understand the Request

- Restate the requirement back in your own words
- Ask clarifying questions if ambiguous
- Check if similar functionality exists (DRY principle)
- Estimate scope (is this a small fix or large feature?)

### Step 2: Plan Before Coding

- Outline the files you'll change
- Identify potential impacts (using git grep, not random edits)
- Check for existing tests to understand testing patterns
- Verify you have a clear mental model

### Step 3: Write Code

- Create/modify files
- Follow the project's conventions (see below)
- Add comments for non-obvious logic
- Write tests **alongside** code, not after

### Step 4: Verify Locally

```bash
npm run check      # TypeScript strict mode
npm run lint       # ESLint
npm run build      # Vite + esbuild
npm test           # Run tests
npm run verify     # All three above
```

**If anything fails, fix it before committing.**

### Step 5: Commit

```bash
git add .                    # Stage your changes
git commit -m "type(scope): description"  # Use Conventional Commits
```

**Husky pre-commit hook will run automatically.** If it fails, fix the errors and try again.

### Step 6: Run the Local PR

```bash
node scripts/local-pr.js
```

This reviews every commit ahead of `origin/main` and runs typecheck + lint +
tests + build. It prints **CLEAN** or **NOT CLEAN**. Do not hand off until CLEAN.

### Step 7: Hand Off to the Human

- When the local PR is CLEAN, summarize what changed and why.
- The **human** performs the push: `git push origin main`.
- **You never push.** The human's push is the last-resort safeguard.

### Step 8: Address Any Issues

- If the local PR (or the human) surfaces a problem, fix it on `main`.
- Commit the fix (`git commit`, or `git commit --amend` if not yet pushed).
- Re-run `node scripts/local-pr.js` until CLEAN, then hand off again.

---

## 📝 Code Conventions

### File Organization

```
app/
├── api/              Backend (Hono routers, database queries)
│   ├── lib/          Shared backend utilities
│   ├── routers/      tRPC endpoint definitions
│   └── boot.ts       Entry point
├── src/
│   ├── components/   React components (UI + features)
│   ├── pages/        Page components (full screens)
│   ├── hooks/        Custom React hooks
│   ├── lib/          Frontend utilities
│   └── providers/    Context, tRPC setup
└── db/               Database (Drizzle schema, migrations)
```

### Naming Conventions

- **Files:** `camelCase.ts` or `PascalCase.tsx` (React components)
- **Components:** `PascalCase` (e.g., `UserCard.tsx`)
- **Functions/variables:** `camelCase` (e.g., `getUserId()`)
- **Constants:** `UPPER_SNAKE_CASE` (e.g., `MAX_RETRIES`)
- **Directories:** `kebab-case` (e.g., `form-components/`)
- **Branches:** `type/kebab-case` (e.g., `feat/user-auth`)

### TypeScript

- **Always use strict mode** — no `any`, use `unknown` + narrowing
- **Export interfaces** — for API contracts
- **Use generics** — for reusable utilities
- **Avoid optional chaining abuse** — `obj?.prop?.method?.()` can hide bugs

Example:

```typescript
// ✅ GOOD
interface User {
  id: string;
  email: string;
  role: 'admin' | 'user';
}

function getUserRole(user: unknown): string {
  if (typeof user === 'object' && user !== null && 'role' in user) {
    return (user as User).role;
  }
  return 'unknown';
}

// ❌ BAD
function getUserRole(user: any): any {
  return user?.role;
}
```

### React Components

- Use function components + hooks (no class components)
- Extract complex logic to hooks
- Keep components focused (one responsibility)
- Use TypeScript interfaces for props

Example:

```typescript
interface ButtonProps {
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}

export function Button({ onClick, disabled, children }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
```

### Testing

- **Add tests in the same directory** as the code they test
- **Naming:** `myFunction.test.ts` or `myFunction.spec.ts`
- **Test behavior, not implementation** — don't test internal details
- **Use descriptive test names:** `should validate email format` not `test1`

Example:

```typescript
// math.ts
export function add(a: number, b: number): number {
  return a + b;
}

// math.test.ts
import { describe, it, expect } from 'vitest';
import { add } from './math';

describe('add', () => {
  it('should add two positive numbers', () => {
    expect(add(2, 3)).toBe(5);
  });

  it('should handle negative numbers', () => {
    expect(add(-2, 3)).toBe(1);
  });
});
```

---

## ✅ Pre-Commit Checklist

**Before running `git commit`, verify:**

- [ ] `npm run verify` passes (check + lint + build)
- [ ] `npm test` passes
- [ ] No `console.log`, `debugger`, or `any` in production code
- [ ] No `.only()` or `.skip()` in tests
- [ ] No secrets/API keys in code
- [ ] Comments explain *why*, not *what*
- [ ] Commit message follows Conventional Commits format
- [ ] No unrelated changes in this commit
- [ ] Diff looks correct: `git diff --cached`

---

## 🚫 Forbidden Patterns (These Will Block Your Commit)

### Files

```bash
# ❌ Don't commit
.DS_Store                    # macOS metadata
.env                         # Environment secrets
node_modules/                # Dependencies
dist/                        # Build output
*.log                        # Log files
.vscode/workspace.json       # IDE workspaces
```

### Code

```typescript
// ❌ Don't write these patterns

// Any type
function process(data: any) { }

// Unhandled promises
fetch('/api/data');  // Missing await or .catch()

// Empty catch blocks
try { risky(); } catch (e) { }

// Hardcoded secrets
const API_KEY = "sk-123456789";

// Dead code
function neverCalled() { }
const unusedVar = 5;

// Debugging left in
debugger;
console.log('DEBUG:', x);
```

---

## 🔍 Common Patterns to Use

### HTTP Requests (Use the provided HTTP client)

```typescript
// app/api/lib/http.ts already exports HttpClient
import { HttpClient } from "./http";

const client = new HttpClient("https://api.example.com", {
  headers: { Authorization: `Bearer ${token}` }
});

const data = await client.get("/endpoint");
```

### Database Queries (Use Drizzle ORM)

```typescript
import { db } from "@/db";
import { users } from "@/db/schema";

// Select
const user = await db.select().from(users).where(eq(users.id, id));

// Insert
await db.insert(users).values({ email, name });

// Update
await db.update(users).set({ name: newName }).where(eq(users.id, id));
```

### API Routes (Use tRPC + Hono)

```typescript
// app/api/routers/myRouter.ts
import { publicProcedure, router } from "@/api/router";

export const myRouter = router({
  getData: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      // Fetch data
      return { data: "..." };
    }),
  
  updateData: publicProcedure
    .input(z.object({ id: z.string(), value: z.string() }))
    .mutation(async ({ input }) => {
      // Update and return
      return { success: true };
    }),
});
```

### Frontend Data Fetching

```typescript
import { trpc } from "@/providers/trpc";

export function MyComponent() {
  const { data, isLoading, error } = trpc.myRouter.getData.useQuery({ id: "123" });
  
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  
  return <div>{data}</div>;
}
```

---

## 🆘 When Something Goes Wrong

### Commit was rejected by pre-commit hook

1. Read the error message carefully
2. Fix the issue (e.g., add missing test, remove console.log)
3. Stage the fix: `git add .`
4. Try again: `git commit -m "..."`

### Build fails locally

1. Run `npm run check` to see TypeScript errors
2. Run `npm run lint` to see linting errors
3. Fix the errors (don't use `// @ts-ignore` or `eslint-disable`)
4. Verify with `npm run verify`

### Tests fail

1. Run `npm test` to see which tests failed
2. Read the test output carefully
3. Fix the code to make the test pass
4. Never skip tests with `.skip()` unless you have a very good reason
5. If unsure, ask a human (leave a detailed note)

### Merge conflict

1. Run `git pull origin main`
2. Resolve conflicts manually (understand both sides)
3. Run `npm run verify` again
4. Commit the resolved conflicts: `git add . && git commit -m "chore: resolve merge conflicts"`

### You're stuck or uncertain

1. ⚠️ **STOP** — Don't force a commit
2. 📝 Create a note: `git notes add -m "blocking issue: ..."`
3. 🔔 Create a PR with your current work
4. Add a comment: "Blocked on: [specific issue]"
5. Wait for human feedback

---

## 📊 Metrics & Health Checks

Run these regularly to stay healthy:

```bash
# Daily checks
npm run verify              # Check + Lint + Build
npm test                    # All tests

# Weekly audit
git log --oneline -20       # Recent commits
npm run lint --report       # Full lint report
npm test --coverage         # Test coverage

# Before releasing
npm run build               # Full build
npm test                    # Full test suite
git log --oneline main..head  # Commits to release
```

---

## 🎓 Learning the Codebase

### First Time in a New Area?

1. Find the entry point (usually a route or component)
2. Trace the flow to understand how data moves
3. Read existing tests for that feature (they show expected behavior)
4. Look for similar patterns elsewhere in the codebase
5. Ask in your first commit message or a note if unsure

### Understanding Data Flow

- Frontend: Component → Hook → tRPC call → Backend
- Backend: Route → Database query → Response
- Database: Drizzle ORM handles SQL

### Finding Things

```bash
# Find a component
grep -r "UserCard" app/src/

# Find API route
grep -r "getUserProfile" app/api/

# Find database usage
grep -r "db.select" app/

# Find tests for a file
find app -name "*.test.ts" | grep myFeature
```

---

## 🚀 Ready to Work?

1. ✅ Read `GUARDRAILS.md` entirely
2. ✅ Run `npm run verify` — ensure baseline works
3. ✅ Start on `main`: `git checkout main && git pull origin main`
4. ✅ Code with confidence, commit with discipline
5. ✅ Run the local PR: `node scripts/local-pr.js`
6. ✅ Hand off to the human to push when CLEAN

**You've got this. Follow the rules, and success will follow.**

---

**Last Updated:** 2026-07-06
