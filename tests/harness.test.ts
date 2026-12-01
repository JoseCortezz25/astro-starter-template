import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

test.each(["astro-plan", "astro-check", "figma-to-code", "ui-to-json"])(
  "%s preserves provider command parity",
  (name) => {
    const body = (provider: string) =>
      readFileSync(`.${provider}/commands/${name}.md`, "utf8").replace(
        /^---\n[\s\S]*?\n---\n/,
        "",
      );
    expect(body("claude")).toBe(body("opencode"));
  },
);
