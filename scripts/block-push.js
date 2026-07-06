#!/usr/bin/env node

/**
 * PreToolUse guard for the Contributor agent.
 *
 * Denies any shell command that invokes `git push`. The agent never pushes:
 * it runs `node scripts/local-pr.js`, and once that reports CLEAN the *human*
 * runs `git push origin main`. This makes "never push" an enforced policy
 * rather than a trusted instruction.
 *
 * Contract (VS Code / Claude-style agent hooks):
 *   - Reads the tool-call payload as JSON on stdin.
 *   - To deny, prints `hookSpecificOutput.permissionDecision: "deny"` on stdout.
 *   - Fails OPEN (exit 0, no decision) on any parse/shape surprise so normal
 *     tool use is never broken; the pre-push hook + human remain the real gate.
 */

let raw = "";
process.stdin.setEncoding("utf-8");
process.stdin.on("data", chunk => (raw += chunk));
process.stdin.on("end", () => {
  let command = "";

  try {
    const payload = JSON.parse(raw || "{}");
    // Only terminal/shell tools carry a command string; edit/read tools do not.
    // Keying off these fields (never the whole payload) avoids false positives
    // from editing files or docs that merely mention "git push".
    const input =
      payload.tool_input ||
      payload.toolInput ||
      payload.input ||
      payload.parameters ||
      payload.arguments ||
      {};
    const candidate =
      input.command || input.commandLine || input.cmd || input.script || "";
    command = typeof candidate === "string" ? candidate : "";
  } catch {
    process.exit(0); // Unparseable payload — do not block.
  }

  // Match `git push` only when it is the invoked command head: at the start of
  // the command or right after a shell separator (`;`, `&`, `|`, `(`, `&&`),
  // optionally via `sudo`, allowing flags like `--no-pager`, and requiring
  // `push` to be a whole word. Anchoring on the command head (not any
  // whitespace) means a commit message or `echo` that merely contains the
  // phrase "git push" is allowed — only real push invocations are denied.
  const pushPattern =
    /(^|[;&|(])\s*(sudo\s+)?git(\s+-{1,2}[^\s]+)*\s+push(\s|$|;|&|\|)/;

  if (pushPattern.test(command)) {
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "deny",
          permissionDecisionReason:
            "Blocked by Contributor agent policy: the agent never pushes. " +
            "Run `node scripts/local-pr.js`; when it reports CLEAN, the human " +
            "runs `git push origin main` (the pre-push hook re-verifies).",
        },
      })
    );
    process.exit(0);
  }

  process.exit(0);
});
