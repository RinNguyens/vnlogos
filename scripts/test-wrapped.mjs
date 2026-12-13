// Tests for Sao kê Wrapped (/wrapped/): reading statement exports (web/src/lib/statement.ts and
// xlsx.ts), matching their lines to brands (web/src/lib/match.ts) and summing up the year
// (web/src/lib/wrapped.ts). Run: npm run test:wrapped (Node 22.18 or later: it runs the .ts files
// as they are, with type stripping).
//
// The fixtures in scripts/fixtures/wrapped/ are invented: one made-up year of 27 lines, written in
// the shape each bank's export is described as having. None of them has been checked against a
// real export yet, so each is marked "needs a real export" in NEEDS_REAL below and in the adapter's
// comments. When a real export arrives, replace its fixture with an anonymised copy of the real
// layout and drop it from NEEDS_REAL.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const lib = (f) => import(new URL(`web/src/lib/${f}`, root));
const { parseCsv, decodeText, detect, readRows, parseAmount, parseDate, dateOrder, guessFromValues, columnLabels, ADAPTERS } = await lib("statement.ts");
const { readXlsx } = await lib("xlsx.ts");
const { brandMatcher } = await lib("match.ts");
const { summarize, isGrabRide, lineKey, shortVnd } = await lib("wrapped.ts");

const brands = JSON.parse(readFileSync(new URL("data/brands.json", root), "utf8"));
const match = brandMatcher(Array.isArray(brands) ? brands : brands.brands);
const fixture = (f) => readFileSync(new URL(`scripts/fixtures/wrapped/${f}`, root));
const csv = (f) => parseCsv(decodeText(fixture(f)));

/** Fixtures written from descriptions, not from a real export. */
const NEEDS_REAL = ["vcb.csv", "tcb.csv", "tcb.xlsx", "mb.csv", "acb.csv", "bidv.csv"];

// ---------- Values ----------

test("amounts in every way Vietnamese exports print them", () => {
  const cases = [
    ["1.234.567", 1234567], ["1,234,567", 1234567], ["1,234,567.00", 1234567], ["1.234.567,00", 1234567],
    ["50.000", 50000], ["50,000", 50000], ["-50.000", -50000], ["(50,000)", -50000], ["50.000-", -50000],
    ["+ 1,000,000", 1000000], ["45.000 VND", 45000], ["45,000 đ", 45000], ["12.5", 12.5], ["0", 0], [45000, 45000],
    ["", null], [null, null], ["MBVCB.1234567.CT", null], ["Tổng cộng", null], ["12/03/2026", null],
  ];
  for (const [input, want] of cases) assert.equal(parseAmount(input), want, `parseAmount(${JSON.stringify(input)})`);
});

test("dates: day first, year first, Excel day numbers, and mm/dd only when the values say so", () => {
  assert.equal(parseDate("14/03/2026"), "2026-03-14");
  assert.equal(parseDate("14-03-2026 10:22:31"), "2026-03-14");
  assert.equal(parseDate("03/04/2026"), "2026-04-03");
  assert.equal(parseDate("03/04/2026", "mdy"), "2026-03-04");
  assert.equal(parseDate("2026-03-14"), "2026-03-14");
  assert.equal(parseDate("14.03.26"), "2026-03-14");
  assert.equal(parseDate(46095), "2026-03-14");
  assert.equal(parseDate("31/02/2026"), null);
  assert.equal(parseDate("Tổng cộng"), null);
  assert.equal(parseDate(1250000), null, "an amount is not a day number");
  assert.equal(dateOrder(["03/04/2026", "12/25/2026"]), "mdy");
  assert.equal(dateOrder(["03/04/2026", "25/12/2026"]), "dmy");
  assert.equal(dateOrder(["03/04/2026"]), "dmy");
});

test("CSV: quotes, doubled quotes, line breaks inside quotes, BOM, separator sniffing", () => {
  assert.deepEqual(parseCsv('﻿a,b\r\n"1,5","say ""hi"""\n"x\ny",z'), [["a", "b"], ["1,5", 'say "hi"'], ["x\ny", "z"]]);
  assert.deepEqual(parseCsv("a;b;c\n1;2,5;3\n"), [["a", "b", "c"], ["1", "2,5", "3"]]);
  assert.deepEqual(parseCsv("a\tb\n1\t2"), [["a", "b"], ["1", "2"]]);
});

test("text decoding: UTF-8 with and without BOM, UTF-16 LE", () => {
  const s = "Ngày giao dịch";
  assert.equal(decodeText(new TextEncoder().encode(s)), s);
  const le = new Uint8Array([0xff, 0xfe, ...[...s].flatMap((ch) => [ch.charCodeAt(0) & 255, ch.charCodeAt(0) >> 8])]);
  assert.equal(decodeText(le), s);
});

// ---------- Matching ----------

test("statement lines match the brands people expect", () => {
  const cases = [
    ["POS 4210XXXX1234 GS25 NGUYEN TRAI HCM", "gs25"],
    ["GRAB*GRABFOOD HO CHI MINH VN", "grab"],
    ["SHOPEEPAY*SHOPEE HCM VN", "shopee"],
    ["HIGHLANDS COFFEE-VINCO HA NOI", "highlands"],
    ["MBVCB.1234567.012345.CT tu 0000000000 NGUYEN VAN A toi 0000000001 TRAN THI B", null],
    ["ATM RUT TIEN VCB 1234", null],
  ];
  for (const [line, want] of cases) assert.equal(match(line)?.id ?? null, want, line);
});

test("the web matcher follows the package's notWith rule", () => {
  assert.equal(match("GUARDIAN VN HCM")?.id, "guardian");
  assert.notEqual(match("THE GUARDIAN NEWS MEDIA")?.id, "guardian");
});

test("Grab rides leave out GrabFood, GrabMart and GrabExpress", () => {
  assert.ok(isGrabRide("GRABCAR HCM VN"));
  assert.ok(isGrabRide("GRAB* A-8KZ2QW3 SINGAPORE SG"));
  assert.ok(!isGrabRide("GRAB*GRABFOOD HO CHI MINH VN"));
  assert.ok(!isGrabRide("GRAB MART HCM"));
  assert.ok(!isGrabRide("GRABEXPRESS HN"));
});

test("unmatched lines group without their numbers", () => {
  assert.equal(lineKey("MBVCB.1234567.012345.CT tu 0000000000 NGUYEN VAN A"), lineKey("MBVCB.7654321.054321.CT tu 0000000009 NGUYEN VAN A"));
  assert.notEqual(lineKey("ATM RUT TIEN VCB 1234"), lineKey("MBVCB.1.CT tu 0"));
});

// ---------- Fixtures: every format, the same invented year ----------

// The year in every fixture: 27 lines, one in December 2025, two coming in, 24 going out in 2026.
const YEAR = {
  year: 2026, years: [2026, 2025], count: 24, spent: 9209000, matched: 21,
  top: ["vietjet", "tiki", "shopee", "grab", "netflix"], cups: 6, grabRides: 3, biggestMonth: 8, unmatched: 3,
};

function checkYear(txns, label) {
  assert.equal(txns.length, 27, `${label}: lines read`);
  assert.equal(txns.filter((t) => t.dir === "in").length, 2, `${label}: lines coming in`);
  const y = summarize(txns, match);
  assert.equal(y.year, YEAR.year, `${label}: year`);
  assert.deepEqual(y.years, YEAR.years, `${label}: years`);
  assert.equal(y.count, YEAR.count, `${label}: payments`);
  assert.equal(y.spent, YEAR.spent, `${label}: spent`);
  assert.equal(y.matched, YEAR.matched, `${label}: matched`);
  assert.deepEqual(y.brands.slice(0, 5).map((b) => b.key.id), YEAR.top, `${label}: top brands`);
  assert.equal(y.brands.find((b) => b.key.id === "grab").count, 4, `${label}: Grab payments`);
  assert.equal(y.cups, YEAR.cups, `${label}: cups`);
  assert.equal(y.grabRides, YEAR.grabRides, `${label}: Grab rides`);
  assert.equal(y.biggestMonth, YEAR.biggestMonth, `${label}: biggest month`);
  assert.equal(y.unmatched.count, YEAR.unmatched, `${label}: unmatched`);
  assert.equal(y.categories[0].key, "Fuel & travel", `${label}: top category`);
  return y;
}

const CSVS = [
  ["vcb.csv", "vcb", "header"],
  ["tcb.csv", "tcb", "header"],
  ["mb.csv", "mbb", "header"],
  ["acb.csv", "acb", "header"],
  ["bidv.csv", "bidv", "header"],
  ["generic-signed.csv", "generic", "header"],
  ["pasted.tsv", "generic", "values"],
];
for (const [file, adapter, by] of CSVS) {
  test(`${file}${NEEDS_REAL.includes(file) ? " (needs a real export)" : ""}: ${adapter}, columns by ${by}`, () => {
    const table = csv(file);
    const d = detect(table, file.startsWith("pasted") ? "" : `statement-${file}`);
    assert.equal(d.adapter.id, adapter);
    assert.equal(d.by, by);
    checkYear(readRows(table, d.columns).txns, file);
  });
}

test("tcb.xlsx (needs a real export): date cells, numbers, merged bilingual headers", async () => {
  const table = await readXlsx(fixture("tcb.xlsx"));
  assert.equal(table[0][0], "TECHCOMBANK");
  const d = detect(table, "tcb.xlsx");
  assert.equal(d.adapter.id, "tcb");
  assert.equal(d.by, "header");
  const { txns, skipped } = readRows(table, d.columns);
  assert.equal(skipped, 1, "the total line");
  assert.equal(txns[0].date, "2025-12-28");
  checkYear(txns, "tcb.xlsx");
});

test("the file name names the bank when the export has no title block", () => {
  const table = csv("generic-signed.csv");
  assert.equal(detect(table, "Techcombank_2026.csv").adapter.id, "tcb");
  assert.equal(detect(table, "").adapter.id, "generic");
});

test("debit and credit filled in turn are found from the values alone", () => {
  const c = guessFromValues(csv("pasted.tsv"));
  assert.deepEqual([c.header, c.date, c.text, c.debit, c.credit], [-1, 0, 1, 2, 3]);
});

test("a person's own column choice wins over the guess", () => {
  const table = csv("generic-signed.csv");
  const d = detect(table, "");
  // Reading the balance as the amount gives nonsense, but it is the person's call. Balances carry
  // no minus sign, so the column reads as payments going out.
  const r = readRows(table, { ...d.columns, amount: 3 });
  assert.equal(r.txns.length, 27);
  assert.equal(r.txns.every((t) => t.dir === "out"), true);
});

test("one amount column with no minus sign is money going out; with one, the sign says which way", () => {
  const rows = parseCsv("14/03/2026\tPOS GS25 NGUYEN TRAI HCM\t45.000\n15/03/2026\tGRAB* A-1 HCM\t62.000");
  const c = guessFromValues(rows);
  assert.equal(c.amount, 2);
  assert.deepEqual(readRows(rows, c).txns.map((t) => [t.amount, t.dir]), [[45000, "out"], [62000, "out"]]);
  const signed = parseCsv("14/03/2026\tPOS GS25\t-45.000\n15/03/2026\tLUONG THANG 3\t15.000.000");
  assert.deepEqual(readRows(signed, guessFromValues(signed)).txns.map((t) => t.dir), ["out", "in"]);
});

test("debit or credit alone, the other column not picked, still reads its lines", () => {
  const table = csv("pasted.tsv");
  const c = guessFromValues(table);
  const debits = readRows(table, { ...c, credit: -1 }).txns;
  assert.equal(debits.length, 25, "the lines going out");
  assert.equal(debits.every((t) => t.dir === "out"), true);
  const credits = readRows(table, { ...c, debit: -1 }).txns;
  assert.equal(credits.length, 2, "the lines coming in");
  assert.equal(credits.every((t) => t.dir === "in"), true);
});

test("a long statement: no call-stack overflow guessing its columns", () => {
  const table = Array.from({ length: 200_000 }, (_, i) => [`0${(i % 9) + 1}/03/2026`, `POS SHOP ${i}`, "45.000"]);
  assert.equal(guessFromValues(table).amount, 2);
});

/** An .xlsx (a ZIP, stored without compression) holding the given XML files. */
function xlsx(files) {
  const enc = new TextEncoder(), parts = [], dir = [];
  let at = 0;
  for (const [name, text] of Object.entries(files)) {
    const n = enc.encode(name), d = enc.encode(text);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true); local.setUint32(18, d.length, true); local.setUint32(22, d.length, true); local.setUint16(26, n.length, true);
    const central = new DataView(new ArrayBuffer(46));
    central.setUint32(0, 0x02014b50, true); central.setUint32(20, d.length, true); central.setUint32(24, d.length, true); central.setUint16(28, n.length, true); central.setUint32(42, at, true);
    parts.push(new Uint8Array(local.buffer), n, d);
    dir.push(new Uint8Array(central.buffer), n);
    at += 30 + n.length + d.length;
  }
  const size = dir.reduce((s, b) => s + b.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, dir.length / 2, true); end.setUint16(10, dir.length / 2, true); end.setUint32(12, size, true); end.setUint32(16, at, true);
  const all = [...parts, ...dir, new Uint8Array(end.buffer)];
  const out = new Uint8Array(all.reduce((s, b) => s + b.length, 0));
  let p = 0;
  for (const b of all) { out.set(b, p); p += b.length; }
  return out;
}
const sheet = (rows) => xlsx({ "xl/worksheets/sheet1.xml": `<worksheet><sheetData>${rows}</sheetData></worksheet>` });

test("xlsx: cells without an r attribute follow each other along the row", async () => {
  const t = await readXlsx(sheet(`<row><c t="inlineStr"><is><t>a</t></is></c><c><v>2</v></c><c t="inlineStr"><is><t>c</t></is></c></row>` +
    `<row><c r="B2"><v>5</v></c><c><v>6</v></c></row>`));
  assert.deepEqual(t, [["a", 2, "c"], [null, 5, 6]]);
});

test("xlsx: a character reference past U+10FFFF reads as U+FFFD instead of throwing", async () => {
  const t = await readXlsx(sheet(`<row><c r="A1" t="inlineStr"><is><t>&#x110000;&#65;&#x1F600;</t></is></c></row>`));
  assert.deepEqual(t, [["\ufffdA😀"]]);
});

test("column labels show letters and header names", () => {
  const table = csv("vcb.csv");
  const labels = columnLabels(table, detect(table).columns.header);
  assert.equal(labels[1], "B · Ngày giao dịch");
  assert.equal(labels[6], "G · Mô tả");
});

test("every adapter is marked until a real export has been run through it", () => {
  for (const a of ADAPTERS) assert.equal(a.needsRealExport, true, `${a.id}: drop the mark only with a real export's fixture`);
});

test("short amounts for the card", () => {
  assert.equal(shortVnd(12_340_000, true), "12,3 tr");
  assert.equal(shortVnd(12_340_000, false), "12.3M");
  assert.equal(shortVnd(1_500_000_000, false), "1.5B");
  assert.equal(shortVnd(980_000, false), "980k");
});
