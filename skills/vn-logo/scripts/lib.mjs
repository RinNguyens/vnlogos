// lib.mjs: shared by build.mjs and kiem.mjs. Parses a master SVG into flat shapes and measures colour contrast.
import { existsSync } from "node:fs";

export const TONES = ["ink", "brand", "accent"];
export const SHAPES = ["path", "rect", "circle", "ellipse", "polygon", "polyline"];
const GEOMETRY = ["d", "x", "y", "width", "height", "rx", "ry", "cx", "cy", "r", "points", "fill-rule", "clip-rule", "transform"];

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const attrsOf = (s) => Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));

// A master is a flat list of filled shapes, each tagged data-tone="ink|brand|accent" (default ink).
export function parseMaster(svg, file = "master") {
  const vb = svg.match(/<svg\b[^>]*\sviewBox="([^"]+)"/)?.[1];
  if (!vb) throw new Error(`${file}: thiếu viewBox`);
  const box = vb.trim().split(/[\s,]+/).map(Number);
  const els = [];
  for (const m of svg.matchAll(/<([a-z]+)\b([^>]*?)\/?>/g)) {
    const [, tag, raw] = m;
    if (!SHAPES.includes(tag)) continue;
    const a = attrsOf(raw);
    const geo = Object.fromEntries(GEOMETRY.filter((k) => a[k] !== undefined).map((k) => [k, a[k]]));
    els.push({ tag, tone: a["data-tone"] || "ink", attrs: geo, raw: a });
  }
  return { box, els };
}

export const shape = (el, fill) =>
  `<${el.tag} ${Object.entries(el.attrs).map(([k, v]) => `${k}="${esc(v)}"`).join(" ")} fill="${fill}"/>`;

export function svgDoc({ box, title, body, attrs = "" }) {
  const t = esc(title);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.map(r2).join(" ")}" role="img" aria-label="${t}"${attrs}>\n<title>${t}</title>\n${body}\n</svg>\n`;
}

export const r2 = (v) => Number(Math.round(v * 100) / 100).toString();

// WCAG relative luminance and contrast ratio.
export function hex(c) {
  const m = String(c).trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  const h = m[1].length === 3 ? [...m[1]].map((x) => x + x).join("") : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}
const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
export const luminance = (c) => { const [r, g, b] = hex(c); return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b); };
export const contrast = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return Math.round(((x + 0.05) / (y + 0.05)) * 100) / 100; };

// Floors: ink is for text-sized marks (4.5:1), brand and accent are graphic marks (3:1).
// Accent only counts when a master actually draws in it.
export function contrastTable(palette, usedTones) {
  const rows = [];
  for (const mode of ["light", "dark"]) {
    const p = palette[mode];
    for (const [tone, floor] of [["ink", 4.5], ["brand", 3], ["accent", 3]]) {
      if (!p?.[tone] || !p?.paper) continue;
      const ratio = contrast(p[tone], p.paper);
      const counts = tone !== "accent" || usedTones.has("accent");
      rows.push({ mode, tone, on: "paper", ratio, floor, ok: ratio >= floor, counts });
    }
  }
  return rows;
}

export function findChrome() {
  return process.env.CHROME || [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
  ].find(existsSync);
}
