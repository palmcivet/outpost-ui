import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const output = join(packageRoot, ".registry");
const clientDirective = '"use client";\n\n';

const build = spawnSync(
  "pnpm",
  ["exec", "shadcn", "build", "--output", output],
  { cwd: packageRoot, stdio: "inherit" },
);

if (build.status !== 0) {
  process.exit(build.status ?? 1);
}

for (const name of readdirSync(output)) {
  if (!name.endsWith(".json")) continue;
  const filePath = join(output, name);
  const item = JSON.parse(readFileSync(filePath, "utf8"));
  if (!Array.isArray(item.files)) continue;

  let changed = false;
  for (const file of item.files) {
    if (file.type !== "registry:ui" || typeof file.content !== "string") {
      continue;
    }
    if (
      file.content.startsWith('"use client"') ||
      file.content.startsWith("'use client'")
    ) {
      continue;
    }
    file.content = `${clientDirective}${file.content}`;
    changed = true;
  }

  if (changed) {
    writeFileSync(filePath, `${JSON.stringify(item, null, 2)}\n`);
  }
}

function readItem(name) {
  return JSON.parse(readFileSync(join(output, `${name}.json`), "utf8"));
}

function sameList(actual, expected) {
  const left = actual ?? [];
  const right = expected ?? [];
  return (
    left.length === right.length && right.every((entry) => left.includes(entry))
  );
}

const registry = JSON.parse(
  readFileSync(join(packageRoot, "registry.json"), "utf8"),
);

for (const source of registry.items) {
  const built = readItem(source.name);
  if (!sameList(built.dependencies, source.dependencies)) {
    throw new Error(`${source.name} dependencies do not match registry.json`);
  }
  if (!sameList(built.registryDependencies, source.registryDependencies)) {
    throw new Error(
      `${source.name} registryDependencies do not match registry.json`,
    );
  }
  for (const key of Object.keys(source.css ?? {})) {
    if (!Object.hasOwn(built.css ?? {}, key)) {
      throw new Error(`${source.name} is missing css import ${key}`);
    }
  }

  const shells = (built.files ?? []).filter(
    (file) => file.type === "registry:ui",
  );
  for (const file of shells) {
    if (!file.content?.startsWith('"use client"')) {
      throw new Error(
        `${source.name} shell is missing the use client directive`,
      );
    }
    if (!file.content.includes(`data-slot="op-${source.name}"`)) {
      throw new Error(
        `${source.name} shell is missing data-slot="op-${source.name}"`,
      );
    }
    if (file.content.includes("@outpost-ui/react")) {
      throw new Error(`${source.name} shell must not import @outpost-ui/react`);
    }
  }
}
