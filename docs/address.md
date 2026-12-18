# Addresses

The 34 provinces and 3,321 wards since 1 July 2025, a picker, and an HTTP API.

## Addresses · Địa chỉ

Vietnam has had two levels of address since 1 July 2025: 34 provinces and 3,321 wards (phường, xã, đặc khu), no districts. `vnlogos/address` has both lists, dated, and a province → ward picker for React, Vue and Svelte, and for shadcn/ui.

```ts
import { provinces, province, wards, search } from "vnlogos/address";

provinces().length;                    // 34
province("hcm").name;                  // "Hồ Chí Minh" (code, slug, name with or without accents, or alias)
wards("01").length;                    // 126
search("ben thanh", { limit: 1 })[0];  // { code: "26743", name: "Bến Thành", type: "phường", provinceCode: "79", … }
```

```tsx
import { AddressPicker } from "vnlogos/react"; // or vnlogos/vue, with v-model

<AddressPicker onChange={({ province, ward }) => save(province, ward)} />
```

```svelte
<script>
  import { AddressPicker } from "vnlogos/svelte";
  let address = $state({});
</script>

<AddressPicker bind:value={address} />
```

The picker is two accessible comboboxes (arrows, Page Up/Down, Enter, Escape), unstyled, labelled in Vietnamese by default (`labels` changes them). The Svelte one ships as `.svelte` files like the other Svelte components; `onchange(value, { province, ward })` gets the entries too.

With shadcn/ui, add the `address-picker` item instead: the same two fields on shadcn's Popover and Command, styled like the rest of your form, with the same search (it installs `vnlogos` and shadcn's `button`, `command`, `label` and `popover`).

```bash
npx shadcn@latest add RinNguyens/vnlogos/address-picker
```
 The ward list adds about 250 KB and only to bundles that import the address module. Python has the same lookups in `vnlogos.address`.

The list is Cục Thống kê's Danh mục đơn vị hành chính (`DanhMucPhuongXa`, as of 12/12/2026, so it has the 2026 changes such as Quảng Ninh, Bắc Ninh and Đồng Nai becoming cities). `node scripts/address-import.mjs <file> --as-of <date>` rebuilds `data/wards.json` from a new copy, and refuses a list that doesn't add up (the request is at the top of that script).

No npm on a Haravan, Sapo or WordPress shop? The same lists answer over HTTP, CORS open, no key (60 calls a minute per address; the `/api/match` keys get 1,200), every answer dated with `asOf`:

```bash
curl "https://vnlogos.com/api/address?q=ben%20thanh&province=79&limit=10"   # wards by name, accents optional
curl "https://vnlogos.com/api/address/provinces"                            # the 34; /provinces/79/wards, its wards
curl "https://vnlogos.com/api/address/wards/26743"                          # one ward and its province
curl "https://vnlogos.com/api/address/check?province=79&ward=26743"         # {"ok":true,…}, or "ok":false and the reason
```

Codes are strict (two digits for a province, five for a ward) and a bad one gets `400` with the reason. Details in the [docs](https://vnlogos.com/docs/#address-api).

Back to the [README](../README.md).
