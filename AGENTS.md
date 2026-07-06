# Repository Guidelines

## Project Structure & Module Organization

The application lives under `app/`. Frontend code is in `app/src`, with route
entry points in `app/src/App.tsx` and page components in `app/src/pages`.
Reusable UI and feature components live in `app/src/components`, including
shadcn/Radix-style primitives under `app/src/components/ui`. Backend code is in
`app/api`, shared contracts are in `app/contracts`, and Drizzle schema,
relations, seed, and migrations are in `app/db`. Static entry files and app-wide
styles are in `app/index.html`, `app/src/index.css`, and `app/src/App.css`.

## Build, Test, and Development Commands

Run commands from `app/`.

- `npm run dev`: start the Vite development server.
- `npm run build`: build the Vite app and bundle `api/boot.ts` for production.
- `npm run preview`: preview the built frontend locally.
- `npm run start`: run the bundled production server from `dist/boot.js`.
- `npm run check`: run TypeScript project checks.
- `npm run lint`: run ESLint across the app.
- `npm run format`: format files with Prettier.
- `npm test`: run Vitest once.
- `npm run db:generate|db:migrate|db:push`: manage Drizzle migrations; these
  require `DATABASE_URL`.

## Coding Style & Naming Conventions

Use TypeScript, React function components, and ES modules. Prettier enforces
2-space indentation, semicolons, double quotes, LF endings, and an 80-character
print width. Name React components in `PascalCase`, hooks as `useThing`, and
general utilities in `camelCase`. Prefer configured path aliases such as `@`
and `@contracts`; Vite also maps `@db` and `db` for database modules.

## Testing Guidelines

Vitest is configured with a Node environment and currently looks for
`app/api/**/*.test.ts` and `app/api/**/*.spec.ts`. Add focused tests beside the
API module they cover, using either `.test.ts` or `.spec.ts`. Run `npm test`
before submitting backend changes, and pair broader changes with
`npm run check` and `npm run lint`.

## Commit & Pull Request Guidelines

The visible history only shows an `initial commit`, so there is no established
commit convention yet. Use short imperative subjects, for example
`Add report history filters`. Pull requests should describe the change, list
verification commands, link related issues when available, and include
screenshots or recordings for visible UI changes.

## Security & Configuration Tips

Copy `app/.env.example` for local configuration and never commit real secrets.
Drizzle commands require `DATABASE_URL`; report only whether sensitive variables
are present, not their values. Before editing runtime symbols, follow the
GitNexus impact-analysis instructions below.

<!-- gortex:communities:start -->
<!-- gortex:skills:start -->
## Community Skills

| Area | Description | Skill |
|------|-------------|-------|
| Components Ui 2 Dirs | 40 symbols | `/gortex-components-ui-2-dirs` |
| Components Ui Root | 40 symbols | `/gortex-components-ui-root` |
| Api Lib Generatefallbackreport | 28 symbols | `/gortex-api-lib-generatefallbackreport` |
| Api Lib Request | 26 symbols | `/gortex-api-lib-request` |
| Api Lib Get | 24 symbols | `/gortex-api-lib-get` |
| Components Ui Useformfield | 21 symbols | `/gortex-components-ui-useformfield` |
| Pages Dashboard | 19 symbols | `/gortex-pages-dashboard` |
| Components Ui Usesidebar | 16 symbols | `/gortex-components-ui-usesidebar` |
| Components Ui Usecarousel | 15 symbols | `/gortex-components-ui-usecarousel` |
| Contracts | 14 symbols | `/gortex-contracts` |
| Components Contributionheatmap | 13 symbols | `/gortex-components-contributionheatmap` |
| Components Minisparkline | 12 symbols | `/gortex-components-minisparkline` |
| Components Ui Getpayloadconfigfrompayload | 11 symbols | `/gortex-components-ui-getpayloadconfigfrompayload` |
| Components Activityvisualization | 11 symbols | `/gortex-components-activityvisualization` |
| Components Ui Item | 10 symbols | `/gortex-components-ui-item` |
| Community 45 | 8 symbols | `/gortex-community-45` |
| 1 Dirs | 8 symbols | `/gortex-1-dirs` |
| Components Reportdisplay | 7 symbols | `/gortex-components-reportdisplay` |
| Components Ui Inputotpslot | 5 symbols | `/gortex-components-ui-inputotpslot` |
| Pages Handlegenerate | 5 symbols | `/gortex-pages-handlegenerate` |
<!-- gortex:skills:end -->

<!-- gortex:communities:end -->

<!-- gitnexus:start -->
# GitNexus — Code Intelligence

This project is indexed by GitNexus as **github-progression-ui** (629 symbols, 1410 relationships, 30 execution flows). Use the GitNexus MCP tools to understand code, assess impact, and navigate safely.

> Index stale? Run `node .gitnexus/run.cjs analyze` from the project root — it auto-selects an available runner. No `.gitnexus/run.cjs` yet? `npx gitnexus analyze` (npm 11 crash → `npm i -g gitnexus`; #1939).

## Always Do

- **MUST run impact analysis before editing any symbol.** Before modifying a function, class, or method, run `impact({target: "symbolName", direction: "upstream"})` and report the blast radius (direct callers, affected processes, risk level) to the user.
- **MUST run `detect_changes()` before committing** to verify your changes only affect expected symbols and execution flows. For regression review, compare against the default branch: `detect_changes({scope: "compare", base_ref: "main"})`.
- **MUST warn the user** if impact analysis returns HIGH or CRITICAL risk before proceeding with edits.
- When exploring unfamiliar code, use `query({search_query: "concept"})` to find execution flows instead of grepping. It returns process-grouped results ranked by relevance.
- When you need full context on a specific symbol — callers, callees, which execution flows it participates in — use `context({name: "symbolName"})`.
- For security review, `explain({target: "fileOrSymbol"})` lists taint findings (source→sink flows; needs `analyze --pdg`).

## Never Do

- NEVER edit a function, class, or method without first running `impact` on it.
- NEVER ignore HIGH or CRITICAL risk warnings from impact analysis.
- NEVER rename symbols with find-and-replace — use `rename` which understands the call graph.
- NEVER commit changes without running `detect_changes()` to check affected scope.

## Resources

| Resource | Use for |
|----------|---------|
| `gitnexus://repo/github-progression-ui/context` | Codebase overview, check index freshness |
| `gitnexus://repo/github-progression-ui/clusters` | All functional areas |
| `gitnexus://repo/github-progression-ui/processes` | All execution flows |
| `gitnexus://repo/github-progression-ui/process/{name}` | Step-by-step execution trace |

## CLI

| Task | Read this skill file |
|------|---------------------|
| Understand architecture / "How does X work?" | `.claude/skills/gitnexus/gitnexus-exploring/SKILL.md` |
| Blast radius / "What breaks if I change X?" | `.claude/skills/gitnexus/gitnexus-impact-analysis/SKILL.md` |
| Trace bugs / "Why is X failing?" | `.claude/skills/gitnexus/gitnexus-debugging/SKILL.md` |
| Rename / extract / split / refactor | `.claude/skills/gitnexus/gitnexus-refactoring/SKILL.md` |
| Tools, resources, schema reference | `.claude/skills/gitnexus/gitnexus-guide/SKILL.md` |
| Index, status, clean, wiki CLI commands | `.claude/skills/gitnexus/gitnexus-cli/SKILL.md` |

<!-- gitnexus:end -->
