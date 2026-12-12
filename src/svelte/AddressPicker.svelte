<!--
  Province then ward, for Vietnamese addresses since 1/7/2025 (no districts). Type to search, any
  accents; arrow keys, Enter and Escape as in any combobox. `value` is codes: { province: "01",
  ward: "00004" }, bindable; `onchange(value, { province, ward })` also gets the entries.
  `wards={false}` asks for the province only. A picker with wards throws while its address book
  has none: pass `address={createAddress({ provinces, wards })}` from vnlogos/address for your own.
  <AddressPicker bind:value={address} />  ·  <AddressPicker wards={false} icons />
-->
<script>
  import * as builtInAddress from "../address.js";
  import { NO_WARDS } from "../address.js";
  import AddressCombobox from "./AddressCombobox.svelte";
  import LineIcon from "./LineIcon.svelte";
  import { LABELS, chosen, entriesOf, nextId, provinceOptions, wardOptions, withProvince, withWard } from "./picker.js";

  let {
    value = $bindable(),
    onchange,
    address = builtInAddress,
    wards = true,
    icons = false,
    labels: own,
    disabled = false,
    id,
    baseUrl,
    style,
    ...rest
  } = $props();
  const autoId = nextId();
  const book = $derived.by(() => {
    if (wards && !address.hasWards) throw new Error(NO_WARDS);
    return address;
  });
  const base = $derived(id || autoId);
  const labels = $derived({ ...LABELS, ...own });
  const sel = $derived(chosen(book, value, wards));

  function set(next) {
    value = next;
    onchange?.(next, entriesOf(book, next));
  }
</script>

{#snippet provinceIcon(p)}
  {#if p.icon}
    <LineIcon icon={p.icon} size={16} {baseUrl} role="presentation" aria-hidden="true" aria-label={undefined} />
  {:else}
    <span style="width:16px;flex:none"></span>
  {/if}
{/snippet}

<div
  role="group"
  aria-label={wards ? `${labels.province}, ${labels.ward}` : labels.province}
  {...rest}
  style={style ? `display:grid;gap:12px;${style}` : "display:grid;gap:12px"}
>
  <AddressCombobox
    id={`${base}-province`}
    label={labels.province}
    placeholder={labels.provincePlaceholder}
    {disabled}
    {labels}
    selected={sel.province ? { key: sel.province.code, label: sel.province.name } : null}
    find={(q) => provinceOptions(book, q)}
    onselect={(p) => set(withProvince(p, sel))}
    icon={icons ? provinceIcon : null}
  />
  {#if wards}
    <AddressCombobox
      id={`${base}-ward`}
      label={labels.ward}
      placeholder={labels.wardPlaceholder}
      disabled={disabled || !sel.province}
      {labels}
      selected={sel.ward ? { key: sel.ward.code, label: sel.ward.fullName } : null}
      find={(q) => wardOptions(book, sel.province, q)}
      onselect={(w) => set(withWard(w, sel))}
    />
  {/if}
</div>
