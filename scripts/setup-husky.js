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

log(BLUE, '\n🔧 Husky Setup Guide\n');

// Check if Husky is installed
step(1, 'Checking Husky installation');
const huskyPath = path.join(process.cwd(), 'node_modules', '.bin', 'husky');
if (fs.existsSync(huskyPath)) {
  check('Husky is installed');
} else {
  warn('Husky not found. Install with: npm install husky --save-dev');
  process.exit(1);
}

// Check if .husky directory exists
step(2, 'Checking .husky directory');
const huskyDir = path.join(process.cwd(), '.husky');
if (fs.existsSync(huskyDir)) {
  check('.husky directory exists');
} else {
  error('.husky directory not found');
  warn('Run: npx husky install');
  process.exit(1);
}

// Check for hooks
step(3, 'Checking Git hooks');
const hooks = ['pre-commit', 'prepare-commit-msg', 'commit-msg', 'pre-push'];
const missingHooks = [];

for (const hook of hooks) {
  const hookPath = path.join(huskyDir, hook);
  if (fs.existsSync(hookPath)) {
    check(`${hook} hook found`);
  } else {
    error(`${hook} hook not found`);
    missingHooks.push(hook);
  }
}

if (missingHooks.length > 0) {
  warn(`Missing hooks: ${missingHooks.join(', ')}`);
  warn('Run: npx husky install');
}

// Check if hooks are executable
step(4, 'Checking hook permissions');
for (const hook of hooks) {
  const hookPath = path.join(huskyDir, hook);
  if (fs.existsSync(hookPath)) {
    const stats = fs.statSync(hookPath);
    const isExecutable = (stats.mode & 0o111) !== 0;
    if (isExecutable) {
      check(`${hook} is executable`);
    } else {
      error(`${hook} is NOT executable`);
      warn(`Run: chmod +x ${hookPath}`);
    }
  }
}

// Check if .git/hooks are symlinked
step(5, 'Checking Git hook integration');
try {
  execSync('git hooks list > /dev/null 2>&1', { stdio: 'pipe' });
  check('Git hooks are configured');
} catch (e) {
  warn('Git hooks may not be active');
  warn('Run: npx husky install');
}

// Final status
log(BLUE, '\n📋 Setup Status');
log(RESET, `  Husky: ${huskyPath ? GREEN + '✓' + RESET : RED + '✗' + RESET}`);
log(RESET, `  .husky dir: ${fs.existsSync(huskyDir) ? GREEN + '✓' + RESET : RED + '✗' + RESET}`);
log(RESET, `  Hooks: ${missingHooks.length === 0 ? GREEN + '✓' + RESET : RED + '✗' + RESET}`);

if (missingHooks.length > 0 || !fs.existsSync(huskyDir)) {
  log(RED, '\n❌ Husky is not properly configured');
  log(RESET, '\nTo fix, run:\n');
  console.log('  npm install husky --save-dev');
  console.log('  npx husky install');
  console.log('');
  process.exit(1);
}

log(GREEN, '\n✅ Husky is properly configured!');
log(RESET, '\nYour commits will now be checked automatically.\n');
process.exit(0);
