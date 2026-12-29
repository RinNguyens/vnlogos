// Where an id goes in code that uses the package: the string in <BankLogo bank="…">, in
// getBank("…") and the like, and a file path such as …/vnlogos@0.7.0/logos/banks/vcb.svg.
// Works on the document text and an offset, so it needs no VS Code and multi-line tags work.

import type { Kind } from "./catalog";

/** Component → the prop that takes the id, and the kind of id. Vue's kebab-case names map onto these. */
export const COMPONENTS: Record<string, { prop: string; kind: Kind }> = {
  BankLogo: { prop: "bank", kind: "bank" },
  BrandTile: { prop: "brand", kind: "brand" },
  DishLogo: { prop: "dish", kind: "dish" },
  LineIcon: { prop: "icon", kind: "line" },
  TechLogo: { prop: "tech", kind: "tech" },
  FlagIcon: { prop: "flag", kind: "flag" },
};

/** Lookup functions in the package's main entry. */
export const FUNCTIONS: Record<string, Kind> = {
  getBank: "bank",
  getBrand: "brand",
  getDish: "dish",
  getLine: "line",
  getTech: "tech",
  getFlag: "flag",
};

/** An id slot at the cursor: the string's content runs from start to end (offsets in the text). */
export type IdRef = { kind: Kind; id: string; start: number; end: number; prefix: string };

const ID_CHAR = /[\w.-]/;
const QUOTES = `"'\``;
/** How far back to look for the tag an attribute belongs to: enough for a long multi-line tag. */
const WINDOW = 2000;

/** "bank-logo" → "BankLogo", "Logos.BankLogo" → "BankLogo". */
export function componentName(tag: string): string {
  const last = tag.split(/[.:]/).pop() || tag;
  return last.includes("-")
    ? last
        .split("-")
        .filter(Boolean)
        .map((p) => p[0].toUpperCase() + p.slice(1))
        .join("")
    : last;
}

/** The quoted string around offset on its line: [quote index, end of content], or undefined. */
function stringAt(text: string, offset: number): { q: number; end: number } | undefined {
  let s = offset;
  while (s > 0 && ID_CHAR.test(text[s - 1])) s--;
  const q = s - 1;
  if (q < 0 || !QUOTES.includes(text[q])) return undefined;
  let end = offset;
  while (end < text.length && ID_CHAR.test(text[end])) end++;
  // Closed by the same quote, or still being typed at the end of the line.
  if (end < text.length && text[end] !== text[q] && text[end] !== "\n" && text[end] !== "\r") return undefined;
  return { q, end };
}

/** The kind the string starting at quote index q is an id of, from the code just before it. */
export function kindBefore(text: string, q: number): Kind | undefined {
  const before = text.slice(Math.max(0, q - WINDOW), q);

  const fn = /\b(get(?:Bank|Brand|Dish|Line|Tech|Flag))\s*\(\s*$/.exec(before);
  if (fn) return FUNCTIONS[fn[1]];

  // <BankMarquee banks={["vcb", "tcb"]} />, Vue :banks="['vcb']": a string in the banks array.
  const list = /(?:^|[\s{(])(?::|v-bind:)?banks\s*=\s*(?:\{\s*|"\s*)\[\s*(?:(["'`])[\w.-]*\1\s*,\s*)*$/.exec(before);
  if (list) return tagAt(before, list.index) === "BankMarquee" ? "bank" : undefined;

  // bank="…", bank={"…"}, bank={'…'} (JSX, Svelte), :bank="'…'" (Vue binding).
  const attr = /(?:^|[\s{(])(?::|v-bind:)?([a-z]+)\s*=\s*(?:\{\s*|"\s*)?$/.exec(before);
  if (!attr) return undefined;
  const c = COMPONENTS[tagAt(before, attr.index) || ""];
  return c && c.prop === attr[1] ? c.kind : undefined;
}

/** The component name of the last tag opened before pos, if that tag is still open there. */
function tagAt(before: string, pos: number): string | undefined {
  const head = before.slice(0, pos);
  const open = head.lastIndexOf("<");
  if (open < 0) return undefined;
  const m = /^<([A-Za-z][\w.:-]*)/.exec(head.slice(open));
  if (!m) return undefined;
  // A tag closed before the attribute (<BankLogo /> bank="x") does not count; an arrow function's => does not close it.
  if (/(?<!=)>/.test(head.slice(open + m[0].length))) return undefined;
  return componentName(m[1]);
}

/** The id slot at offset, if the cursor is inside the string of a component prop or lookup call. */
export function findIdAt(text: string, offset: number): IdRef | undefined {
  const s = stringAt(text, offset);
  if (!s) return undefined;
  const kind = kindBefore(text, s.q);
  if (!kind) return undefined;
  const start = s.q + 1;
  return { kind, id: text.slice(start, s.end), start, end: s.end, prefix: text.slice(start, offset) };
}

/** A logo file path at offset: a jsDelivr or unpkg URL of the package, or an import like "vnlogos/banks/vcb.svg". */
export type FileRef = { file: string; start: number; end: number };

const FILE_RE =
  /(?:https?:\/\/(?:cdn\.jsdelivr\.net\/npm|unpkg\.com)\/vnlogos(?:@[\w.^~-]+)?\/logos\/|\bvnlogos(?:@[\w.^~-]+)?\/(?:logos\/)?)((?:banks|brands|dishes|lines|tech|flags)\/[\w.-]+\.(?:svg|png))/g;

export function findFileAt(text: string, offset: number): FileRef | undefined {
  const lineStart = text.lastIndexOf("\n", offset - 1) + 1;
  let lineEnd = text.indexOf("\n", offset);
  if (lineEnd < 0) lineEnd = text.length;
  const line = text.slice(lineStart, lineEnd);
  for (const m of line.matchAll(FILE_RE)) {
    const start = lineStart + (m.index ?? 0);
    const end = start + m[0].length;
    if (offset >= start && offset <= end) return { file: m[1], start, end };
  }
  return undefined;
}
