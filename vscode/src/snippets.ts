// What "Insert Logo…" writes for each kind of file, and the import it adds for components.
// Plain functions of text, so the tests run them without VS Code.

import type { Item, Kind } from "./catalog";
import { COMPONENTS } from "./context";

export type Flavor = "react" | "vue" | "svelte" | "html" | "id";

export const LANGUAGES = ["typescriptreact", "javascriptreact", "typescript", "javascript", "vue", "svelte", "html"];

export function flavorOf(languageId: string): Flavor {
  if (languageId === "typescriptreact" || languageId === "javascriptreact") return "react";
  if (languageId === "vue" || languageId === "svelte" || languageId === "html") return languageId;
  return "id";
}

const COMPONENT_OF = Object.fromEntries(Object.entries(COMPONENTS).map(([name, c]) => [c.kind, name])) as Record<Kind, string>;
export const componentFor = (kind: Kind) => COMPONENT_OF[kind];

/** The size prop each component is usually given, as in the README; line icons follow the text size. */
const SIZE: Record<Kind, [string, number] | undefined> = {
  bank: ["height", 24],
  brand: ["size", 44],
  dish: ["size", 48],
  line: undefined,
  tech: ["size", 32],
  flag: ["height", 24],
};
const IMG_HEIGHT: Record<Kind, number> = { bank: 24, brand: 44, dish: 48, line: 24, tech: 32, flag: 24 };

const attr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function snippetFor(item: Item, flavor: Flavor): string {
  const name = componentFor(item.kind);
  const { prop } = COMPONENTS[name];
  const size = SIZE[item.kind];
  switch (flavor) {
    case "react":
    case "svelte":
      return `<${name} ${prop}="${item.id}"${size ? ` ${size[0]}={${size[1]}}` : ""} />`;
    case "vue":
      return `<${name} ${prop}="${item.id}"${size ? ` :${size[0]}="${size[1]}"` : ""} />`;
    case "html":
      return `<img src="${item.variants[0].url}" alt="${attr(item.name)}" height="${IMG_HEIGHT[item.kind]}">`;
    default:
      return item.id;
  }
}

/** Replace length characters at offset with insert. */
export type TextEdit = { offset: number; length: number; insert: string };

/** End of the last import statement in text (offsets relative to it), with its indentation. */
function lastImport(text: string): { end: number; indent: string } | undefined {
  const re = /^([ \t]*)import\b[^;'"`]*?(?:\bfrom\s*)?(["'])[^"'\n]+\2[ \t]*;?/gm;
  let found: { end: number; indent: string } | undefined;
  for (const m of text.matchAll(re)) found = { end: (m.index ?? 0) + m[0].length, indent: m[1] };
  return found;
}

/** The script block of a Vue or Svelte file the import belongs in: `<script setup>` for Vue, the instance script for Svelte. */
function scriptBlock(text: string, flavor: "vue" | "svelte"): { open: number; body: number; close: number } | undefined {
  const blocks = [...text.matchAll(/<script\b([^>]*)>/g)].map((m) => {
    const body = (m.index ?? 0) + m[0].length;
    const close = text.indexOf("</script>", body);
    return { attrs: m[1], open: m.index ?? 0, body, close: close < 0 ? text.length : close };
  });
  const pick =
    flavor === "vue"
      ? blocks.find((b) => /\bsetup\b/.test(b.attrs)) || blocks[0]
      : blocks.find((b) => !/\b(context\s*=\s*["']module["']|module)\b/.test(b.attrs)) || blocks[0];
  return pick && { open: pick.open, body: pick.body, close: pick.close };
}

/**
 * The edit that makes `component` importable from vnlogos/react, /vue or /svelte in text, or
 * undefined when it already is (or the flavor has no components).
 */
export function importEdit(text: string, flavor: Flavor, component: string): TextEdit | undefined {
  if (flavor !== "react" && flavor !== "vue" && flavor !== "svelte") return undefined;
  const mod = `vnlogos/${flavor}`;
  const line = `import { ${component} } from "${mod}";`;

  const existing = new RegExp(`import\\s*\\{([^}]*)\\}\\s*from\\s*(["'])${mod.replace("/", "\\/")}\\2`).exec(text);
  if (existing) {
    const names = existing[1].split(",").map((n) => n.trim().split(/\s+/)[0]);
    if (names.includes(component)) return undefined;
    const inner = existing[1].replace(/[\s,]+$/, "");
    const offset = (existing.index ?? 0) + existing[0].indexOf("{") + 1 + inner.length;
    return { offset, length: 0, insert: inner.trim() ? `, ${component}` : ` ${component} ` };
  }

  if (flavor === "react") {
    const last = lastImport(text);
    if (last) return { offset: last.end, length: 0, insert: `\n${last.indent}${line}` };
    // After a "use client" directive, which must stay first.
    const directive = /^\s*(["'])use (?:client|server|strict)\1;?[ \t]*\r?\n/.exec(text);
    if (directive) return { offset: directive[0].length, length: 0, insert: `${line}\n` };
    return { offset: 0, length: 0, insert: `${line}\n\n` };
  }

  const block = scriptBlock(text, flavor);
  if (!block) {
    const open = flavor === "vue" ? "<script setup>" : "<script>";
    const indent = flavor === "vue" ? "" : "  ";
    return { offset: 0, length: 0, insert: `${open}\n${indent}${line}\n</script>\n\n` };
  }
  const body = text.slice(block.body, block.close);
  const last = lastImport(body);
  if (last) return { offset: block.body + last.end, length: 0, insert: `\n${last.indent}${line}` };
  const indent = /\n([ \t]*)\S/.exec(body)?.[1] ?? "";
  return { offset: block.body, length: 0, insert: `\n${indent}${line}` };
}
