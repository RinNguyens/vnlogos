// Muôn loài for the home page: thins each stippled plate (tens of thousands of dots) down to a few
// thousand, picked at random so the tone stays the same, and writes them all into one small SVG that
// the dot scene on the home page reads (web/src/components/home/muon-loai.ts).
//   node scripts/art-muon-loai.mjs [plates-dir]
// plates-dir holds <id>-mau.svg from the nghe-nhan drawing skill (default: its assets/cham/loai/).
// Writes art/muon-loai/dan-<hash>.svg (git-ignored; pushed to R2 with scripts/art-push.mjs --only art).
// The name changes with the content because the Worker's edge cache keeps each /art/ path for a day:
// put the new name in DOTS in web/src/components/site/footer.tsx.
// Each plate becomes <g data-id="<id>" data-w data-h> with one path per ink, dot size and part, each dot a
// zero-length round-capped stroke at its place on the plate (plate pixels).
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dir = process.argv[2] || join(homedir(), ".claude/skills/nghe-nhan/assets/cham/loai");
// id, source file (in dir), how many dots to keep
const PLATES = [
  ["ho", "ho-mau.svg", 3200], ["voi", "voi-mau.svg", 4200], ["trau", "trau-mau.svg", 3400], ["co-trang", "co-trang-mau.svg", 1300],
  ["ran", "ran-mau.svg", 2600], ["ca-chep", "ca-chep-mau.svg", 1500], ["ca-voi", "ca-voi-mau.svg", 4200], ["ca-heo", "ca-heo-mau.svg", 2400],
  ["ca-map", "ca-map-mau.svg", 2500], ["ca-duoi", "ca-duoi-mau.svg", 2600], ["vich", "vich-mau.svg", 2000], ["ca-ngu", "../ca-ngu-mau.svg", 1900],
  ["muc-ong", "muc-ong-mau.svg", 1400], ["bach-tuoc", "bach-tuoc-v1-mau.svg", 2600], ["sua", "sua-mau.svg", 1500], ["ca-ngua", "ca-ngua-mau.svg", 1000],
  ["cua", "cua-mau.svg", 1700], ["tom-su", "tom-su-mau.svg", 1300], ["chim", "chim-mau.svg", 2000], ["khi", "khi-mau.svg", 1900], ["seu", "seu-mau.svg", 2400], ["en", "en-mau.svg", 1800],
];

// Seeded, so the same plates give the same file.
let seed = 20261202;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

let out = "", total = 0;
for (const [id, src, keep] of PLATES) {
  const svg = readFileSync(join(dir, src), "utf8");
  const [, w, h] = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  // A plate may come in named parts (<g id="<id>-mau-canh-gan"> …), so the scene can move each one;
  // every dot keeps the name of the part it is in.
  const dots = [];
  let part = "";
  for (const [tag, gid] of svg.matchAll(/<g id="([^"]+)"|<path\b[^>]*>/g)) {
    if (gid) { part = gid.replace(/^.*?-(?:mau|muc)-?/, ""); continue; }
    const d = / d="([^"]+)"/.exec(tag)?.[1], ink = / stroke="([^"]+)"/.exec(tag)?.[1], size = / stroke-width="([^"]+)"/.exec(tag)?.[1];
    if (!d || !ink || !size) continue;
    for (const m of d.matchAll(/M(-?[\d.]+)[ ,](-?[\d.]+)/g)) dots.push([ink, size, m[1], m[2], part]);
  }
  const p = Math.min(1, keep / dots.length), by = new Map();
  for (const dot of dots) if (rnd() < p) { const k = `${dot[0]} ${dot[1]} ${dot[4]}`; by.has(k) ? by.get(k).push(dot) : by.set(k, [dot]); }
  let n = 0;
  out += `<g data-id="${id}" data-w="${w}" data-h="${h}">\n`;
  for (const [k, list] of by) {
    const [ink, size, part] = k.split(" ");
    out += `<path d="${list.map(([, , x, y]) => `M${x} ${y}h.01`).join("")}" stroke="${ink}" stroke-width="${size}"${part ? ` data-p="${part}"` : ""}/>\n`;
    n += list.length;
  }
  out += "</g>\n";
  total += n;
  console.log(`${id.padEnd(10)} ${String(n).padStart(5)} of ${dots.length}`);
}

const body = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1500 1500" stroke-linecap="round" fill="none"><title>Muôn loài, vẽ chấm</title>\n${out}</svg>\n`;
const name = `dan-${createHash("sha256").update(body).digest("hex").slice(0, 8)}.svg`;
const file = join(root, "art/muon-loai", name);
mkdirSync(dirname(file), { recursive: true });
writeFileSync(file, body);
console.log(`${total} dots → ${file}\nSet DOTS in web/src/components/site/footer.tsx to "/art/muon-loai/${name}".`);
