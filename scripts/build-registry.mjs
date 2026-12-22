import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const catalogSource = await readFile(path.join(root, "lib/catalog.ts"), "utf8");

function extractItems() {
  const ids = [...catalogSource.matchAll(/"kind": "component",\n    "category": "[^"]+",\n    "whenToUse"/g)];
  const components = [...catalogSource.matchAll(/"id": "([^"]+)",\n    "title": "[^"]+",\n    "description": "[^"]+",\n    "kind": "component"/g)].map((match) => match[1]);
  const blocks = [...catalogSource.matchAll(/"id": "([^"]+)",\n    "title": "[^"]+",\n    "description": "[^"]+",\n    "kind": "block"/g)].map((match) => match[1]);
  const screens = [...catalogSource.matchAll(/"id": "([^"]+)",\n    "title": "[^"]+",\n    "description": "[^"]+",\n    "kind": "screen"/g)].map((match) => match[1]);
  void ids;
  return { ids: components, blocks, screens };
}

function targetFor(file) {
  if (file === "registry/foundation.css") return "@components/lumen/foundation.css";
  if (file === "registry/motion-tokens.ts") return "@components/lumen/motion-tokens.ts";
  if (file.startsWith("registry/lib/")) return `@components/lumen/lib/${path.basename(file)}`;
  if (file.startsWith("registry/components/")) return `@components/lumen/${file.slice("registry/".length)}`;
  if (file.startsWith("registry/blocks/")) return `@components/lumen/${file.slice("registry/".length)}`;
  if (file.startsWith("registry/screens/")) return `@components/lumen/${file.slice("registry/".length)}`;
  return `@components/lumen/${path.basename(file)}`;
}

async function fileEntry(file) {
  const content = await readFile(path.join(root, file), "utf8");
  return {
    path: file,
    type: file.endsWith(".css") && file.includes("foundation") ? "registry:file" : "registry:component",
    target: targetFor(file),
    content,
  };
}

const { ids, blocks, screens } = extractItems();
const outDir = path.join(root, "public/r");
await mkdir(outDir, { recursive: true });

const foundationFiles = [
  "registry/foundation.css",
  "registry/motion-tokens.ts",
  "registry/lib/cx.ts",
  "registry/lib/use-reduced-motion.ts",
];

const foundation = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "lumen-foundation",
  type: "registry:style",
  title: "Lumen-basis",
  description: "Tokens voor kleur, letter, ruimte en beweging.",
  files: await Promise.all(foundationFiles.map(fileEntry)),
};
await writeFile(path.join(outDir, "lumen-foundation.json"), JSON.stringify(foundation, null, 2));

const index = [{ name: "lumen-foundation", type: "registry:style" }];

async function writeItem(id, kind) {
  const folder = kind === "block" ? `registry/blocks/${id}` : kind === "screen" ? `registry/screens/${id}` : `registry/components/${id}`;
  const { readdir } = await import("node:fs/promises");
  const names = await readdir(path.join(root, folder));
  const files = names.map((name) => `${folder}/${name}`);
  if (kind === "component") files.push("registry/lib/cx.ts");
  const unique = [...new Set(files)];
  const item = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: id,
    type: kind === "component" ? "registry:ui" : "registry:block",
    title: id,
    description: `${kind} ${id}`,
    registryDependencies: ["/r/lumen-foundation.json"],
    files: await Promise.all(unique.map(fileEntry)),
  };
  await writeFile(path.join(outDir, `${id}.json`), JSON.stringify(item, null, 2));
  index.push({ name: id, type: item.type });
}

for (const id of ids) await writeItem(id, "component");
for (const id of blocks) await writeItem(id, "block");
for (const id of screens) await writeItem(id, "screen");

await writeFile(
  path.join(outDir, "registry.json"),
  JSON.stringify({ $schema: "https://ui.shadcn.com/schema/registry.json", name: "lumen", items: index }, null, 2),
);

const llms = [
  "# Lumen",
  "",
  "> React-componenten, blokken en schermen die je in het product kopieert en houdt.",
  "",
  "## Documentatie",
  "- [Introductie](/docs/introduction)",
  "- [Installatie](/docs/installation)",
  "- [Thema](/docs/theming)",
  "",
  "## Componenten",
  ...ids.map((id) => `- [${id}](/components/${id}) · [markdown](/components/${id}/markdown)`),
  "",
  "## Blokken",
  ...blocks.map((id) => `- [${id}](/blocks/${id}) · [markdown](/blocks/${id}/markdown)`),
  "",
  "## Schermen",
  ...screens.map((id) => `- [${id}](/screens/${id}) · [markdown](/screens/${id}/markdown)`),
  "",
].join("\n");

await writeFile(path.join(root, "public/llms.txt"), llms);
console.log(`Wrote ${index.length} registry items`);
