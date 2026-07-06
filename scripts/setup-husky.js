#!/usr/bin/env node

/**
 * Husky Installation & Setup Guide
 * 
 * This repository uses Husky to enforce Git hooks that prevent commits
 * that violate our guardrails.
 * 
 * Run this file if Husky hooks are not working.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const RED = '\x1b[31m';
const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const BLUE = '\x1b[34m';
const RESET = '\x1b[0m';

function log(color, msg) {
  console.log(`${color}${msg}${RESET}`);
}

function step(num, msg) {
  log(BLUE, `\n[${num}] ${msg}`);
}

function check(msg) {
  log(GREEN, `  ✓ ${msg}`);
}

function warn(msg) {
  log(YELLOW, `  ⚠ ${msg}`);
}

function error(msg) {
  log(RED, `  ✗ ${msg}`);
}

log(BLUE, '\n🔧 Git Hooks Setup & Verification\n');

const repoRoot = process.cwd();
const huskyDir = path.join(repoRoot, '.husky');
const hooks = ['pre-commit', 'prepare-commit-msg', 'commit-msg', 'pre-push'];
let problems = 0;

// 1. Node.js runtime — every hook runs via `#!/usr/bin/env node`
step(1, 'Checking Node.js runtime');
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf-8' }).trim();
  check(`Node.js available (${nodeVersion})`);
} catch (e) {
  error('Node.js not found on PATH — hooks cannot run');
  problems++;
}

// 2. .husky directory
step(2, 'Checking .husky directory');
if (fs.existsSync(huskyDir)) {
  check('.husky directory exists');
} else {
  error('.husky directory not found — hooks are missing from this checkout');
  problems++;
}

// 3. Hook scripts present
step(3, 'Checking Git hook scripts');
const missingHooks = [];
for (const hook of hooks) {
  const hookPath = path.join(huskyDir, hook);
  if (fs.existsSync(hookPath)) {
    check(`${hook} present`);
  } else {
    error(`${hook} missing`);
    missingHooks.push(hook);
    problems++;
  }
}

// 4. Executable bits — repair automatically when possible
step(4, 'Checking hook permissions');
for (const hook of hooks) {
  const hookPath = path.join(huskyDir, hook);
  if (!fs.existsSync(hookPath)) continue;
  const isExecutable = (fs.statSync(hookPath).mode & 0o111) !== 0;
  if (isExecutable) {
    check(`${hook} is executable`);
  } else {
    warn(`${hook} not executable — fixing with chmod +x`);
    try {
      fs.chmodSync(hookPath, 0o755);
      check(`${hook} is now executable`);
    } catch (e) {
      error(`Could not chmod ${hook}: ${e.message}`);
      problems++;
    }
  }
}

// 5. Activation via core.hooksPath — set it if missing (self-healing).
//    This repo activates hooks without an npm husky dependency, which works
//    even though the npm project lives in app/ with no root package.json.
//    core.hooksPath is a local Git setting, so a fresh clone must re-run this.
step(5, 'Checking Git hook activation (core.hooksPath)');
let hooksPath = '';
try {
  hooksPath = execSync('git config core.hooksPath', { encoding: 'utf-8', stdio: 'pipe' }).trim();
} catch (e) {
  hooksPath = '';
}
if (hooksPath === '.husky') {
  check('core.hooksPath is set to .husky — hooks are active');
} else {
  warn(`core.hooksPath is "${hooksPath || '(unset)'}" — activating now`);
  try {
    execSync('git config core.hooksPath .husky', { stdio: 'pipe' });
    check('core.hooksPath set to .husky — hooks are now active');
  } catch (e) {
    error(`Could not set core.hooksPath: ${e.message}`);
    problems++;
  }
}

// Final status
log(BLUE, '\n📋 Setup Status');
if (problems === 0) {
  log(GREEN, '\n✅ Git hooks are properly configured and active.');
  log(RESET, 'Every commit is now checked automatically.\n');
  process.exit(0);
}

log(RED, `\n❌ ${problems} problem(s) found.`);
log(RESET, '\nThese hooks activate without installing any npm package.');
log(RESET, 'From the repository root, run:\n');
console.log('  git config core.hooksPath .husky');
console.log('  chmod +x .husky/*');
console.log('');
process.exit(1);
