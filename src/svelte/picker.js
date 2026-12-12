// What AddressPicker.svelte and AddressCombobox.svelte share, in plain JS (no runes, no "svelte"
// import) so scripts/test-address.mjs can run it without the Svelte compiler. The same rules as the
// pickers in vnlogos/react and vnlogos/vue: keep the three in step.

// Unstyled but usable: the list floats under the field in the system's own colours. Style it
// through class/style on the picker and [role=combobox], [role=listbox], [role=option],
// [aria-selected=true] and [data-active] in CSS.
export const FIELD = "position:relative;display:grid;gap:4px";
export const LIST =
  "position:absolute;top:100%;left:0;right:0;z-index:10;margin:2px 0 0;padding:0;list-style:none;" +
  "max-height:16em;overflow-y:auto;background:Canvas;color:CanvasText;border:1px solid GrayText;border-radius:4px";
export const OPTION = "display:flex;align-items:center;gap:8px;padding:4px 8px;cursor:default";
export const ACTIVE = `${OPTION};background:Highlight;color:HighlightText`;
export const UNSEEN = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap";

export const LABELS = {
  province: "Tỉnh, thành phố",
  ward: "Phường, xã",
  provincePlaceholder: "Chọn tỉnh, thành phố",
  wardPlaceholder: "Chọn phường, xã",
  noResults: "Không tìm thấy",
  results: (n) => `${n} kết quả`,
};

let lastId = 0;
/** A prefix for the fields' ids when the picker is given none. Pass `id` for ids that match after hydration. */
export const nextId = () => `vnl-address-${++lastId}`;

/** The province and ward entries a value names; a ward outside the province is dropped. */
export function chosen(address, value, wards) {
  const current = value || {};
  const province = address.province(current.province ?? null);
  const found = wards && province && current.ward ? address.ward(current.ward) : null;
  return { province, ward: found && found.provinceCode === province.code ? found : null };
}

/** The provinces a query finds, as options. */
export const provinceOptions = (address, query) =>
  address.searchProvinces(query).map((p) => ({ key: p.code, label: p.name, item: p }));

/** The wards of the chosen province a query finds (all of them for an empty query), as options. */
export const wardOptions = (address, province, query) =>
  (province ? (query.trim() ? address.search(query, { province: province.code, limit: 50 }) : address.wards(province.code)) : [])
    .map((w) => ({ key: w.code, label: w.fullName, item: w }));

/** The value after picking province `p` (null clears it): the ward stays only if the province does. */
export const withProvince = (p, { province, ward }) => ({
  province: p ? p.code : null,
  ward: p && province && p.code === province.code ? ward?.code ?? null : null,
});

/** The value after picking ward `w` (null clears it) in the chosen province. */
export const withWard = (w, { province }) => ({ province: province?.code ?? null, ward: w ? w.code : null });

/** The entries `onchange` gets with a value. */
export const entriesOf = (address, value) => ({
  province: address.province(value.province ?? null),
  ward: value.ward ? address.ward(value.ward) : null,
});
