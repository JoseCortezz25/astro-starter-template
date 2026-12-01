#!/usr/bin/env node
/**
 * Claude Code PreToolUse hook: deny creating/editing barrel files
 * (index.ts / index.tsx that re-export), per migration-rules.md's
 * "NO Barrel Files" rule. Single documented exception: src/utils/index.ts.
 */

import { basename, relative, resolve, sep } from "node:path";

const BARREL_BASENAMES = new Set(["index.ts", "index.tsx"]);
const EXCEPTION_PATH = "src" + sep + "utils" + sep + "index.ts";

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf8");
}

function deny(reason) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "deny",
        permissionDecisionReason: reason,
      },
    }),
  );
}

try {
  const raw = await readStdin();
  const { tool_input: toolInput = {} } = JSON.parse(raw || "{}");
  const file = toolInput.file_path;
  if (!file) process.exit(0);

  const projectRoot = process.cwd();
  const abs = resolve(file);
  if (!abs.startsWith(projectRoot + sep)) process.exit(0);

  const relPath = relative(projectRoot, abs);
  if (BARREL_BASENAMES.has(basename(relPath)) && relPath !== EXCEPTION_PATH) {
    deny(
      `${relPath} is a barrel file (index.ts/index.tsx). This project forbids barrel files per migration-rules.md — the only exception is src/utils/index.ts. Use direct imports instead, or ask the user if this file is genuinely needed.`,
    );
  }
} catch {
  process.stderr.write(
    "BLOCKED: Invalid hook input. Repair the hook payload before retrying.\n",
  );
  process.exit(2);
}
