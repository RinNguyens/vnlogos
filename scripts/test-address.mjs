// Tests for vnlogos/address (src/address.js, built into dist/), the address pickers in vnlogos/react,
// vnlogos/vue and vnlogos/svelte, and scripts/address-import.mjs. Wards come from Cục Thống kê's list in
// data/wards.json, checked against the wards hand-copied from the signed decree (its fixture), and an
// address book made without wards must throw rather than answer from an empty or test list.
// python/tests/test_address.py checks the Python side against the same data.
// Run: npm test (builds dist/ first), or node --test scripts/test-address.mjs after a build.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { checkWards } from "./address-check.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const esm = await import(pathToFileURL(join(root, "dist/address.js")).href);
const cjs = createRequire(import.meta.url)(join(root, "dist/address.cjs"));
const provincesData = read("data/provinces.json");
const wardsData = read("data/wards.json");
const fixture = wardsData.fixture.wards;
const book = esm.createAddress({ provinces: esm.provinces(), wards: fixture });

test("provinces.json matches the Cục Thống kê list of 12/12/2026", () => {
  const xml = readFileSync(join(root, "scripts/fixtures/address/nso-danhmuctinh-2026-12-12.xml"), "utf8");
  const rows = [...xml.matchAll(/<TABLE\b[^>]*>([\s\S]*?)<\/TABLE>/g)].map((m) => Object.fromEntries([...m[1].matchAll(/<(\w+)>([^<]*)<\/\1>/g)].map((f) => [f[1], f[2]])));
  assert.equal(rows.length, 34);
  assert.deepEqual(
    provincesData.provinces.map((p) => [p.code, p.fullName, p.type]),
    rows.map((r) => [r.MaTinh, r.TenTinh, r.LoaiHinh === "Tỉnh" ? "tỉnh" : "thành phố"]),
  );
});

test("provinces share their ids with the line icons", () => {
  const lines = read("data/lines.json");
  const slugs = new Set(provincesData.provinces.map((p) => p.slug));
  for (const l of lines) if (l.region !== "ca-nuoc") assert.ok(slugs.has(l.province), l.province);
  for (const p of provincesData.provinces) if (p.icon) assert.equal(lines.find((l) => l.id === p.icon)?.province, p.slug);
  assert.deepEqual(provincesData.provinces.filter((p) => !p.icon).map((p) => p.slug), ["hai-phong", "ha-tinh", "dong-thap"], "no line icons yet");
});

test("ESM and CommonJS agree", () => {
  assert.deepEqual(cjs.provinces(), esm.provinces());
  assert.deepEqual(Object.keys(cjs).sort(), Object.keys(esm).sort());
  assert.equal(cjs.hasWards, esm.hasWards);
});

test("the built-in ward list: Cục Thống kê's, 3,321 wards", () => {
  assert.equal(esm.hasWards, true);
  assert.equal(esm.asOf.wards, wardsData.asOf);
  assert.equal(esm.asOf.provinces, provincesData.asOf);
  assert.equal(wardsData.wards.length, 3321);
  assert.deepEqual(checkWards(wardsData.wards, provincesData.provinces, { full: true }), []);
  assert.equal(esm.wards("01").length, 126);
  assert.equal(esm.wards("79").length, 168);
  assert.equal(wardsData.wards.filter((w) => w.type === "đặc khu").length, 13);
  assert.equal(esm.ward("00004").fullName, "Phường Ba Đình");
  assert.equal(esm.search("ben thanh", { limit: 1 })[0].code, "26743");
  assert.deepEqual(cjs.search("ba dinh", { limit: 3 }), esm.search("ba dinh", { limit: 3 }));
  for (const w of fixture) {
    const real = esm.ward(w.code);
    assert.deepEqual([real?.name, real?.type, real?.provinceCode], [w.name, w.type, w.provinceCode], `decree ward ${w.code} matches the list`);
  }
  const meta = read("dist/meta.json");
  assert.equal(meta.address.provinces.length, 34);
  // Without a ward list (createAddress with provinces only), ward lookups throw and provinces work.
  const bare = esm.createAddress({ provinces: esm.provinces() });
  assert.equal(bare.hasWards, false);
  assert.throws(() => bare.wards("01"), { message: esm.NO_WARDS });
  assert.throws(() => bare.search("ba dinh"), { message: esm.NO_WARDS });
  assert.equal(bare.provinces().length, 34);
});

test("the fixture is not a ward list: the build's full check refuses it", () => {
  assert.deepEqual(checkWards(fixture, provincesData.provinces, { full: false }), []);
  const errors = checkWards(fixture, provincesData.provinces, { full: true });
  assert.equal(errors.length, 32, "32 provinces without wards");
});

test("province lookups", () => {
  assert.equal(esm.province("01").name, "Hà Nội");
  assert.equal(esm.province(1).name, "Hà Nội");
  assert.equal(esm.province("ha-noi").code, "01");
  assert.equal(esm.province("thanh pho ha noi").code, "01");
  assert.equal(esm.province("HCM").code, "79");
  assert.equal(esm.province("Sài Gòn").code, "79");
  assert.equal(esm.province("Thanh Hoá").code, "38", "either tone placement");
  assert.equal(esm.province("dak lak").code, "66");
  assert.equal(esm.province({ code: "46" }).name, "Huế");
  assert.equal(esm.province("Bình Dương"), null, "merged provinces are found by search, not by name");
  assert.equal(esm.province("nowhere"), null);
  assert.equal(esm.province(""), null);
  assert.equal(esm.province("22").type, "thành phố", "Quảng Ninh is a city since 1/9/2026");
  assert.equal(esm.province("75").cityResolution, "30/2026/QH16");
  assert.equal(esm.lineIcon("hue"), "ngo-mon-hue");
  assert.equal(esm.lineIcon("31"), null);
  assert.ok(Object.isFrozen(esm.province("01")), "entries are frozen");
});

test("province search: names, aliases, merged provinces, codes", () => {
  assert.equal(esm.searchProvinces("binh duong")[0].code, "79");
  assert.equal(esm.searchProvinces("Hà Giang")[0].code, "08");
  assert.equal(esm.searchProvinces("quang")[0].name, "Quảng Ninh", "start of the name first");
  assert.deepEqual(esm.searchProvinces("quang").map((p) => p.code).slice(0, 3).sort(), ["22", "44", "51"]);
  assert.equal(esm.searchProvinces("tp hcm")[0].code, "79");
  assert.equal(esm.searchProvinces("96")[0].code, "96");
  assert.equal(esm.searchProvinces("").length, 34);
  assert.equal(esm.searchProvinces("zzz").length, 0);
});

test("wards from a list of your own (the fixture)", () => {
  assert.equal(book.hasWards, true);
  assert.equal(book.wards("01").length, 8);
  assert.equal(book.wards("quang ninh").length, 4);
  assert.deepEqual(book.wards("99"), []);
  assert.equal(book.ward(4).fullName, "Phường Ba Đình");
  assert.equal(book.ward("06994").fullName, "Đặc khu Vân Đồn");
  assert.equal(book.ward("12345"), null);
  assert.equal(book.search("ba dinh")[0].code, "00004");
  assert.equal(book.search("Phường Ba Đình")[0].code, "00004");
  assert.equal(book.search("van mieu quoc tu giam")[0].code, "00226");
  assert.equal(book.search("ung thien")[0].name, "Ứng Thiên");
  assert.equal(book.search("o cho dua")[0].code, "00190");
  assert.equal(book.search("00004")[0].code, "00004");
  assert.deepEqual(book.search("dac khu").map((w) => w.code).sort(), ["06994", "07192"]);
  assert.deepEqual(book.search("son", { province: "01" }).map((w) => w.code), ["10489"]);
  assert.deepEqual(book.search("thong nhat", { province: "01" }), []);
  assert.equal(book.search("thong nhat", { province: "quang-ninh" })[0].code, "07060");
  assert.deepEqual(book.search("ba dinh", { province: "nowhere" }), []);
  assert.equal(book.search("", { province: "22", limit: 2 }).length, 2);
});

test("combobox keys", () => {
  const k = esm.comboboxKey;
  assert.deepEqual(k("ArrowDown", { open: false, active: -1, count: 5 }), { open: true, active: 0, prevent: true });
  assert.deepEqual(k("ArrowDown", { open: false, active: -1, count: 5, altKey: true }), { open: true, active: -1, prevent: true });
  assert.deepEqual(k("ArrowDown", { open: true, active: 4, count: 5 }), { open: true, active: 4, prevent: true }, "stops at the end");
  assert.deepEqual(k("ArrowDown", { open: false, active: -1, count: 0 }), { open: true, active: -1, prevent: true });
  assert.deepEqual(k("ArrowUp", { open: false, active: -1, count: 5 }), { open: true, active: 4, prevent: true });
  assert.deepEqual(k("ArrowUp", { open: true, active: 0, count: 5 }), { open: true, active: 0, prevent: true });
  assert.deepEqual(k("ArrowUp", { open: true, active: 2, count: 5, altKey: true }), { open: false, active: -1, prevent: true });
  assert.deepEqual(k("PageDown", { open: true, active: 0, count: 30 }), { open: true, active: 10, prevent: true });
  assert.deepEqual(k("Enter", { open: true, active: 2, count: 5 }), { open: false, active: -1, choose: 2, prevent: true });
  assert.equal(k("Enter", { open: false, active: 2, count: 5 }), null, "a closed list lets Enter submit the form");
  assert.deepEqual(k("Escape", { open: true, active: 2, count: 5 }), { open: false, active: -1, prevent: true });
  assert.deepEqual(k("Escape", { open: false, active: -1, count: 5 }), { clear: true, prevent: true });
  assert.deepEqual(k("Tab", { open: true, active: 1, count: 5 }), { open: false, active: -1 });
  assert.equal(k("a", { open: true, active: 1, count: 5 }), null);
  assert.equal(k("Home", { open: true, active: 1, count: 5 }), null, "Home and End move the caret");
});

// ---------- scripts/address-import.mjs ----------

const sample = join(root, "scripts/fixtures/address/danhmucphuongxa-sample.xml");
const importer = join(root, "scripts/address-import.mjs");
const run = (...args) => spawnSync(process.execPath, [importer, ...args], { encoding: "utf8" });

test("import: the sample becomes the fixture, in NFC and tidy", () => {
  const dir = mkdtempSync(join(tmpdir(), "vnlogos-address-"));
  try {
    const out = join(dir, "wards.json");
    writeFileSync(out, JSON.stringify({ wards: [], fixture: { keep: true } }));
    const r = run(sample, "--sample", "--expect-total", "12", "--as-of", "2026-12-12", "--out", out);
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /5 phường, 5 xã, 2 đặc khu/);
    assert.match(r.stdout, /1 put in Unicode NFC, 1 with spaces tidied/);
    const written = JSON.parse(readFileSync(out, "utf8"));
    assert.equal(written.asOf, "2026-12-12");
    assert.match(written.source.sha256, /^[0-9a-f]{64}$/);
    assert.deepEqual(written.fixture, { keep: true }, "the fixture stays");
    const expected = fixture.map(({ code, name, type, provinceCode }) => ({ code, name, type, provinceCode }))
      .sort((a, b) => a.provinceCode.localeCompare(b.provinceCode) || a.code.localeCompare(b.code));
    assert.deepEqual(written.wards, expected);
    assert.ok(written.wards.every((w) => w.name === w.name.normalize("NFC")));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("import: takes the province repeated in the district columns, as the service sends it", () => {
  const dir = mkdtempSync(join(tmpdir(), "vnlogos-address-"));
  const out = join(dir, "wards.json");
  const file = join(dir, "repeat.xml");
  const xml = readFileSync(sample, "utf8");
  writeFileSync(file, xml.replace("<MaQuanHuyen /><TenQuanHuyen />", "<MaQuanHuyen>01</MaQuanHuyen><TenQuanHuyen>Thành phố Hà Nội</TenQuanHuyen>"));
  try {
    const r = run(file, "--sample", "--expect-total", "12", "--out", out);
    assert.equal(r.status, 0, r.stderr);
    assert.ok(existsSync(out));
    writeFileSync(file, xml.replace("<MaQuanHuyen /><TenQuanHuyen />", "<MaQuanHuyen>001</MaQuanHuyen><TenQuanHuyen>Quận Ba Đình</TenQuanHuyen>"));
    rmSync(out);
    const bad = run(file, "--sample", "--expect-total", "12", "--out", out);
    assert.match(bad.stderr, /has a district \(001 Quận Ba Đình\)/);
    assert.ok(!existsSync(out));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("import: refuses bad lists and writes nothing", () => {
  const dir = mkdtempSync(join(tmpdir(), "vnlogos-address-"));
  const xml = readFileSync(sample, "utf8");
  const out = join(dir, "wards.json");
  const attempt = (name, text, ...args) => {
    const file = join(dir, name);
    writeFileSync(file, text);
    const r = run(file, "--sample", "--expect-total", "12", "--out", out, ...args);
    assert.ok(!existsSync(out), `${name}: nothing written`);
    return r;
  };
  try {
    let r = attempt("dup.xml", xml.replace("<MaPhuongXa>00008<", "<MaPhuongXa>00004<"));
    assert.equal(r.status, 1);
    assert.match(r.stderr, /ward 00004: duplicate code/);
    r = attempt("old.xml", xml.replaceAll("Thành phố Quảng Ninh", "Tỉnh Quảng Ninh"));
    assert.match(r.stderr, /province 22 is "Tỉnh Quảng Ninh" here and "Thành phố Quảng Ninh"/);
    r = attempt("type.xml", xml.replace("<TenPhuongXa>Xã Thường Tín</TenPhuongXa><LoaiHinh>Xã</LoaiHinh>", "<TenPhuongXa>Thị trấn Thường Tín</TenPhuongXa><LoaiHinh>Thị trấn</LoaiHinh>"));
    assert.match(r.stderr, /unknown type "Thị trấn"/);
    r = attempt("district.xml", xml.replace("<MaQuanHuyen />", "<MaQuanHuyen>001</MaQuanHuyen>"));
    assert.match(r.stderr, /has a district \(001\)/);
    r = attempt("code.xml", xml.replace("<MaPhuongXa>00004<", "<MaPhuongXa>4<"));
    assert.match(r.stderr, /ward 4: code must be five digits/);
    r = attempt("prefix.xml", xml.replace("<TenPhuongXa>Phường Ba Đình", "<TenPhuongXa>Ba Đình"));
    assert.match(r.stderr, /"Ba Đình" does not start with its type "Phường"/);
    r = attempt("fault.xml", '<soap:Envelope><soap:Body><soap:Fault><faultstring>Server was unable to process request.</faultstring></soap:Fault></soap:Body></soap:Envelope>');
    assert.equal(r.status, 2);
    assert.match(r.stderr, /SOAP fault/);
    r = attempt("columns.xml", xml.replaceAll('name="TenPhuongXa"', 'name="Ten"'));
    assert.match(r.stderr, /no TenPhuongXa column/);
    r = attempt("count.xml", xml, "--expect-total", "13");
    assert.match(r.stderr, /12 wards, expected 13/);
    // The real list must cover every province: without --sample the twelve wards are not enough.
    const full = run(sample, "--expect-total", "12", "--out", out);
    assert.equal(full.status, 1);
    assert.match(full.stderr, /province 04 Cao Bằng: no wards/);
    assert.ok(!existsSync(out));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

// ---------- Pickers ----------

const fieldsOf = (node, type, out = []) => {
  if (!node || typeof node !== "object") return out;
  if (Array.isArray(node)) { for (const n of node) fieldsOf(n, type, out); return out; }
  if (node.type === type) out.push(node);
  fieldsOf(node.children, type, out);
  return out;
};

// Vue: render functions run against a tiny stand-in for "vue" (no Vue in the test job), so the
// picker's wiring can be driven key by key. Needs module.registerHooks (Node 22.15+).
const { registerHooks } = await import("node:module");
test("Vue AddressPicker: type, arrow, Enter, through province and ward", { skip: typeof registerHooks !== "function" && "needs Node 22.15+" }, async () => {
  const stub = join(mkdtempSync(join(tmpdir(), "vnlogos-vue-")), "vue.mjs");
  writeFileSync(stub, [
    "export const defineComponent = (o) => o;",
    "export const h = (type, props, children) => ({ type, props: props || {}, children });",
    "export const ref = (value) => ({ value });",
    "export const inject = (key, fallback) => fallback;",
    "export const provide = () => {};",
    "export const nextTick = (f) => Promise.resolve().then(f);",
  ].join("\n"));
  const hooks = registerHooks({
    resolve: (specifier, context, next) => (specifier === "vue" ? { url: pathToFileURL(stub).href, shortCircuit: true } : next(specifier, context)),
  });
  try {
    const { AddressPicker } = await import(pathToFileURL(join(root, "dist/vue.js")).href);
    const emitted = [];
    // Mounts a component: render functions with child components expanded, each child kept by place.
    const mount = (component, props) => {
      const kept = new Map();
      const emit = (name, ...args) => emitted.push([name, ...args]);
      const instance = { props: { ...props }, render: component.setup(props, { emit }) };
      const expand = (node, path) => {
        if (Array.isArray(node)) return node.map((n, i) => expand(n, `${path}.${i}`));
        if (!node || typeof node !== "object") return node;
        if (node.type && typeof node.type === "object" && node.type.setup) {
          let child = kept.get(path);
          if (!child || child.type !== node.type) {
            child = { type: node.type, props: { ...node.props } };
            child.render = node.type.setup(child.props, { emit: (e, ...a) => child.props[`on${e[0].toUpperCase()}${e.slice(1)}`]?.(...a) });
            kept.set(path, child);
          } else Object.assign(child.props, node.props);
          return expand(child.render(), path);
        }
        return { ...node, children: expand(node.children, `${path}/`) };
      };
      return { tree: () => expand(instance.render(), "") };
    };
    const picker = mount(AddressPicker, { address: book, wards: true, icons: false, disabled: false, id: "addr" });
    let [province, ward] = fieldsOf(picker.tree(), "input");
    assert.equal(province.props.role, "combobox");
    assert.equal(province.props.id, "addr-province");
    assert.equal(province.props["aria-controls"], "addr-province-list");
    assert.equal(ward.props.disabled, true, "no ward before a province");
    assert.deepEqual(fieldsOf(picker.tree(), "label").map((l) => l.children), ["Tỉnh, thành phố", "Phường, xã"]);

    province.props.onInput({ target: { value: "quang" } });
    [province] = fieldsOf(picker.tree(), "input");
    let options = fieldsOf(picker.tree(), "li");
    assert.equal(options[0].children[1], "Quảng Ninh");
    assert.equal(province.props["aria-expanded"], "true");
    assert.equal(province.props["aria-activedescendant"], options[0].props.id);
    const [list] = fieldsOf(picker.tree(), "ul");
    assert.equal(list.props.role, "listbox");
    assert.equal(list.props.id, province.props["aria-controls"]);
    province.props.onKeydown({ key: "ArrowDown", preventDefault() {} });
    [province] = fieldsOf(picker.tree(), "input");
    options = fieldsOf(picker.tree(), "li");
    assert.equal(province.props["aria-activedescendant"], options[1].props.id);
    province.props.onKeydown({ key: "ArrowUp", preventDefault() {} });
    province.props.onKeydown({ key: "Enter", preventDefault() {} });
    assert.deepEqual(emitted.at(-2), ["update:modelValue", { province: "22", ward: null }]);
    assert.equal(emitted.at(-1)[2].province.name, "Quảng Ninh");

    [province, ward] = fieldsOf(picker.tree(), "input");
    assert.equal(province.props.value, "Quảng Ninh");
    assert.equal(province.props["aria-expanded"], "false");
    assert.equal(ward.props.disabled, false);
    ward.props.onInput({ target: { value: "co to" } });
    [, ward] = fieldsOf(picker.tree(), "input");
    ward.props.onKeydown({ key: "Enter", preventDefault() {} });
    assert.deepEqual(emitted.at(-2), ["update:modelValue", { province: "22", ward: "07192" }]);
    [, ward] = fieldsOf(picker.tree(), "input");
    assert.equal(ward.props.value, "Đặc khu Cô Tô");

    // Escape closes the list; a second one puts the chosen name back.
    ward.props.onInput({ target: { value: "van" } });
    ward.props.onKeydown({ key: "Escape", preventDefault() {} });
    assert.equal(fieldsOf(picker.tree(), "li").length, 0);
    [, ward] = fieldsOf(picker.tree(), "input");
    ward.props.onKeydown({ key: "Escape", preventDefault() {} });
    [, ward] = fieldsOf(picker.tree(), "input");
    assert.equal(ward.props.value, "Đặc khu Cô Tô");

    // Another province drops the ward.
    [province] = fieldsOf(picker.tree(), "input");
    province.props.onInput({ target: { value: "ha noi" } });
    [province] = fieldsOf(picker.tree(), "input");
    province.props.onKeydown({ key: "Enter", preventDefault() {} });
    assert.deepEqual(emitted.at(-2), ["update:modelValue", { province: "01", ward: null }]);

    // An address book without wards: a picker that asks for them throws, one that doesn't works.
    const bare = esm.createAddress({ provinces: esm.provinces() });
    assert.throws(() => mount(AddressPicker, { address: bare, wards: true }).tree(), /no ward list yet/);
    assert.ok(mount(AddressPicker, { address: esm }).tree(), "the built-in lists have wards");
    const only = mount(AddressPicker, { address: bare, wards: false, icons: true, id: "p" });
    assert.equal(fieldsOf(only.tree(), "input").length, 1);
    fieldsOf(only.tree(), "input")[0].props.onInput({ target: { value: "hue" } });
    const [first] = fieldsOf(only.tree(), "li");
    assert.equal(first.children[1], "Huế");
    assert.match(first.children[0].props.style.mask, /lines\/ngo-mon-hue\.svg/, "the province's line icon");
  } finally {
    hooks.deregister();
  }
});

// React: rendered to HTML with react-dom/server when the website's packages are installed
// (pnpm --dir web install); skipped otherwise.
const webRequire = createRequire(join(root, "web/package.json"));
let reactPaths = null;
try { reactPaths = { react: webRequire.resolve("react"), server: webRequire.resolve("react-dom/server") }; } catch {}
test("React AddressPicker renders an accessible pair of comboboxes", { skip: (!reactPaths && "no react in web/node_modules") || (typeof registerHooks !== "function" && "needs Node 22.15+") }, async () => {
  const hooks = registerHooks({
    resolve: (specifier, context, next) => (specifier === "react" ? { url: pathToFileURL(reactPaths.react).href, format: "commonjs", shortCircuit: true } : next(specifier, context)),
  });
  try {
    const React = webRequire("react");
    const { renderToString } = webRequire("react-dom/server");
    const { AddressPicker } = await import(pathToFileURL(join(root, "dist/react.js")).href);
    const html = renderToString(React.createElement(AddressPicker, { address: book, defaultValue: { province: "01", ward: "00226" }, id: "a" }));
    assert.equal(html.match(/role="combobox"/g).length, 2);
    assert.match(html, /<label for="a-province">Tỉnh, thành phố<\/label>/);
    assert.match(html, /id="a-province"[^>]*aria-controls="a-province-list"|aria-controls="a-province-list"[^>]*id="a-province"/);
    assert.match(html, /value="Hà Nội"/);
    assert.match(html, /value="Phường Văn Miếu - Quốc Tử Giám"/);
    assert.match(html, /id="a-province-list" role="listbox"/);
    assert.match(html, /aria-expanded="false"/);
    const bare = esm.createAddress({ provinces: esm.provinces() });
    assert.throws(() => renderToString(React.createElement(AddressPicker, { address: bare })), /no ward list yet/);
    assert.equal(renderToString(React.createElement(AddressPicker, {})).match(/role="combobox"/g).length, 2, "built-in lists have wards");
    const only = renderToString(React.createElement(AddressPicker, { wards: false, defaultValue: { province: "79" } }));
    assert.equal(only.match(/role="combobox"/g).length, 1);
    assert.match(only, /value="Hồ Chí Minh"/);
  } finally {
    hooks.deregister();
  }
});

test("React TechLogo mono: masked where there is a one-colour file, the colour icon where there is none", { skip: (!reactPaths && "no react in web/node_modules") || (typeof registerHooks !== "function" && "needs Node 22.15+") }, async () => {
  const hooks = registerHooks({
    resolve: (specifier, context, next) => (specifier === "react" ? { url: pathToFileURL(reactPaths.react).href, format: "commonjs", shortCircuit: true } : next(specifier, context)),
  });
  try {
    const React = webRequire("react");
    const { renderToString } = webRequire("react-dom/server");
    const { TechLogo } = await import(pathToFileURL(join(root, "dist/react.js")).href);
    const python = renderToString(React.createElement(TechLogo, { tech: "python", variant: "mono" }));
    assert.match(python, /^<span role="img" aria-label="Python"[^>]*mask:url\(&quot;\/logos\/tech\/python-mono\.svg/);
    const js = renderToString(React.createElement(TechLogo, { tech: "javascript", variant: "mono" }));
    assert.match(js, /<img src="\/logos\/tech\/javascript\.svg" alt="JavaScript"/, "no mask that would fill its square");
    assert.doesNotMatch(js, /mask/);
  } finally {
    hooks.deregister();
  }
});

// Svelte: the .svelte files ship as source and the app compiles them. There is no Svelte compiler
// in the repo, so this runs the rules the two files share (dist/svelte/picker.js, plain JS) and
// checks the files are wired the way the React and Vue pickers are.
test("Svelte AddressPicker: shared rules, files and wiring", async () => {
  const p = await import(pathToFileURL(join(root, "dist/svelte/picker.js")).href);
  assert.deepEqual(
    { ...p.LABELS, results: p.LABELS.results(3) },
    { province: "Tỉnh, thành phố", ward: "Phường, xã", provincePlaceholder: "Chọn tỉnh, thành phố", wardPlaceholder: "Chọn phường, xã", noResults: "Không tìm thấy", results: "3 kết quả" },
  );
  assert.equal(p.provinceOptions(book, "quang")[0].label, "Quảng Ninh");
  assert.deepEqual(Object.keys(p.provinceOptions(book, "")[0]), ["key", "label", "item"]);
  const qn = book.province("22");
  assert.deepEqual(p.wardOptions(book, qn, "co to").map((o) => [o.key, o.label]).slice(0, 1), [["07192", "Đặc khu Cô Tô"]]);
  assert.equal(p.wardOptions(book, qn, " ").length, book.wards("22").length, "an empty query lists the province's wards");
  assert.deepEqual(p.wardOptions(book, null, "co to"), [], "no province, no wards");

  const sel = p.chosen(book, { province: "22", ward: "07192" }, true);
  assert.equal(sel.province.name, "Quảng Ninh");
  assert.equal(sel.ward.name, "Cô Tô");
  assert.equal(p.chosen(book, { province: "01", ward: "07192" }, true).ward, null, "a ward of another province is dropped");
  assert.equal(p.chosen(book, { province: "22", ward: "07192" }, false).ward, null, "wards off");
  assert.deepEqual(p.chosen(book, undefined, true), { province: null, ward: null });
  assert.deepEqual(p.withProvince(book.province("01"), sel), { province: "01", ward: null }, "another province drops the ward");
  assert.deepEqual(p.withProvince(qn, sel), { province: "22", ward: "07192" }, "the same province keeps it");
  assert.deepEqual(p.withProvince(null, sel), { province: null, ward: null });
  assert.deepEqual(p.withWard(book.ward("07054"), sel), { province: "22", ward: "07054" });
  assert.deepEqual(p.withWard(null, sel), { province: "22", ward: null });
  assert.equal(p.entriesOf(book, { province: "22", ward: "07192" }).ward.fullName, "Đặc khu Cô Tô");
  assert.notEqual(p.nextId(), p.nextId());

  const index = readFileSync(join(root, "dist/svelte/index.js"), "utf8");
  assert.ok(index.includes('export { default as AddressPicker } from "./AddressPicker.svelte";'));
  const picker = readFileSync(join(root, "dist/svelte/AddressPicker.svelte"), "utf8");
  const field = readFileSync(join(root, "dist/svelte/AddressCombobox.svelte"), "utf8");
  assert.match(picker, /value = \$bindable\(\)/, "Svelte 5 props, value bindable");
  assert.match(picker, /import \* as builtInAddress from "\.\.\/address\.js"/);
  assert.match(picker, /throw new Error\(NO_WARDS\)/);
  assert.match(picker, /role="group"/);
  assert.match(field, /comboboxKey\(event\.key, \{ open, active, count: results\.length, altKey: event\.altKey \}\)/, "the shared keys");
  for (const attr of ['role="combobox"', 'aria-autocomplete="list"', "aria-expanded=", "aria-controls={listId}", "aria-activedescendant=", 'role="listbox"', 'role="option"', "aria-selected=", 'role="status"', 'aria-live="polite"', "<label for={id}>"]) {
    assert.ok(field.includes(attr), `AddressCombobox: ${attr}`);
  }
  const types = readFileSync(join(root, "dist/svelte/index.d.ts"), "utf8");
  assert.match(types, /export declare const AddressPicker: Component<AddressPickerProps, \{\}, "value">;/);
});

// Bundles: an app that imports a logo component gets no ward list. Built with rolldown (Vite's
// bundler) from web/node_modules when the website's packages are installed; skipped otherwise.
// The .svelte files go through a stand-in for the compiler that keeps their script's imports and
// a side effect, which is what decides what the bundle holds.
let rolldown = null;
try { rolldown = createRequire(webRequire.resolve("vite/package.json")).resolve("rolldown"); } catch {}
test("bundles that import only a logo leave the ward list and the other collections out", { skip: !rolldown && "no rolldown in web/node_modules" }, async () => {
  const { rolldown: bundle } = await import(pathToFileURL(rolldown).href);
  const dir = mkdtempSync(join(tmpdir(), "vnlogos-bundle-"));
  try {
    mkdirSync(join(dir, "node_modules"));
    symlinkSync(root, join(dir, "node_modules/vnlogos"), "dir");
    const svelteStub = {
      name: "svelte-stub",
      transform(code, id) {
        if (!id.endsWith(".svelte")) return null;
        const script = code.match(/<script>([\s\S]*?)<\/script>/)?.[1] ?? "";
        const imports = script.match(/^\s*import [^;]+;/gm) ?? [];
        const names = imports.flatMap((line) => {
          const spec = line.replace(/^\s*import\s+/, "").replace(/\s+from\s+.*$/s, "");
          return spec.replace(/[{}]/g, "").split(",").map((s) => s.trim().split(/\s+as\s+/).pop().replace(/^\*\s+as\s+/, "")).filter(Boolean);
        });
        const body = imports.reduce((rest, line) => rest.replace(line, ""), script);
        // A compiled component has top-level side effects too (event delegation): only package.json's
        // "sideEffects": false lets a bundler drop one nobody imports.
        return `import * as $ from "svelte/internal/client";\n$.delegate(["click"]);\n${imports.join("\n")}\nexport default function Component() {\n${body}\nreturn [${names.join(", ")}];\n}\n`;
      },
    };
    const wardCode = /["']?code["']?\s*:\s*["']00004["']/; // Phường Ba Đình in data/wards.json
    // Each logo component, a sign of its full entries in dist/index.js and one of its row in dist/draw.js.
    const kinds = [
      ["BankLogo", /["']?cardsUrl["']?\s*:/, /["']?vcb["']?\s*:\s*\[\s*["']Vietcombank["']/],
      ["BrandTile", /["']?category["']?\s*:\s*["']Convenience["']/, /["']?gs25["']?\s*:\s*\[\s*["']GS25["']/],
      ["DishLogo", /["']?english["']?\s*:\s*["']Beef noodle soup["']/, /["']pho-bo["']\s*:\s*\[\s*["']Ph/],
      ["LineIcon", /["']?oldProvince["']?\s*:/, /["']khue-van-cac["']\s*:\s*["']/],
      ["TechLogo", /["']?categories["']?\s*:\s*\[\s*["']languages["']/, /["']?python["']?\s*:\s*\[\s*["']Python["']/],
    ];
    const build = async (source) => {
      writeFileSync(join(dir, "entry.js"), source);
      const b = await bundle({ input: join(dir, "entry.js"), cwd: dir, external: [/^svelte($|\/)/, /^react($|\/)/, /^vue$/], plugins: [svelteStub], logLevel: "silent" });
      const { output } = await b.generate({ format: "esm" });
      await b.close();
      return output.map((o) => o.code ?? "").join("\n");
    };
    for (const entry of ["vnlogos/svelte", "vnlogos/react", "vnlogos/vue"]) {
      for (const [name, , row] of kinds) {
        const one = await build(`export { ${name} } from "${entry}";\n`);
        assert.ok(!wardCode.test(one), `${entry} { ${name} } has no wards`);
        assert.ok(row.test(one), `${entry} { ${name} } has its rows in dist/draw.js`);
        for (const [other, otherFull, otherRow] of kinds) {
          assert.ok(!otherFull.test(one), `${entry} { ${name} } leaves the full ${other} entries out`);
          if (other !== name) assert.ok(!otherRow.test(one), `${entry} { ${name} } leaves the ${other} rows out`);
        }
      }
      if (entry === "vnlogos/react") {
        const marquee = await build(`export { BankMarquee } from "${entry}";\n`);
        const [, bankFull, bankRow] = kinds.find(([name]) => name === "BankLogo");
        assert.ok(bankRow.test(marquee) && !bankFull.test(marquee), `${entry} { BankMarquee } draws from the bank rows, not the full entries`);
      }
      const withPicker = await build(`export { AddressPicker } from "${entry}";\n`);
      assert.ok(wardCode.test(withPicker), `${entry} { AddressPicker } has them`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

// shadcn: the address-picker registry item (src/shadcn/address-picker.tsx, copied into registry/ by
// scripts/registry.mjs) declares what it imports. Its type check and a render need the shadcn
// components of a real app, so they are not run here.
test("shadcn address-picker: dependencies match its imports", () => {
  const item = read("registry.json").items.find((i) => i.name === "address-picker");
  assert.ok(item, "in registry.json");
  const source = readFileSync(join(root, "src/shadcn/address-picker.tsx"), "utf8");
  assert.equal(readFileSync(join(root, item.files[0].path), "utf8"), source, "registry/ has the current source");
  const uses = [...source.matchAll(/from "@\/components\/ui\/([\w-]+)"/g)].map((m) => m[1]).sort();
  assert.deepEqual(uses, [...item.registryDependencies].sort(), "registryDependencies");
  const packages = [...source.matchAll(/from "((?:@[\w-]+\/)?[\w-]+)[^"]*"/g)].map((m) => m[1]).filter((p) => p !== "react");
  assert.deepEqual([...new Set(packages)].sort(), [...item.dependencies].sort(), "dependencies");
  for (const [, names] of source.matchAll(/import \{([^}]+)\} from "vnlogos\/address"/g)) {
    for (const name of names.split(",").map((s) => s.trim()).filter((s) => s && !s.startsWith("type "))) {
      assert.ok(name in esm, `vnlogos/address exports ${name}`);
    }
  }
});
