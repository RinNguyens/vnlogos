// vnlogos in the editor: id completion and logo hovers on the package's components and
// lookup functions, and "vnlogos: Insert Logo…". The catalogue comes from jsDelivr (see store.ts).

import * as vscode from "vscode";
import { byKind, filterText, KIND_TITLE, KINDS, parseMeta, searchItems, type Catalog, type Item, type Kind } from "./catalog";
import { findFileAt, findIdAt } from "./context";
import { componentFor, flavorOf, importEdit, LANGUAGES, snippetFor } from "./snippets";
import { DAY, loadMeta } from "./store";

let catalog: Promise<Catalog | undefined> = Promise.resolve(undefined);
let warned = false;

function load(context: vscode.ExtensionContext, force = false): Promise<Catalog | undefined> {
  const next = loadMeta({ dir: context.globalStorageUri.fsPath, fetch }, { force })
    .then(({ meta, source }) => {
      if (force) {
        const note = source === "stale" ? " (offline: kept the cached copy)" : "";
        vscode.window.setStatusBarMessage(`vnlogos ${meta.version}${note}`, 4000);
      }
      return parseMeta(meta);
    })
    .catch(async (err) => {
      if (!warned || force) {
        warned = true;
        vscode.window.showWarningMessage(`vnlogos: could not load the logo catalogue (${err?.message || err}).`, "Retry").then((a) => {
          if (a === "Retry") void vscode.commands.executeCommand("vnlogos.refresh");
        });
      }
      return undefined;
    });
  // Keep serving the old catalogue while a refresh is on its way, and if it fails.
  const previous = catalog;
  catalog = next.then(async (c) => c || (await previous));
  return catalog;
}

// Previews. VS Code does not load SVG images from the web, so every SVG is fetched once and put in
// the text as a data: URI, with currentColor (every line icon) as the theme's text colour. The
// Markdown renderer cuts text at 100,000 characters, so a big SVG gives way to a smaller version.

const MAX_SVG = 70_000;
const inlined = new Map<string, Promise<string | undefined>>();

function ink(): string {
  const k = vscode.window.activeColorTheme.kind;
  return k === vscode.ColorThemeKind.Light || k === vscode.ColorThemeKind.HighContrastLight ? "#1f1f1f" : "#e8e8e8";
}

function inlineSvg(url: string): Promise<string | undefined> {
  const colour = ink();
  const key = `${colour} ${url}`;
  let p = inlined.get(key);
  if (!p) {
    p = fetch(url, { signal: AbortSignal.timeout(10_000) })
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((svg) => Buffer.from(svg.replace(/currentColor/g, colour)))
      .then((svg) => (svg.length <= MAX_SVG ? `data:image/svg+xml;base64,${svg.toString("base64")}` : undefined))
      .catch(() => {
        inlined.delete(key); // offline now, maybe not at the next hover
        return undefined;
      });
    inlined.set(key, p);
  }
  return p;
}

/** The first version of the logo that can be shown, or undefined when none loads. */
async function previewSrc(item: Item): Promise<string | undefined> {
  for (const v of item.variants) {
    const src = v.format === "svg" ? await inlineSvg(v.url) : v.url;
    if (src) return src;
  }
  return undefined;
}

const swatch = (hex: string) =>
  `data:image/svg+xml;base64,${Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12"><rect width="12" height="12" rx="2" fill="${hex}" stroke="#8888"/></svg>`,
  ).toString("base64")}`;

const md = (s: string) => s.replace(/[\\`*_{}[\]()#+!|<>]/g, "\\$&");

async function describe(item: Item, size: number): Promise<vscode.MarkdownString> {
  const v = item.variants[0];
  const src = await previewSrc(item);
  const lines = [
    ...(src ? [`![${md(item.name)}](${src}|height=${size})`, ""] : []),
    `**${md(item.name)}** · ${KIND_TITLE[item.kind]} · \`${item.id}\`${item.subtitle ? ` · ${md(item.subtitle)}` : ""}`,
  ];
  if (item.color && /^#[0-9a-f]{3,8}$/i.test(item.color)) lines.push("", `![](${swatch(item.color)}) \`${item.color}\``);
  lines.push("", `[vnlogos.com](${item.page}) · [CDN file](${v.url})`);
  return new vscode.MarkdownString(lines.join("\n"));
}

class Completions implements vscode.CompletionItemProvider {
  private items = new WeakMap<vscode.CompletionItem, Item>();

  async provideCompletionItems(doc: vscode.TextDocument, pos: vscode.Position) {
    const text = doc.getText();
    const ref = findIdAt(text, doc.offsetAt(pos));
    if (!ref) return undefined;
    const c = await catalog;
    if (!c) return undefined;
    const range = new vscode.Range(doc.positionAt(ref.start), doc.positionAt(ref.end));
    const pool = c.items.filter((i) => i.kind === ref.kind);
    const width = String(pool.length).length;
    return new vscode.CompletionList(
      pool.map((item, n) => {
        const ci = new vscode.CompletionItem({ label: item.id, description: item.name }, vscode.CompletionItemKind.Value);
        ci.detail = `${item.name} · ${KIND_TITLE[item.kind]}${item.subtitle ? ` · ${item.subtitle}` : ""}`;
        ci.filterText = filterText(item);
        ci.sortText = String(n).padStart(width, "0");
        ci.range = range;
        this.items.set(ci, item);
        return ci;
      }),
      false,
    );
  }

  async resolveCompletionItem(ci: vscode.CompletionItem) {
    const item = this.items.get(ci);
    if (item) ci.documentation = await describe(item, 64);
    return ci;
  }
}

class Hovers implements vscode.HoverProvider {
  async provideHover(doc: vscode.TextDocument, pos: vscode.Position) {
    const text = doc.getText();
    const offset = doc.offsetAt(pos);
    const c = await catalog;
    if (!c) return undefined;
    const ref = findIdAt(text, offset);
    if (ref) {
      const item = c.byKey.get(`${ref.kind}:${ref.id}`);
      if (!item) return undefined;
      return new vscode.Hover(await describe(item, 72), new vscode.Range(doc.positionAt(ref.start), doc.positionAt(ref.end)));
    }
    const file = findFileAt(text, offset);
    const item = file && c.byFile.get(file.file);
    if (!file || !item) return undefined;
    return new vscode.Hover(await describe(item, 72), new vscode.Range(doc.positionAt(file.start), doc.positionAt(file.end)));
  }
}

type Pick = vscode.QuickPickItem & { item?: Item };

function picks(items: Item[]): Pick[] {
  const out: Pick[] = [];
  for (const { title, items: group } of byKind(items)) {
    out.push({ label: title, kind: vscode.QuickPickItemKind.Separator });
    for (const item of group) {
      out.push({ label: item.name, description: item.id, detail: item.subtitle || undefined, alwaysShow: true, item });
    }
  }
  return out;
}

async function insertLogo() {
  const editor = vscode.window.activeTextEditor;
  const c = await catalog;
  if (!c) {
    vscode.window.showWarningMessage("vnlogos: the logo catalogue is not loaded yet. Run “vnlogos: Refresh Logo Catalogue”.");
    return;
  }
  // In an id slot already (bank="…"), offer only that kind and replace the string.
  const ref = editor && findIdAt(editor.document.getText(), editor.document.offsetAt(editor.selection.active));
  const only: Kind | "all" = ref ? ref.kind : "all";

  const qp = vscode.window.createQuickPick<Pick>();
  qp.title = `vnlogos ${c.version}`;
  qp.placeholder = ref ? `${KINDS.find((k) => k.kind === ref.kind)?.title}: type a name or id, accents optional` : "Type a name or id, accents optional (pho bo, vcb, khue van cac)";
  qp.matchOnDescription = true;
  // Our own search, accent-insensitive like the site; VS Code's filter would miss "pho" → "Phở".
  const show = (q: string) => (qp.items = picks(searchItems(c.items, q, only)));
  show("");
  qp.onDidChangeValue(show);

  const chosen = await new Promise<Item | undefined>((resolve) => {
    qp.onDidAccept(() => {
      resolve(qp.selectedItems[0]?.item);
      qp.hide();
    });
    qp.onDidHide(() => resolve(undefined));
    qp.show();
  });
  qp.dispose();
  if (!chosen) return;

  if (!editor) {
    await vscode.env.clipboard.writeText(chosen.id);
    vscode.window.setStatusBarMessage(`vnlogos: copied ${chosen.id}`, 3000);
    return;
  }
  const doc = editor.document;
  if (ref) {
    await editor.edit((e) => e.replace(new vscode.Range(doc.positionAt(ref.start), doc.positionAt(ref.end)), chosen.id));
    return;
  }
  const flavor = flavorOf(doc.languageId);
  const snippet = snippetFor(chosen, flavor);
  const imp = importEdit(doc.getText(), flavor, componentFor(chosen.kind));
  await editor.edit((e) => {
    // The import first, so at the same position (an empty file) it lands above the snippet.
    if (imp) {
      const at = doc.positionAt(imp.offset);
      // An import that would land inside a selection is skipped rather than mangled.
      if (!editor.selections.some((s) => s.contains(at) && !s.start.isEqual(at) && !s.end.isEqual(at))) {
        e.replace(new vscode.Range(at, doc.positionAt(imp.offset + imp.length)), imp.insert);
      }
    }
    for (const sel of editor.selections) e.replace(sel, snippet);
  });
}

export function activate(context: vscode.ExtensionContext) {
  load(context);
  const selector = LANGUAGES.map((language) => ({ language }));
  context.subscriptions.push(
    vscode.languages.registerCompletionItemProvider(selector, new Completions(), '"', "'", "`"),
    vscode.languages.registerHoverProvider(selector, new Hovers()),
    vscode.commands.registerCommand("vnlogos.insertLogo", insertLogo),
    vscode.commands.registerCommand("vnlogos.refresh", () => load(context, true)),
    vscode.window.onDidChangeActiveColorTheme(() => inlined.clear()),
  );
  // A window left open for days still picks up a new release; loadMeta skips the network within a day.
  const timer = setInterval(() => load(context), DAY / 4);
  context.subscriptions.push({ dispose: () => clearInterval(timer) });
}

export function deactivate() {}
