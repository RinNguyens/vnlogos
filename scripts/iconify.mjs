// The free line icons as an Iconify icon set (IconifyJSON), for UnoCSS presetIcons, the Iconify
// Tailwind plugins and Iconify's components. No dependencies: scripts/build.mjs calls iconSet() and
// writes dist/iconify/vnlogos-lines.json, the package export "vnlogos/iconify".
//   https://iconify.design/docs/types/iconify-json.html
// Only logos/lines goes in (MIT). Nothing from premium/ or art/.
// Every line icon has the same <svg> root (24 × 24, fill none, stroke currentColor, stroke-width 1.75,
// round caps and joins): those attributes move onto a <g> round the drawing, since an Iconify body is
// what goes inside <svg>, so the icons keep following the text colour. <title> is left out: Iconify
// renders add their own label.
// Checked against @iconify/utils (validateIconSet, iconToSVG) by scripts/svg/iconify.mjs.
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const PREFIX = "vnlogos-lines";
// stroke and fill settings of the root that the drawing inherits
const INHERITED = /^(fill|stroke|stroke-width|stroke-linecap|stroke-linejoin|stroke-miterlimit|stroke-dasharray|opacity)$/;

/** A line icon split into its root's stroke and fill settings and the drawing inside, without <title>. */
export function iconParts(svg) {
  const root = /<svg\b([^>]*)>/.exec(svg);
  const end = svg.lastIndexOf("</svg>");
  if (!root || end < 0) throw new Error("not an SVG");
  const attrs = [...root[1].matchAll(/\s([\w:-]+)="([^"]*)"/g)].filter(([, k]) => INHERITED.test(k)).map(([, k, v]) => [k, v]);
  const drawing = svg.slice(root.index + root[0].length, end).replace(/<title>[\s\S]*?<\/title>/g, "").replace(/\s*\n\s*/g, "").trim();
  return { attrs: Object.fromEntries(attrs), drawing };
}

/** The Iconify body of one line icon: its drawing, wrapped in a <g> carrying the root's stroke settings. */
export function iconBody(svg) {
  const { attrs, drawing } = iconParts(svg);
  const list = Object.entries(attrs).map(([k, v]) => `${k}="${v}"`);
  return list.length ? `<g ${list.join(" ")}>${drawing}</g>` : drawing;
}

/** Province names as categories: "Ninh Bình mới" (a merged province) reads as "Ninh Bình". */
const categoryName = (l) => l.provinceName.replace(/ mới$/, "");

/**
 * IconifyJSON of the line icons.
 * @param {string} root repository root
 * @param {Array<{id: string, name: string, province: string, provinceName: string, logo: {file: string}}>} lines from data/lines.json, with their files
 * @param {string} version package version
 */
export function iconSet(root, lines, version) {
  const icons = {};
  const categories = {};
  for (const l of lines) {
    icons[l.id] = { body: iconBody(readFileSync(join(root, "logos", l.logo.file), "utf8")) };
    (categories[categoryName(l)] ??= []).push(l.id);
  }
  return {
    prefix: PREFIX,
    info: {
      name: "vnlogos lines",
      total: lines.length,
      version,
      author: { name: "vnlogos", url: "https://vnlogos.com" },
      license: { title: "MIT", spdx: "MIT", url: "https://github.com/RinNguyens/vnlogos/blob/main/LICENSE" },
      samples: ["khue-van-cac", "chua-cau-hoi-an", "banh-chung-tet"],
      height: 24,
      category: "Thematic",
      tags: ["Vietnam", "Landmarks", "Culture", "Food"],
      palette: false,
    },
    icons,
    categories,
    width: 24,
    height: 24,
  };
}
