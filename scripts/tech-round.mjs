// Makes logos/tech/<id>-round.svg for every tech logo: the colour logo on a white disc, 512 × 512, and
// adds it to data/tech.json (files.round). Run again after adding tech logos; it rewrites the same files.
import { readFileSync, writeFileSync } from "node:fs";

const data = JSON.parse(readFileSync("data/tech.json", "utf8"));
let made = 0;
for (const l of data.logos) {
  let svg = readFileSync(`logos/${l.files.icon}`, "utf8").replace(/<\?xml[^>]*\?>/, "").replace(/<!DOCTYPE[^>]*>/, "").trim();
  const root = svg.match(/<svg\b[^>]*>/)?.[0];
  if (!root) { console.warn(`skip ${l.id}: no <svg>`); continue; }
  const attr = (n) => root.match(new RegExp(`\\s${n}="([^"]*)"`))?.[1];
  let vb = attr("viewBox");
  if (!vb) {
    const w = parseFloat(attr("width")), h = parseFloat(attr("height"));
    if (!w || !h) { console.warn(`skip ${l.id}: no size`); continue; }
    vb = `0 0 ${w} ${h}`;
  }
  const inner = root
    .replace(/\s(width|height|x|y|viewBox)="[^"]*"/g, "")
    .replace(/<svg\b/, `<svg x="108" y="108" width="296" height="296" viewBox="${vb}"`)
    .replace(/\sxmlns="[^"]*"/, "");
  svg = svg.replace(root, inner);
  const out = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><circle cx="256" cy="256" r="256" fill="#fff"/>${svg}</svg>\n`;
  writeFileSync(`logos/tech/${l.id}-round.svg`, out);
  l.files.round = `tech/${l.id}-round.svg`;
  made++;
}
writeFileSync("data/tech.json", JSON.stringify(data, null, 2) + "\n");
console.log(`${made} round tech logos`);
