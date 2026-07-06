#!/usr/bin/env node

/**
 * Local PR — the AI agent's review gate.
 *
 * Workflow for this repository (everything stays on `main`):
 *   1. The agent writes code and commits locally.
 *   2. The agent runs THIS script to review everything that would land on
 *      origin/main: the commits, the diff, and a full verification pass
 *      (typecheck + lint + tests + build) in app/.
 *   3. If the verdict is CLEAN, the human pushes the reviewed commits to main.
 *
 * Nothing reaches the remote until this passes AND the human approves the push.
 * The agent never pushes; the human's push is the last-resort safeguard.
 *
 * Exit code: 0 = CLEAN (safe for the human to push), 1 = NOT CLEAN (fix first).
 */

const { execSync } = require('child_process');

const RESET = '\x1b[0m';
const RED = '\x1b[31m';
const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const BLUE = '\x1b[34m';

const log = (color, message) => console.log(`${color}${message}${RESET}`);
const sh = (cmd, opts = {}) => execSync(cmd, { encoding: 'utf-8', ...opts });

log(BLUE, '\n🔍 Local PR review\n');

let clean = true;

// 1. What would land on main -------------------------------------------------
let commits = '';
try {
  commits = sh('git rev-list origin/main..HEAD --oneline').trim();
} catch (e) {
  // origin/main may not exist locally yet; fall back to showing recent history.
  commits = '';
}

if (!commits) {
  log(YELLOW, 'No commits ahead of origin/main — nothing to review.');
  log(RESET, 'Commit your work first, then re-run: node scripts/local-pr.js\n');
  process.exit(0);
}

const count = commits.split('\n').length;
log(BLUE, `📦 ${count} commit(s) ahead of origin/main:`);
console.log(
  commits
    .split('\n')
    .map(line => `  ${line}`)
    .join('\n')
);

// 2. Diff summary ------------------------------------------------------------
try {
  const stat = sh('git diff --stat origin/main..HEAD').trim();
  if (stat) {
    log(BLUE, '\n📄 Changes:');
    console.log(
      stat
        .split('\n')
        .map(line => `  ${line}`)
        .join('\n')
    );
  }
} catch (e) {
  // Non-fatal: the diff summary is informational only.
}

// 3. Working tree must be clean ----------------------------------------------
const dirty = sh('git status --short').trim();
if (dirty) {
  log(RED, '\n✗ Uncommitted changes — commit or stash before review:');
  console.log(dirty);
  clean = false;
} else {
  log(GREEN, '\n✓ Working tree clean');
}

// 4. Full verification, run in app/ where package.json lives -----------------
const steps = [
  ['Type check', 'npm run check'],
  ['Lint', 'npm run lint'],
  ['Tests', 'npm test'],
  ['Build', 'npm run build'],
];

for (const [label, cmd] of steps) {
  process.stdout.write(`\n▶ ${label} ... `);
  try {
    sh(cmd, { cwd: 'app', stdio: 'pipe' });
    log(GREEN, 'pass');
  } catch (e) {
    log(RED, 'FAIL');
    const output = `${e.stdout || ''}${e.stderr || ''}`.trim();
    if (output) {
      console.log(output.split('\n').slice(-25).join('\n'));
    }
    clean = false;
  }
}

// Verdict --------------------------------------------------------------------
log(BLUE, '\n────────────────────────────');
if (clean) {
  log(GREEN, '✅ LOCAL PR CLEAN — safe for the human to push:');
  log(RESET, '     git push origin main\n');
  process.exit(0);
}

log(RED, '❌ LOCAL PR NOT CLEAN — fix the issues above before pushing.');
log(RESET, '   Do not hand off to the human until this passes.\n');
process.exit(1);
