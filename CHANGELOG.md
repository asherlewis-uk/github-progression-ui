# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Git guardrails: Husky hooks (pre-commit, commit-msg, prepare-commit-msg,
  pre-push) enforcing Conventional Commits, blocking forbidden files and
  secrets, and preventing direct pushes to `main`
- commitlint rules, `.editorconfig`, a PR template, and a self-healing
  `scripts/setup-husky.js` verification script
- Guardrails documentation suite: `GUARDRAILS*.md`, `AI_AGENT_GUIDE.md`,
  `BRANCH_PROTECTION.md`, `QUICKSTART.md`, and this changelog
- Initial commit with complete application structure
- GitHub activity tracking dashboard
- AI-powered progress report generation (Moonshot API integration)
- Contribution heatmap visualization
- Activity feed with recent commits
- Repository grid view with statistics
- Report history tracking
- 40+ shadcn/ui components with Radix UI
- Type-safe API with tRPC
- React Query for data fetching
- Drizzle ORM database schema (prepared)
- TypeScript strict mode throughout
- ESLint + Prettier configuration
- Vitest test framework setup
- Docker support (.dockerignore)
- Comprehensive README with setup instructions

### Changed

- Activated Git hooks via `core.hooksPath=.husky` (no npm husky dependency,
  which suits the app living in `app/` with no root `package.json`)

### Removed

- Old shadcn/ui reference project `ui-shadcn-4.7.0/` (~89 MB of unused
  reference material bundled in the initial commit)
- Tracked `.DS_Store` OS metadata files (now gitignored)

### Fixed

- Pre-commit hook no longer blocks commits that remove a forbidden file
  (staged deletions are excluded from the forbidden-file check)
- Secret scanner is now file-aware: real code is blocked, while documentation
  anti-pattern examples only warn
- Setup verifier checks and self-heals `core.hooksPath` instead of assuming
  an npm husky install

### Security

- Environment variable validation in `.env.example`
- Type-safe GitHub API integration
- API middleware for request handling

### Infrastructure

- Vite + esbuild build configuration
- Hono backend server (Node.js)
- tRPC router pattern
- Tailwind CSS theming

---

## Version History

### [0.0.0] - Initial Release Date TBD

First release. See "Unreleased" section above for details.

---

## Guidelines for Contributors

### When to Update This File

- ✅ **ALWAYS** when making changes that affect users:
  - New features
  - Bug fixes
  - Breaking changes
  - Security patches
  - Performance improvements
  - Database schema changes
  - Dependency updates

- ❌ **NEVER** for:
  - Internal refactoring (no user impact)
  - Documentation fixes
  - CI/CD improvements
  - Linting changes

### Format

```markdown
## [VERSION] - YYYY-MM-DD

### Added
- New features
- New optional parameters

### Changed
- Changes in existing functionality
- Updated dependencies

### Deprecated
- Soon-to-be removed features

### Removed
- Removed features
- Removed APIs

### Fixed
- Bug fixes

### Security
- Security patches or advisories
```

### Versioning

- `MAJOR` — Breaking changes (require migration)
- `MINOR` — New backwards-compatible features
- `PATCH` — Bug fixes only
- `0.x.y` — Unstable/in-development versions

### Before Release

1. Update this file with version number and date
2. Update `app/package.json` version
3. Create git tag: `git tag v0.1.0`
4. Push tag: `git push origin v0.1.0`

---

**Last Updated:** 2026-07-06
