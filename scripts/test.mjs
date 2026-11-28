// Checks the built package: ESM and CommonJS agree, every logo file exists, inline
// modules decode, and brand matching follows the app's rules.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const pkgDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const esm = await import(join(pkgDir, "dist/index.js"));
const cjs = createRequire(import.meta.url)(join(pkgDir, "dist/index.cjs"));
const inline = await import(join(pkgDir, "dist/inline/index.js"));

assert.ok(esm.brands.length >= 99, "brands");
assert.ok(esm.banks.length >= 39, "banks");
assert.ok(esm.brands.every((b) => b.logo), "every brand has a tile");
assert.deepEqual(cjs.brands, esm.brands);
assert.deepEqual(cjs.banks, esm.banks);

const files = [
  ...esm.brands.map((b) => b.logo),
  ...esm.banks.flatMap((b) => Object.values(b.logos)),
].filter(Boolean);
for (const f of files) assert.ok(existsSync(join(pkgDir, "logos", f.file)), `missing ${f.file}`);
assert.equal(files.length, Object.keys(inline).length, "one inline export per logo file");

assert.ok(inline.brandGs25.startsWith("data:image/png;base64,"));
assert.ok(inline.bankVcb.startsWith("data:image/png;base64,"));
assert.ok(inline.bankAcb.startsWith("data:image/svg+xml;base64,"));
assert.ok(inline.bankHsbcMono);
assert.ok(inline.brand7Eleven);

for (const mod of [esm, cjs]) {
  assert.equal(mod.matchBrand("MINISTOP Q.3")?.id, "ministop");
  assert.equal(mod.matchBrand("POS GS25 HCM")?.id, "gs25");
  assert.equal(mod.matchBrand("Bách hoá xanh Q7")?.id, "bach-hoa-xanh");
  assert.equal(mod.matchBrand("random shop"), undefined);
  assert.equal(mod.logoUrl(mod.getBrand("gs25")), "/logos/brands/gs25.png");
  assert.equal(mod.logoUrl(mod.getBank("hsbc"), "https://cdn.example/x/", "mono"), "https://cdn.example/x/banks/hsbc-mono.svg");
  assert.equal(mod.logoUrl(mod.getBank("ncb")), undefined);
}

const meta = JSON.parse(readFileSync(join(pkgDir, "dist/meta.json"), "utf8"));
assert.equal(meta.brands.length, esm.brands.length);
console.log(`ok · ${files.length} logo files, ${Object.keys(inline).length} inline exports`);

// CLI: `add` writes components, refuses unknown ids and logos without a file.
{
  const { execFileSync, spawnSync } = await import("node:child_process");
  const { mkdtempSync, readFileSync: read, rmSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const dir = mkdtempSync(join(tmpdir(), "vnlogos-cli-"));
  const bin = join(pkgDir, "bin/vnlogos.js");
  execFileSync("node", [bin, "add", "hsbc", "7-eleven"], { cwd: dir, stdio: "pipe" });
  const hsbc = read(join(dir, "components/logos/hsbc.jsx"), "utf8");
  assert.ok(hsbc.includes("export function HsbcLogo") && hsbc.includes('variant === "mono"'));
  assert.ok(read(join(dir, "components/logos/7-eleven.jsx"), "utf8").includes("export function Logo7Eleven"));
  assert.equal(spawnSync("node", [bin, "add", "ncb"], { cwd: dir }).status, 1, "ncb has no file");
  assert.equal(spawnSync("node", [bin, "add", "nope"], { cwd: dir }).status, 1, "unknown id");
  rmSync(dir, { recursive: true, force: true });
  console.log("ok · CLI add");
}
