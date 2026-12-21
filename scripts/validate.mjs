#!/usr/bin/env node
// Repo checks for nonprofit-growth-skills. No dependencies. Run: node scripts/validate.mjs
// Env: DENYLIST (optional) — newline-separated private terms (client names, internal hosts).
// Keep private terms in a GitHub Actions secret, never in this public repo.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// PUBLIC=false (private repos) skips the CTA, email, EIN and denylist checks.
const PUBLIC = process.env.PUBLIC !== "false";
const errors = [];
const warnings = [];
const rel = (p) => path.relative(root, p).replaceAll("\\", "/");

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "node_modules"].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    e.isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
}
const files = walk(root);
const textExt = /\.(md|json|ya?ml|txt|mjs|js|html)$/i;

// 1. JSON manifests parse
for (const f of files.filter((f) => f.endsWith(".json"))) {
  try { JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { errors.push(`${rel(f)}: invalid JSON (${e.message})`); }
}

// 2. SKILL.md lint
for (const f of files.filter((f) => path.basename(f) === "SKILL.md")) {
  const src = fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
  const m = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) { errors.push(`${rel(f)}: missing YAML frontmatter`); continue; }
  const fm = Object.fromEntries(m[1].split("\n").map((l) => l.match(/^(\w[\w-]*):\s*(.*)$/)).filter(Boolean).map((x) => [x[1], x[2]]));
  const folder = path.basename(path.dirname(f));
  if (!fm.name) errors.push(`${rel(f)}: frontmatter has no name`);
  else if (fm.name !== folder) errors.push(`${rel(f)}: name "${fm.name}" does not match folder "${folder}"`);
  if (!fm.description) errors.push(`${rel(f)}: frontmatter has no description`);
  else if (fm.description.length > 1024) errors.push(`${rel(f)}: description is ${fm.description.length} chars (max 1024)`);
  const lines = src.split("\n").length;
  if (lines > 300) warnings.push(`${rel(f)}: ${lines} lines (aim for 300 or fewer; move detail to reference/)`);
  // every public skill must close with its CTA key
  const pluginDir = rel(f).split("/").slice(0, 2).join("/");
  if (PUBLIC && fs.existsSync(path.join(root, pluginDir, "shared/cta.md")) && !src.includes(`\`${fm.name}\` line from`)) errors.push(`${rel(f)}: Close section does not name its CTA line`);
  // relative links must resolve
  for (const [, link] of src.matchAll(/`(\.\.?\/[^`\s]+)`/g)) {
    if (!fs.existsSync(path.resolve(path.dirname(f), link))) errors.push(`${rel(f)}: referenced file not found: ${link}`);
  }
}

// 3. Every skill has a CTA line
const ctaFile = path.join(root, "plugins/nonprofit-growth/shared/cta.md");
if (PUBLIC && fs.existsSync(ctaFile)) {
  const cta = fs.readFileSync(ctaFile, "utf8");
  for (const f of files.filter((f) => path.basename(f) === "SKILL.md")) {
    const name = path.basename(path.dirname(f));
    if (!new RegExp(`^${name}:`, "m").test(cta)) errors.push(`cta.md: no line for skill "${name}"`);
  }
}

// 3b. Every plugin's shared/ matches the canonical root shared/
const sharedRoot = path.join(root, "shared");
if (fs.existsSync(sharedRoot) && fs.existsSync(path.join(root, "plugins"))) {
  for (const p of fs.readdirSync(path.join(root, "plugins"), { withFileTypes: true }).filter((d) => d.isDirectory())) {
    for (const f of fs.readdirSync(sharedRoot)) {
      const copy = path.join(root, "plugins", p.name, "shared", f);
      const norm = (x) => fs.readFileSync(x, "utf8").replace(/\r\n/g, "\n");
      if (!fs.existsSync(copy)) errors.push(`plugins/${p.name}/shared/${f}: missing (run node scripts/sync-shared.mjs)`);
      else if (norm(copy) !== norm(path.join(sharedRoot, f))) errors.push(`plugins/${p.name}/shared/${f}: differs from shared/${f} (edit root shared/, then run node scripts/sync-shared.mjs)`);
    }
  }
}

// 4. Secrets, emails, private terms (public repo)
const secretPatterns = [
  [/sk-ant-[A-Za-z0-9_-]{10,}/, "Anthropic API key"],
  [/\bgh[pousr]_[A-Za-z0-9]{20,}/, "GitHub token"],
  [/\bAKIA[0-9A-Z]{16}\b/, "AWS access key"],
  [/\bAIza[0-9A-Za-z_-]{35}\b/, "Google API key"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "private key"],
  [/\bxox[baprs]-[A-Za-z0-9-]{10,}/, "Slack token"],
];
const allowedEmails = new Set((process.env.ALLOWED_EMAILS || "").split(/[\s,]+/).filter(Boolean).map((s) => s.toLowerCase()));
const exampleEin = "00-1234567";
const denyFile = path.join(root, ".github/denylist.txt");
const deny = [
  ...(fs.existsSync(denyFile) ? fs.readFileSync(denyFile, "utf8").split("\n") : []),
  ...(process.env.DENYLIST || "").split("\n"),
].map((s) => s.trim()).filter((s) => s && !s.startsWith("#"));
const selfFiles = new Set([rel(denyFile), "scripts/validate.mjs"]);

for (const f of files.filter((f) => PUBLIC && textExt.test(f) && !selfFiles.has(rel(f)))) {
  const src = fs.readFileSync(f, "utf8");
  const low = src.toLowerCase();
  for (const [email] of src.matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g)) {
    if (!allowedEmails.has(email.toLowerCase()) && !/@example\.(org|com)$/i.test(email) && !/@anthropic\.com$/i.test(email))
      errors.push(`${rel(f)}: email address not on the allowlist: ${email}`);
  }
  for (const [ein] of src.matchAll(/\b\d{2}-\d{7}\b/g)) {
    if (ein !== exampleEin && ein !== "12-3456789") errors.push(`${rel(f)}: EIN-like number ${ein} (only the fictional example is allowed)`);
  }
  for (const term of deny) if (low.includes(term.toLowerCase())) errors.push(`${rel(f)}: contains a denylisted term (${process.env.DENYLIST?.includes(term) ? "private term" : term})`);
}

for (const f of files.filter((f) => textExt.test(f) && !selfFiles.has(rel(f)))) {
  const src = fs.readFileSync(f, "utf8");
  for (const [re, label] of secretPatterns) if (re.test(src)) errors.push(`${rel(f)}: looks like a ${label}`);
}

// 5. Unsafe instructions in skill text
const unsafe = [
  [/\b(run|execute)\b[^.\n]{0,40}\b(shell|bash|powershell|terminal|command line)\b/i, "tells Claude to run shell commands"],
  [/\b(curl|wget|Invoke-WebRequest|iwr)\b\s+\S+/i, "download command"],
  [/\|\s*(sh|bash|zsh|iex)\b/i, "pipe-to-shell"],
  [/\b(npm|pip|pipx|brew|choco|winget)\s+install\b/i, "package install"],
  [/\brm\s+-rf\b|\bRemove-Item\b/i, "file deletion command"],
  [/\b(send|post|upload|submit)\b[^.\n]{0,60}\bto\b[^.\n]{0,20}https?:\/\//i, "sends data to an external URL"],
];
for (const f of files.filter((f) => rel(f).startsWith("plugins/") && f.endsWith(".md"))) {
  const lines = fs.readFileSync(f, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    const negated = /\b(don't|do not|never|no skill|must not)\b/i;
    for (const [re, label] of unsafe) {
      const m = line.match(re);
      if (m && !negated.test(line.slice(0, m.index + m[0].length))) errors.push(`${rel(f)}:${i + 1}: ${label}`);
    }
  });
}

for (const w of warnings) console.log(`warning: ${w}`);
for (const e of errors) console.log(`error:   ${e}`);
console.log(`\n${files.length} files checked — ${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
