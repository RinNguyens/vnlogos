// Checks for the address data: data/provinces.json (34 provinces after 1/7/2025) and data/wards.json
// (the phường, xã and đặc khu under them). Shared by scripts/build.mjs, which refuses to build on a
// bad list, and scripts/address-import.mjs, which refuses to write one. No dependencies.

export const PROVINCE_TYPES = ["tỉnh", "thành phố"];
export const WARD_TYPES = ["phường", "xã", "đặc khu"];
const REGIONS = ["bac", "trung", "nam"];
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** "Phường", "Thành phố": the type as it starts an official name. */
export const typeTitle = (type) => type.charAt(0).toUpperCase() + type.slice(1);

/** A name as the decree prints it: NFC, trimmed, single spaces, no control characters. */
export function nameProblem(name) {
  if (typeof name !== "string" || !name) return "missing";
  if (name.normalize("NFC") !== name) return "not Unicode NFC";
  if (name !== name.trim() || /\s{2,}/.test(name)) return "stray spaces";
  if (/[\u0000-\u001f\u007f-\u009f]/.test(name)) return "control characters";
  return null;
}

/** Problems with data/provinces.json, given the line icons of data/lines.json. */
export function checkProvinces(data, lines) {
  const errors = [];
  const list = data?.provinces;
  if (!Array.isArray(list)) return ["provinces.json: needs a provinces array"];
  if (list.length !== 34) errors.push(`provinces.json: ${list.length} provinces, 34 since 1/7/2025`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.asOf || "")) errors.push("provinces.json: asOf must be YYYY-MM-DD");
  const codes = new Set(), slugs = new Set();
  const lineById = new Map(lines.map((l) => [l.id, l]));
  for (const p of list) {
    const where = `province ${p.code ?? JSON.stringify(p)}`;
    if (!/^\d{2}$/.test(p.code || "")) errors.push(`${where}: code must be the two-digit code of QĐ 19/2025/QĐ-TTg`);
    if (codes.has(p.code)) errors.push(`${where}: duplicate code`);
    codes.add(p.code);
    if (!ID.test(p.slug || "")) errors.push(`${where}: slug must be kebab-case`);
    if (slugs.has(p.slug)) errors.push(`${where}: duplicate slug`);
    slugs.add(p.slug);
    const bad = nameProblem(p.name);
    if (bad) errors.push(`${where}: name ${bad}`);
    if (!PROVINCE_TYPES.includes(p.type)) errors.push(`${where}: type must be ${PROVINCE_TYPES.join(" or ")}`);
    else if (p.fullName !== `${p.type === "tỉnh" ? "Tỉnh" : "Thành phố"} ${p.name}`) errors.push(`${where}: fullName must be the type and the name`);
    if (!REGIONS.includes(p.region)) errors.push(`${where}: region must be one of ${REGIONS.join(", ")}`);
    if (!Array.isArray(p.mergedFrom) || !p.mergedFrom.length || p.mergedFrom.some((n) => nameProblem(n))) errors.push(`${where}: mergedFrom must list the provinces before 1/7/2025`);
    if (p.aliases !== undefined && (!Array.isArray(p.aliases) || p.aliases.some((n) => nameProblem(n)))) errors.push(`${where}: aliases must be names`);
    if (!/^\d{4}\/NQ-UBTVQH15$/.test(p.wardsResolution || "")) errors.push(`${where}: wardsResolution must be the 2025 NQ-UBTVQH15 on its wards`);
    if (p.icon !== null) {
      const line = lineById.get(p.icon);
      if (!line) errors.push(`${where}: icon ${p.icon} is not in data/lines.json`);
      else if (line.province !== p.slug) errors.push(`${where}: icon ${p.icon} belongs to ${line.province}`);
    }
  }
  // The line icons' provinces are the same 34: a new province id there must be a province here.
  for (const slug of new Set(lines.filter((l) => l.region !== "ca-nuoc").map((l) => l.province))) {
    if (!slugs.has(slug)) errors.push(`lines.json: province ${slug} is not in data/provinces.json`);
  }
  return errors;
}

/**
 * Problems with a ward list. `full` is for the real list (every province has wards, the total is
 * about right); the test fixture is checked without it.
 */
export function checkWards(wards, provinces, { full = true, expectTotal } = {}) {
  const errors = [];
  if (!Array.isArray(wards)) return ["wards must be an array"];
  const byCode = new Map(provinces.map((p) => [p.code, p]));
  const seen = new Set();
  const count = new Map();
  for (const w of wards) {
    const where = `ward ${w.code ?? JSON.stringify(w)}`;
    if (!/^\d{5}$/.test(w.code || "")) errors.push(`${where}: code must be five digits`);
    if (seen.has(w.code)) errors.push(`${where}: duplicate code`);
    seen.add(w.code);
    const bad = nameProblem(w.name);
    if (bad) errors.push(`${where}: name ${bad}`);
    if (!WARD_TYPES.includes(w.type)) errors.push(`${where}: type must be one of ${WARD_TYPES.join(", ")}`);
    else if (typeof w.name === "string" && w.name.startsWith(typeTitle(w.type) + " ")) errors.push(`${where}: name keeps the "${typeTitle(w.type)}" prefix`);
    if (!byCode.has(w.provinceCode)) errors.push(`${where}: unknown provinceCode ${w.provinceCode}`);
    count.set(w.provinceCode, (count.get(w.provinceCode) || 0) + 1);
  }
  if (full) {
    for (const p of provinces) if (!count.get(p.code)) errors.push(`province ${p.code} ${p.name}: no wards`);
    if (expectTotal !== undefined && wards.length !== expectTotal) errors.push(`${wards.length} wards, expected ${expectTotal}`);
  }
  return errors;
}
