import { existsSync, readdirSync, readFileSync } from "node:fs";
import { expect, test } from "vitest";

const readme = readFileSync("README.md", "utf8");
const pkg = JSON.parse(readFileSync("package.json", "utf8")) as {
  scripts: Record<string, string>;
  engines: { node: string };
};

const EXPECTED_HEADINGS = [
  "📋 Table of Contents",
  "🎯 Overview",
  "🚀 Quick Start",
  "✨ Features",
  "🏗️ Architecture",
  "🛠️ Tech Stack",
  "📁 Project Structure",
  "🔨 Available Scripts",
  "📏 Code Standards",
  "🔄 Development Workflow",
  "🤖 AI-Assisted Development",
  "📚 Documentation",
  "🤝 Contributing",
  "👨‍💻 Author",
];

function count(dir: string, suffix: string | null): number {
  return readdirSync(dir, { withFileTypes: true }).filter((entry) =>
    suffix
      ? entry.isFile() && entry.name.endsWith(suffix)
      : entry.isDirectory(),
  ).length;
}

function section(title: string): string {
  const start = readme.indexOf(`## ${title}`);
  const next = readme.indexOf("\n## ", start + 1);
  return readme.slice(start, next === -1 ? undefined : next);
}

test("README top-level headings follow the shared starter order", () => {
  const headings = [...readme.matchAll(/^## (.+)$/gm)].map((match) => match[1]);
  expect(headings).toEqual(EXPECTED_HEADINGS);
});

test("README does not describe another stack", () => {
  for (const word of [
    "Next.js",
    "Jest",
    "Zustand",
    "React Query",
    "Astro Starter Kit",
  ]) {
    expect(readme, word).not.toContain(word);
  }
});

test("Available Scripts documents every package script and nothing else", () => {
  const body = section("🔨 Available Scripts");
  const documented = [...body.matchAll(/^pnpm (?:run )?([\w:-]+)/gm)].map(
    (m) => m[1],
  );
  expect(new Set(documented)).toEqual(new Set(Object.keys(pkg.scripts)));
});

test("AI-Assisted Development counts match the repository", () => {
  const body = section("🤖 AI-Assisted Development");
  const expected: Record<string, number> = {
    agents: count(".claude/agents", ".md"),
    skills: count(".agents/skills", null),
    rules: count(".claude/rules", ".md"),
    knowledge: count(".claude/knowledge", ".md"),
    commands: count(".claude/commands", ".md"),
    hooks: count(".claude/hooks", ".mjs"),
  };
  for (const [name, total] of Object.entries(expected)) {
    expect(body, name).toContain(`<!-- count:${name}=${total} -->`);
  }
});

test("README states the Node requirement declared in package.json", () => {
  expect(readme).toContain(`\`${pkg.engines.node}\``);
});

test("README badge versions come from the installed tree", () => {
  const installed = (name: string): string => {
    const path = `node_modules/${name}/package.json`;
    expect(existsSync(path), path).toBe(true);
    return (JSON.parse(readFileSync(path, "utf8")) as { version: string })
      .version;
  };
  for (const [label, name] of [
    ["Astro", "astro"],
    ["React", "react"],
    ["TypeScript", "typescript"],
  ] as const) {
    expect(readme).toContain(`badge/${label}-${installed(name)}-`);
  }
});
