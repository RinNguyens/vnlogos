import assert from "node:assert/strict";
import { test } from "node:test";
import { parseMeta } from "../src/catalog";
import { flavorOf, importEdit, snippetFor, type TextEdit } from "../src/snippets";
import { META } from "./fixture";

const c = parseMeta(META);
const get = (key: string) => c.byKey.get(key)!;
const apply = (text: string, e: TextEdit | undefined) => (e ? text.slice(0, e.offset) + e.insert + text.slice(e.offset + e.length) : text);

test("flavorOf", () => {
  assert.equal(flavorOf("typescriptreact"), "react");
  assert.equal(flavorOf("javascriptreact"), "react");
  assert.equal(flavorOf("vue"), "vue");
  assert.equal(flavorOf("svelte"), "svelte");
  assert.equal(flavorOf("html"), "html");
  assert.equal(flavorOf("typescript"), "id");
  assert.equal(flavorOf("markdown"), "id");
});

test("snippets per language", () => {
  assert.equal(snippetFor(get("bank:vcb"), "react"), `<BankLogo bank="vcb" height={24} />`);
  assert.equal(snippetFor(get("brand:phuc-long"), "react"), `<BrandTile brand="phuc-long" size={44} />`);
  assert.equal(snippetFor(get("line:khue-van-cac"), "svelte"), `<LineIcon icon="khue-van-cac" />`);
  assert.equal(snippetFor(get("tech:python"), "svelte"), `<TechLogo tech="python" size={32} />`);
  assert.equal(snippetFor(get("flag:vn"), "react"), `<FlagIcon flag="vn" height={24} />`);
  assert.equal(snippetFor(get("dish:pho-bo"), "vue"), `<DishLogo dish="pho-bo" :size="48" />`);
  assert.equal(snippetFor(get("bank:vcb"), "vue"), `<BankLogo bank="vcb" :height="24" />`);
  assert.equal(
    snippetFor(get("dish:pho-bo"), "html"),
    `<img src="https://cdn.jsdelivr.net/npm/vnlogos@0.7.0/logos/dishes/pho-bo.svg" alt="Phở bò" height="48">`,
  );
  assert.equal(snippetFor(get("tech:python"), "id"), "python");
});

test("React import: added after the last import, merged into an existing one, or left alone", () => {
  const tsx = `import React from "react";\nimport {\n  useState,\n} from "react";\n\nexport const A = () => null;\n`;
  assert.equal(
    apply(tsx, importEdit(tsx, "react", "BankLogo")),
    `import React from "react";\nimport {\n  useState,\n} from "react";\nimport { BankLogo } from "vnlogos/react";\n\nexport const A = () => null;\n`,
  );
  const has = `import { BankLogo } from "vnlogos/react";\n`;
  assert.equal(importEdit(has, "react", "BankLogo"), undefined);
  assert.equal(apply(has, importEdit(has, "react", "TechLogo")), `import { BankLogo, TechLogo } from "vnlogos/react";\n`);
  const multi = `import {\n  BankLogo,\n} from 'vnlogos/react'\n`;
  assert.equal(apply(multi, importEdit(multi, "react", "LineIcon")), `import {\n  BankLogo, LineIcon,\n} from 'vnlogos/react'\n`);
  assert.equal(apply("", importEdit("", "react", "LineIcon")), `import { LineIcon } from "vnlogos/react";\n\n`);
  const client = `"use client";\n\nexport default function P() {}\n`;
  assert.equal(apply(client, importEdit(client, "react", "DishLogo")), `"use client";\nimport { DishLogo } from "vnlogos/react";\n\nexport default function P() {}\n`);
});

test("Vue and Svelte imports go into the script block", () => {
  const vue = `<template>\n  <div />\n</template>\n\n<script setup lang="ts">\nimport { ref } from "vue";\n</script>\n`;
  assert.equal(
    apply(vue, importEdit(vue, "vue", "BankLogo")),
    `<template>\n  <div />\n</template>\n\n<script setup lang="ts">\nimport { ref } from "vue";\nimport { BankLogo } from "vnlogos/vue";\n</script>\n`,
  );
  assert.equal(apply("<template />\n", importEdit("<template />\n", "vue", "TechLogo")), `<script setup>\nimport { TechLogo } from "vnlogos/vue";\n</script>\n\n<template />\n`);
  const svelte = `<script context="module">\n  export const x = 1;\n</script>\n<script lang="ts">\n  let n = 0;\n</script>\n\n<p />\n`;
  assert.equal(
    apply(svelte, importEdit(svelte, "svelte", "LineIcon")),
    `<script context="module">\n  export const x = 1;\n</script>\n<script lang="ts">\n  import { LineIcon } from "vnlogos/svelte";\n  let n = 0;\n</script>\n\n<p />\n`,
  );
  assert.equal(apply("<p />", importEdit("<p />", "svelte", "LineIcon")), `<script>\n  import { LineIcon } from "vnlogos/svelte";\n</script>\n\n<p />`);
  const has = `<script>\n  import { LineIcon } from "vnlogos/svelte";\n</script>`;
  assert.equal(importEdit(has, "svelte", "LineIcon"), undefined);
});

test("no import for HTML and plain ids", () => {
  assert.equal(importEdit("", "html", "BankLogo"), undefined);
  assert.equal(importEdit("", "id", "BankLogo"), undefined);
});
