#!/usr/bin/env node
/**
 * Claude Code PostToolUse hook: warns (does not block) when a newly
 * created src/**\/*.{ts,tsx} file doesn't follow this project's
 * kebab-case naming convention (naming-conventions.md).
 *
 * Runs after the write already happened, so it can only flag the
 * mistake -- it cannot undo it. That's intentional: renaming here would
 * silently diverge from what the model just did and confuse it.
 */

import { relative, resolve, sep } from "node:path";

const KEBAB_SEGMENT = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const TS_FILE = /\.(ts|tsx)$/;
const EXEMPT_PREFIXES = ["src" + sep + "components" + sep + "ui" + sep];

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf8");
}

function isKebabCase(relPath) {
  const segments = relPath.split(sep);
  const last = segments.pop();
  const baseName = last.split(".")[0];

  if (!KEBAB_SEGMENT.test(baseName)) return false;
  return segments.every((dir) => KEBAB_SEGMENT.test(dir));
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
  if (!relPath.startsWith("src" + sep) || !TS_FILE.test(relPath)) process.exit(0);
  if (EXEMPT_PREFIXES.some((prefix) => relPath.startsWith(prefix))) process.exit(0);

  if (!isKebabCase(relPath)) {
    process.stdout.write(
      JSON.stringify({
        systemMessage: `Naming convention warning: ${relPath} doesn't follow kebab-case (naming-conventions.md). Directories, filenames, and hook files (use-*.ts) must be kebab-case without exception.`,
        hookSpecificOutput: {
          hookEventName: "PostToolUse",
          additionalContext: `${relPath} violates the project's mandatory kebab-case naming convention. Rename it to kebab-case before continuing.`
        }
      })
    );
  }
} catch {
  // Malformed stdin, JSON parse errors, etc. -- stay silent.
}
