// Brand wordmarks, logos/brands/<id>-wordmark.svg: the full logo with the name in it, copied from
// extra/logos/<group>/<id>.svg. A logo ships when it is wide enough (minRatio) and extra/wordmarks.json
// does not leave it out.
//   node scripts/brand-wordmarks.mjs           writes the files, and removes the ones that no longer belong
//   node scripts/brand-wordmarks.mjs --check   fails when a file is missing, extra or differs from its source
// The two files are the same bytes: after `pnpm --dir scripts/svg optimize` has rewritten a wordmark, run
// this with --back to take the smaller file back into extra/.
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SUFFIX = "-wordmark.svg";

/** Every wordmark that should ship: id → its source in extra/logos/. */
export function wordmarkSources(base = root) {
  const { minRatio, skip } = JSON.parse(readFileSync(join(base, "extra/wordmarks.json"), "utf8"));
  const left = new Set(Object.values(skip).flat());
  const brands = new Set(JSON.parse(readFileSync(join(base, "data/brands.json"), "utf8")).map((b) => b.id));
  const out = new Map();
  for (const group of readdirSync(join(base, "extra/logos"))) {
    for (const name of readdirSync(join(base, "extra/logos", group))) {
      const id = name.replace(/\.svg$/, "");
      if (id === name || !brands.has(id) || left.has(id)) continue;
      const file = join(base, "extra/logos", group, name);
      const box = readFileSync(file, "utf8").match(/viewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/);
      if (box && box[1] / box[2] >= minRatio) out.set(id, file);
    }
  }
  return out;
}

/** What is wrong with the shipped files, one line each. */
export function checkWordmarks(base = root) {
  const dir = join(base, "logos/brands"), want = wordmarkSources(base), errors = [];
  for (const [id, file] of want) {
    const to = join(dir, id + SUFFIX);
    if (!existsSync(to)) errors.push(`logos/brands/${id}${SUFFIX} is missing`);
    else if (!readFileSync(to).equals(readFileSync(file))) errors.push(`logos/brands/${id}${SUFFIX} differs from ${relative(base, file)}`);
  }
  for (const name of readdirSync(dir)) if (name.endsWith(SUFFIX) && !want.has(name.slice(0, -SUFFIX.length))) errors.push(`logos/brands/${name} has no source in extra/logos/`);
  return errors;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dir = join(root, "logos/brands"), want = wordmarkSources();
  if (process.argv.includes("--check")) {
    const errors = checkWordmarks();
    if (errors.length) { console.error(`${errors.join("\n")}\nRun node scripts/brand-wordmarks.mjs`); process.exit(1); }
  } else if (process.argv.includes("--back")) {
    for (const [id, file] of want) if (existsSync(join(dir, id + SUFFIX))) writeFileSync(file, readFileSync(join(dir, id + SUFFIX)));
  } else {
    for (const [id, file] of want) writeFileSync(join(dir, id + SUFFIX), readFileSync(file));
    for (const name of readdirSync(dir)) if (name.endsWith(SUFFIX) && !want.has(name.slice(0, -SUFFIX.length))) rmSync(join(dir, name));
  }
  console.log(`ok · ${want.size} brand wordmarks`);
}
