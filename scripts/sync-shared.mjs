#!/usr/bin/env node
// Copies the canonical root shared/ folder into every plugin's shared/ folder.
// An installed plugin can only read files inside its own folder, so each plugin
// carries a copy. Edit files in root shared/ only, then run: node scripts/sync-shared.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(root, "shared");
for (const p of fs.readdirSync(path.join(root, "plugins"), { withFileTypes: true }).filter((d) => d.isDirectory())) {
  const dest = path.join(root, "plugins", p.name, "shared");
  fs.mkdirSync(dest, { recursive: true });
  for (const f of fs.readdirSync(src)) fs.copyFileSync(path.join(src, f), path.join(dest, f));
  console.log(`synced shared/ → plugins/${p.name}/shared/`);
}
