// Writes data/wards.json from the official ward list of Cục Thống kê (the General Statistics Office,
// now under the Ministry of Finance): the answer of its DanhMucPhuongXa web service, saved as a file.
//
//   node scripts/address-import.mjs <DanhMucPhuongXa.xml> [--as-of 2026-12-12] [--expect-total 3321]
//                                   [--out data/wards.json] [--dry-run] [--sample]
//
// The file is the SOAP answer of https://danhmuchanhchinh.nso.gov.vn/DMDVHC.asmx, operation
// DanhMucPhuongXa with DenNgay (the date, dd/mm/yyyy) and the other four fields empty, which lists
// every ward in the country on that date. It is an ADO.NET DataSet: an <xs:schema> naming the
// columns, then one <TABLE> per ward:
//   <TABLE diffgr:id="TABLE1" msdata:rowOrder="0">
//     <MaTinh>01</MaTinh> <TenTinh>Thành phố Hà Nội</TenTinh>
//     <MaQuanHuyen>01</MaQuanHuyen> <TenQuanHuyen>Thành phố Hà Nội</TenQuanHuyen>
//                                    (no districts since 1/7/2025: the service repeats the province here,
//                                     as it did on 12/12/2026, its name sometimes stale; empty is fine too,
//                                     a district code other than the province's is not)
//     <MaPhuongXa>00004</MaPhuongXa> <TenPhuongXa>Phường Ba Đình</TenPhuongXa> <LoaiHinh>Phường</LoaiHinh>
//   </TABLE>
// To fetch it (DenNgay = the date wanted; on 12/12/2026 the site's certificate chain did not verify,
// which is why the checks below matter):
//   curl -sS --fail -H 'Content-Type: text/xml; charset=utf-8' \
//     -H 'SOAPAction: "http://tempuri.org/DanhMucPhuongXa"' -o danhmucphuongxa.xml \
//     --data-binary '<?xml version="1.0" encoding="utf-8"?><soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body><DanhMucPhuongXa xmlns="http://tempuri.org/"><DenNgay>12/12/2026</DenNgay><Tinh></Tinh><TenTinh></TenTinh><QuanHuyen></QuanHuyen><TenQuanHuyen></TenQuanHuyen></DanhMucPhuongXa></soap:Body></soap:Envelope>' \
//     https://danhmuchanhchinh.nso.gov.vn/DMDVHC.asmx
// scripts/fixtures/address/ has a hand-made
// sample in the same shape, which scripts/test-address.mjs runs this script on.
//
// Every ward must sit in a province of data/provinces.json under the same code and official name
// (a list from before a province changed type, such as Quảng Ninh on 1/9/2026, fails here: ask for
// a later DenNgay). Codes are five digits and unique, every province has wards, names are trimmed
// to Unicode NFC with the type ("Phường ") taken off, and the total must be --expect-total (3321
// by default, the count since 1/7/2025). Nothing is written when any of that fails. The fixture
// kept in data/wards.json for tests stays as it is. --sample is for the test fixture only: it lets
// provinces go without wards.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { checkWards, typeTitle } from "./address-check.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const COLUMNS = ["MaTinh", "TenTinh", "MaPhuongXa", "TenPhuongXa", "LoaiHinh"];
const TYPES = { "phường": "phường", "xã": "xã", "đặc khu": "đặc khu" };

function usage(message) {
  console.error(`address-import: ${message}\nUsage: node scripts/address-import.mjs <DanhMucPhuongXa.xml> [--as-of YYYY-MM-DD] [--expect-total N] [--out file] [--dry-run] [--sample]`);
  process.exit(2);
}

const args = process.argv.slice(2);
let input, asOf, out = join(root, "data/wards.json"), expectTotal = 3321, dryRun = false, sample = false;
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--as-of") asOf = args[++i];
  else if (a === "--out") out = resolve(args[++i]);
  else if (a === "--expect-total") expectTotal = Number(args[++i]);
  else if (a === "--dry-run") dryRun = true;
  else if (a === "--sample") sample = true;
  else if (a.startsWith("--")) usage(`unknown option ${a}`);
  else if (input) usage("one input file");
  else input = a;
}
if (!input) usage("no input file");
if (asOf !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(asOf)) usage("--as-of must be YYYY-MM-DD");
if (!Number.isInteger(expectTotal) || expectTotal < 1) usage("--expect-total must be a whole number");

const bytes = readFileSync(input);
const xml = bytes.toString("utf8");

/** XML text to a string: the five named entities and numeric ones. */
function unescape(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (_, e) => {
    if (e[0] === "#") return String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
    return { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }[e.toLowerCase()];
  });
}

const errors = [];
if (/<soap:Fault\b|<faultstring>/i.test(xml)) {
  const fault = xml.match(/<faultstring>([\s\S]*?)<\/faultstring>/i)?.[1];
  usage(`the file is a SOAP fault, not a ward list${fault ? `: ${unescape(fault).trim()}` : ""}`);
}
// The schema names the columns; a file without one is checked by its rows alone.
const schema = xml.match(/<xs:element name="TABLE">([\s\S]*?)<\/xs:element>\s*<\/xs:choice>/)?.[1];
if (schema) {
  const named = [...schema.matchAll(/<xs:element name="(\w+)"/g)].map((m) => m[1]);
  const missing = COLUMNS.filter((c) => !named.includes(c));
  if (missing.length) usage(`the schema has no ${missing.join(", ")} column: is this the DanhMucPhuongXa answer?`);
}

const rows = [...xml.matchAll(/<TABLE\b[^>]*>([\s\S]*?)<\/TABLE>/g)].map((m) => {
  const row = {};
  for (const f of m[1].matchAll(/<(\w+)\s*\/>|<(\w+)>([\s\S]*?)<\/\2>/g)) row[f[1] || f[2]] = f[1] ? "" : unescape(f[3]);
  return row;
});
if (!rows.length) usage("no <TABLE> rows: is this the DanhMucPhuongXa answer?");

const provincesData = JSON.parse(readFileSync(join(root, "data/provinces.json"), "utf8"));
const provinces = provincesData.provinces;
const byCode = new Map(provinces.map((p) => [p.code, p]));

let normalised = 0, respaced = 0;
const clean = (s) => {
  const nfc = s.normalize("NFC");
  if (nfc !== s) normalised++;
  const spaced = nfc.replace(/\s+/g, " ").trim();
  if (spaced !== nfc) respaced++;
  return spaced;
};

const wards = [];
for (const [i, row] of rows.entries()) {
  const where = `row ${i + 1} (${row.MaPhuongXa || "no code"})`;
  const missing = COLUMNS.filter((c) => !(c in row));
  if (missing.length) { errors.push(`${where}: no ${missing.join(", ")}`); continue; }
  const code = row.MaPhuongXa.trim();
  const provinceCode = row.MaTinh.trim();
  const p = byCode.get(provinceCode);
  const provinceName = clean(row.TenTinh);
  if (!p) errors.push(`${where}: province code ${provinceCode} (${provinceName}) is not one of the 34 in data/provinces.json`);
  else if (provinceName !== p.fullName) errors.push(`${where}: province ${provinceCode} is "${provinceName}" here and "${p.fullName}" in data/provinces.json (an older list? update one of them)`);
  const district = (row.MaQuanHuyen || "").trim();
  // Only the code counts: on 12/12/2026 the name there still said "Tỉnh Quảng Ninh" for a province
  // that had become a city, so it lags behind TenTinh.
  if (district && district !== provinceCode)
    errors.push(`${where}: has a district (${[district, clean(row.TenQuanHuyen || "")].filter(Boolean).join(" ")}), not its province repeated: a list from before 1/7/2025?`);
  const kind = clean(row.LoaiHinh);
  const type = TYPES[kind.toLowerCase()];
  if (!type) { errors.push(`${where}: unknown type "${kind}" (phường, xã or đặc khu since 1/7/2025)`); continue; }
  const full = clean(row.TenPhuongXa);
  const prefix = `${typeTitle(type)} `;
  if (!full.toLowerCase().startsWith(prefix.toLowerCase())) { errors.push(`${where}: "${full}" does not start with its type "${prefix.trim()}"`); continue; }
  wards.push({ code, name: full.slice(prefix.length).trim(), type, provinceCode });
}
errors.push(...checkWards(wards, provinces, { full: !sample }));
if (wards.length !== expectTotal) errors.push(`${wards.length} wards, expected ${expectTotal} (--expect-total)`);

wards.sort((a, b) => a.provinceCode.localeCompare(b.provinceCode) || a.code.localeCompare(b.code));
const perProvince = provinces.map((p) => {
  const own = wards.filter((w) => w.provinceCode === p.code);
  const n = (t) => own.filter((w) => w.type === t).length;
  return `  ${p.code} ${p.fullName.padEnd(26)} ${String(own.length).padStart(4)}  (${n("phường")} phường, ${n("xã")} xã${n("đặc khu") ? `, ${n("đặc khu")} đặc khu` : ""})`;
});
const totals = Object.values(TYPES).map((t) => `${wards.filter((w) => w.type === t).length} ${t}`).join(", ");
console.log(`${rows.length} rows, ${wards.length} wards: ${totals}\n${perProvince.join("\n")}`);
if (normalised || respaced) console.log(`names: ${normalised} put in Unicode NFC, ${respaced} with spaces tidied`);

if (errors.length) {
  console.error(`address-import: ${errors.length} problem(s), nothing written\n  ` + errors.slice(0, 50).join("\n  ") + (errors.length > 50 ? `\n  … and ${errors.length - 50} more` : ""));
  process.exit(1);
}
if (dryRun) {
  console.log("dry run: nothing written");
  process.exit(0);
}

let existing = {};
try { existing = JSON.parse(readFileSync(out, "utf8")); } catch {}
const sourceFile = relative(process.cwd(), resolve(input)) || input;
const result = {
  asOf: asOf ?? new Date().toISOString().slice(0, 10),
  source: {
    name: "Cục Thống kê, Danh mục đơn vị hành chính Việt Nam (DMDVHC.asmx, DanhMucPhuongXa)",
    url: "https://danhmuchanhchinh.nso.gov.vn/DMDVHC.asmx",
    file: sourceFile.split(/[\\/]/).pop(),
    sha256: createHash("sha256").update(bytes).digest("hex"),
  },
  wards,
  ...(existing.fixture ? { fixture: existing.fixture } : {}),
};
writeFileSync(out, JSON.stringify(result, null, 2) + "\n");
console.log(`wrote ${relative(process.cwd(), out) || out}: ${wards.length} wards as of ${result.asOf}`);
