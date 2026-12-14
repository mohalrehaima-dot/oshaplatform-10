import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const SKIP = new Set(["node_modules", ".git", "vendor"]);
const TEXT = /\.(m?js|json|toml|md|txt|html|css|sql|yml|yaml)$/;

function walk(d, out = []) {
  for (const n of readdirSync(d)) {
    if (SKIP.has(n)) continue;
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p, out); else if (TEXT.test(n)) out.push(p);
  }
  return out;
}

test("المشروع على Cloudflare فقط: لا مجلد ولا ملف ولا اعتماد على Netlify", () => {
  assert.equal(existsSync(join(root, "netlify")), false);
  assert.equal(existsSync(join(root, "netlify.toml")), false);
  const hits = walk(root)
    .filter((p) => !p.endsWith("no-netlify.test.mjs"))
    .filter((p) => /netlify/i.test(readFileSync(p, "utf8")))
    .map((p) => relative(root, p));
  assert.deepEqual(hits, []);
});

test("بنية Cloudflare: الدوال في functions/api فقط، والمنطق المشترك خارج functions في lib", () => {
  assert.deepEqual(readdirSync(join(root, "functions/api")).sort(), ["report.js", "scan.js"]);
  for (const f of ["lib/scan.mjs", "lib/report.mjs", "lib/prompt.mjs", "wrangler.toml"]) assert.ok(existsSync(join(root, f)), f);
  const w = readFileSync(join(root, "wrangler.toml"), "utf8");
  assert.match(w, /pages_build_output_dir\s*=\s*"public"/);
  assert.match(w, /nodejs_compat/);
  assert.match(w, /binding\s*=\s*"QUOTA"/);
});
