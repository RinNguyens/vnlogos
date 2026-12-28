import { defineComponent, h, inject, nextTick, provide, ref } from "vue";
import { logoUrl } from "./index.js";
import { drawBank, drawBrand, drawDish, drawFlag, drawLine, drawTech } from "./draw.js";
import * as builtInAddress from "./address.js";
import { NO_WARDS, comboboxKey } from "./address.js";

// The same components as vnlogos/react, written as Vue 3 render functions so they need no
// compiler. Attributes and listeners that are not props fall through to the root element;
// `class` and `style` merge with the component's own.

const BaseUrl = Symbol("vnlogos-base-url");
const px = (n) => (typeof n === "number" ? `${n}px` : n);

/** An id looked up with `get`, or an entry passed in directly; anything else is null. */
function resolve(value, get) {
  if (typeof value === "string") return get(value) || null;
  return value && typeof value === "object" && typeof value.id === "string" ? value : null;
}

/** CSS url() with the URL quoted and escaped, so a `"` in `src` cannot end it. */
function cssUrl(url) {
  return `url(${JSON.stringify(String(url))})`;
}

function useBase(props) {
  const base = inject(BaseUrl, null);
  return () => props.baseUrl || (base ? base() : "/logos");
}

const common = {
  /** Logo URL to use instead of baseUrl + file (an imported asset or a data URI). */
  src: String,
  baseUrl: String,
};

/** Where the logo files are served from. Default "/logos" (see `npx vnlogos copy`). */
export const LogoProvider = /* @__PURE__ */ defineComponent({
  name: "LogoProvider",
  props: { baseUrl: { type: String, required: true } },
  setup(props, { slots }) {
    // A getter, so a changed baseUrl reaches components already on the page.
    provide(BaseUrl, () => props.baseUrl);
    return () => slots.default?.();
  },
});

/** `app.use(vnlogos, { baseUrl: "/logos" })` sets the base URL for the whole app. */
export const vnlogos = {
  install(app, options = {}) {
    if (options.baseUrl) app.provide(BaseUrl, () => options.baseUrl);
  },
};

/**
 * Square brand tile: the brand's logo on its colour, or its short mark when there is no
 * logo or it fails to load.
 * <BrandTile brand="gs25" :size="44" />
 */
export const BrandTile = /* @__PURE__ */ defineComponent({
  name: "BrandTile",
  props: { brand: { type: [String, Object], required: true }, size: { type: Number, default: 44 }, radius: Number, ...common },
  setup(props) {
    const base = useBase(props);
    // The URL that failed to load; a new URL (another brand, another baseUrl) gets a fresh try.
    const failed = ref(null);
    return () => {
      const entry = resolve(props.brand, drawBrand);
      if (!entry) return null;
      const size = props.size;
      const url = props.src || logoUrl(entry, base());
      const style = {
        width: px(size),
        height: px(size),
        borderRadius: px(props.radius ?? Math.round(size * 0.24)),
        background: entry.background,
        color: entry.foreground,
        overflow: "hidden",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none",
        boxShadow: darkColour(entry.background) ? "inset 0 0 0 1px rgba(255,255,255,0.14)" : undefined,
        fontWeight: 700,
        fontSize: px(Math.round(size * (String(entry.mark || "").length > 2 ? 0.28 : 0.4))),
        fontFamily: "system-ui, -apple-system, sans-serif",
        letterSpacing: "-0.02em",
      };
      const child =
        url && failed.value !== url
          ? h("img", {
              src: url,
              alt: "",
              width: size,
              height: size,
              draggable: "false",
              onError: () => (failed.value = url),
              style: { width: "100%", height: "100%", objectFit: "cover", display: "block" },
            })
          : entry.mark;
      return h("span", { role: "img", "aria-label": entry.name, title: entry.name, style }, [child]);
    };
  },
});

/**
 * A brand's full logo with its name (`brand.wordmark`) at a fixed height. A brand without one
 * shows its square tile; when the file fails to load, its name.
 * <BrandLogo brand="honda" :height="24" />
 */
export const BrandLogo = /* @__PURE__ */ defineComponent({
  name: "BrandLogo",
  props: { brand: { type: [String, Object], required: true }, height: { type: Number, default: 24 }, width: Number, alt: String, ...common },
  setup(props) {
    const base = useBase(props);
    const failed = ref(null);
    return () => {
      const entry = resolve(props.brand, drawBrand);
      if (!entry) return null;
      const height = props.height;
      const url = props.src || logoUrl(entry, base(), "wordmark");
      if (!url || failed.value === url) {
        return h("span", { style: { fontWeight: 700, fontSize: px(Math.round(height * 0.7)), lineHeight: px(height) } }, entry.name);
      }
      const tile = !props.src && !entry.wordmark;
      return h("img", {
        src: url,
        alt: props.alt ?? entry.name,
        height,
        draggable: "false",
        onError: () => (failed.value = url),
        style: { height: px(height), width: props.width ? px(props.width) : tile ? px(height) : "auto", display: "inline-block" },
      });
    };
  },
});

/**
 * Bank wordmark at a fixed height. `variant="mono"` draws it in one colour (the text
 * colour, or `color`) through the bank's mask file. Banks without a logo file show the name.
 * `variant="round"` draws the round icon, `height` × `height`.
 * <BankLogo bank="vcb" :height="24" />  ·  <BankLogo bank="hsbc" variant="mono" color="#fff" />  ·  <BankLogo bank="tcb" variant="round" :height="40" />
 */
export const BankLogo = /* @__PURE__ */ defineComponent({
  name: "BankLogo",
  props: {
    bank: { type: [String, Object], required: true },
    height: { type: Number, default: 24 },
    width: Number,
    variant: { type: String, default: "color" },
    color: String,
    alt: String,
    ...common,
  },
  setup(props) {
    const base = useBase(props);
    const failed = ref(null);
    return () => {
      const entry = resolve(props.bank, drawBank);
      if (!entry) return null;
      const height = props.height;
      if (props.variant === "mono" && entry.oneColour) {
        const file = entry.logos.mono || entry.logos.color;
        const mask = `${cssUrl(props.src || logoUrl(entry, base(), "mono"))} center / contain no-repeat`;
        const ratio = file.width && file.height ? file.width / file.height : 4;
        return h("span", {
          role: "img",
          "aria-label": props.alt ?? entry.name,
          style: { display: "inline-block", height: px(height), width: px(props.width ?? Math.round(height * ratio)), backgroundColor: props.color || "currentColor", "-webkit-mask": mask, mask },
        });
      }
      const round = props.variant === "round" && Boolean(props.src || entry.logos.round);
      const url = props.src || logoUrl(entry, base(), round ? "round" : "color");
      if (!url || failed.value === url) {
        return h("span", { style: { fontWeight: 700, fontSize: px(Math.round(height * 0.7)), lineHeight: px(height), color: entry.color } }, entry.name);
      }
      return h("img", {
        src: url,
        alt: props.alt ?? entry.name,
        height,
        draggable: "false",
        onError: () => (failed.value = url),
        style: { height: px(height), width: props.width ? px(props.width) : round ? px(height) : "auto", display: "inline-block" },
      });
    };
  },
});

/**
 * Vietnamese dish, square. `variant="icon"` is the drawing (add `tile` to set it on its
 * region's colour); `variant="seal"` is the round stamp with the dish's name.
 * <DishLogo dish="pho-bo" :size="48" />  ·  <DishLogo dish="bun-bo-hue" variant="seal" :size="96" />
 */
export const DishLogo = /* @__PURE__ */ defineComponent({
  name: "DishLogo",
  props: {
    dish: { type: [String, Object], required: true },
    size: { type: Number, default: 48 },
    variant: { type: String, default: "icon" },
    tile: { type: Boolean, default: false },
    alt: String,
    ...common,
  },
  setup(props) {
    const base = useBase(props);
    return () => {
      const entry = resolve(props.dish, drawDish);
      if (!entry) return null;
      const size = props.size;
      const onTile = props.tile && props.variant !== "seal";
      return h("img", {
        src: props.src || logoUrl(entry, base(), props.variant),
        alt: props.alt ?? entry.name,
        width: size,
        height: size,
        draggable: "false",
        style: {
          width: px(size),
          height: px(size),
          display: "inline-block",
          ...(onTile ? { background: entry.background, borderRadius: px(Math.round(size * 0.24)) } : null),
        },
      });
    };
  },
});

/**
 * Line icon of a place or a piece of culture, 24 × 24, in one colour (the text colour, or
 * `color`) through a CSS mask.
 * <LineIcon icon="khue-van-cac" />  ·  <LineIcon icon="cho-noi-cai-rang" :size="32" color="#A8541F" />
 */
export const LineIcon = /* @__PURE__ */ defineComponent({
  name: "LineIcon",
  props: { icon: { type: [String, Object], required: true }, size: { type: Number, default: 24 }, color: String, ...common },
  setup(props) {
    const base = useBase(props);
    return () => {
      const entry = resolve(props.icon, drawLine);
      if (!entry) return null;
      const mask = `${cssUrl(props.src || logoUrl(entry, base()))} center / contain no-repeat`;
      return h("span", {
        role: "img",
        "aria-label": entry.name,
        style: { display: "inline-block", width: px(props.size), height: px(props.size), flex: "none", backgroundColor: props.color || "currentColor", "-webkit-mask": mask, mask },
      });
    };
  },
});

/**
 * Tech logo: a programming language, framework, cloud or dev tool. `variant="icon"` (default) is
 * the colour SVG, `"dark"` the version for dark backgrounds, `"mono"` one colour (the text colour,
 * or `color`) through a CSS mask. A logo with no one-colour file (javascript, php, zod…) shows its
 * colour icon instead: masking that would fill its whole outline.
 * <TechLogo tech="python" :size="32" />  ·  <TechLogo tech="github" variant="mono" color="#fff" />
 */
export const TechLogo = /* @__PURE__ */ defineComponent({
  name: "TechLogo",
  props: {
    tech: { type: [String, Object], required: true },
    size: { type: Number, default: 48 },
    variant: { type: String, default: "icon" },
    color: String,
    alt: String,
    ...common,
  },
  setup(props) {
    const base = useBase(props);
    return () => {
      const entry = resolve(props.tech, drawTech);
      if (!entry) return null;
      const size = px(props.size);
      const url = props.src || logoUrl(entry, base(), props.variant);
      // No one-colour file: the colour icon, since a mask of it would be a filled outline.
      if (props.variant === "mono" && (props.src || entry.logos.mono)) {
        const mask = `${cssUrl(url)} center / contain no-repeat`;
        return h("span", {
          role: "img",
          "aria-label": props.alt ?? entry.name,
          style: { display: "inline-block", width: size, height: size, flex: "none", backgroundColor: props.color || "currentColor", "-webkit-mask": mask, mask },
        });
      }
      return h("img", {
        src: url,
        alt: props.alt ?? entry.name,
        width: props.size,
        height: props.size,
        draggable: "false",
        style: { width: size, height: size, display: "inline-block", objectFit: "contain" },
      });
    };
  },
});

// ---------- Address picker ----------

// Unstyled but usable, as in vnlogos/react: the list floats under the field in the system's colours.
const FIELD = { position: "relative", display: "grid", gap: "4px" };
const LIST = {
  position: "absolute", top: "100%", left: 0, right: 0, zIndex: 10, margin: "2px 0 0", padding: 0, listStyle: "none",
  maxHeight: "16em", overflowY: "auto", background: "Canvas", color: "CanvasText", border: "1px solid GrayText", borderRadius: "4px",
};
const OPTION = { display: "flex", alignItems: "center", gap: "8px", padding: "4px 8px", cursor: "default" };
const ACTIVE = { background: "Highlight", color: "HighlightText" };
const UNSEEN = { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };
const LABELS = {
  province: "Tỉnh, thành phố",
  ward: "Phường, xã",
  provincePlaceholder: "Chọn tỉnh, thành phố",
  wardPlaceholder: "Chọn phường, xã",
  noResults: "Không tìm thấy",
  results: (n) => `${n} kết quả`,
};
let lastId = 0;

/** A text field with a list of options under it (WAI-ARIA combobox, list autocomplete). */
const Combobox = /* @__PURE__ */ defineComponent({
  name: "VnlCombobox",
  props: {
    id: { type: String, required: true },
    label: String,
    placeholder: String,
    disabled: Boolean,
    selected: Object,
    find: { type: Function, required: true },
    icon: Function,
    labels: { type: Object, required: true },
  },
  emits: ["select"],
  setup(props, { emit }) {
    const query = ref(null);
    const open = ref(false);
    const active = ref(-1);
    const optionId = (i) => `${props.id}-option-${i}`;
    const show = (i) => {
      active.value = i;
      if (i >= 0 && typeof document !== "undefined") nextTick(() => document.getElementById(optionId(i))?.scrollIntoView?.({ block: "nearest" }));
    };
    const close = () => { open.value = false; active.value = -1; };
    const choose = (option) => { query.value = null; close(); emit("select", option.item); };
    return () => {
      const results = props.disabled ? [] : props.find(query.value ?? "");
      const shown = open.value ? results : [];
      const listId = `${props.id}-list`;
      const onKeydown = (event) => {
        const r = comboboxKey(event.key, { open: open.value, active: active.value, count: results.length, altKey: event.altKey });
        if (!r) return;
        if (r.prevent) event.preventDefault();
        if (r.choose !== undefined) return choose(results[r.choose]);
        if (r.clear) { query.value = null; return; }
        if (r.open !== undefined) open.value = r.open;
        if (r.active !== undefined) show(r.active);
      };
      return h("div", { style: FIELD }, [
        h("label", { for: props.id }, props.label),
        h("input", {
          id: props.id, type: "text", role: "combobox", autocomplete: "off", spellcheck: "false", disabled: props.disabled, placeholder: props.placeholder,
          "aria-autocomplete": "list", "aria-expanded": String(open.value && shown.length > 0), "aria-controls": listId,
          "aria-activedescendant": open.value && active.value >= 0 ? optionId(active.value) : undefined,
          value: query.value ?? (props.selected ? props.selected.label : ""),
          onInput: (event) => { query.value = event.target.value; open.value = true; active.value = event.target.value.trim() ? 0 : -1; },
          onClick: () => { open.value = true; },
          onKeydown,
          onBlur: () => {
            if (query.value !== null && !query.value.trim() && props.selected) emit("select", null);
            query.value = null;
            close();
          },
          style: { font: "inherit" },
        }),
        h(
          "ul",
          { id: listId, role: "listbox", "aria-label": props.label, hidden: !shown.length, style: LIST },
          shown.map((option, i) =>
            h(
              "li",
              {
                key: option.key, id: optionId(i), role: "option", "aria-selected": String(props.selected?.key === option.key), "data-active": i === active.value ? "" : undefined,
                onMousedown: (event) => event.preventDefault(),
                onMousemove: () => { if (i !== active.value) active.value = i; },
                onClick: () => choose(option),
                style: i === active.value ? { ...OPTION, ...ACTIVE } : OPTION,
              },
              [props.icon ? props.icon(option.item) : null, option.label],
            ),
          ),
        ),
        h("span", { role: "status", "aria-live": "polite", style: UNSEEN }, open.value ? (shown.length ? props.labels.results(shown.length) : props.labels.noResults) : ""),
      ]);
    };
  },
});

/**
 * Province then ward, for Vietnamese addresses since 1/7/2025 (no districts). Type to search, any
 * accents; arrow keys, Enter and Escape as in any combobox. `v-model` is codes: { province: "01",
 * ward: "00004" }; `@change(value, { province, ward })` also gets the entries. `:wards="false"` asks
 * for the province only. Until the package ships the official ward list, a picker with wards throws:
 * pass `:address="createAddress({ provinces, wards })"` from vnlogos/address with a list of your own.
 * <AddressPicker v-model="address" />  ·  <AddressPicker :wards="false" icons />
 */
// Marked pure so a bundle without the picker drops it, and the ward list with it.
export const AddressPicker = /* @__PURE__ */ defineComponent({
  name: "AddressPicker",
  props: {
    modelValue: { type: Object, default: undefined },
    address: { type: Object, default: () => builtInAddress },
    wards: { type: Boolean, default: true },
    icons: { type: Boolean, default: false },
    labels: Object,
    disabled: Boolean,
    id: String,
    baseUrl: String,
  },
  emits: ["update:modelValue", "change"],
  setup(props, { emit }) {
    const inner = ref({});
    const autoId = `vnl-address-${++lastId}`;
    return () => {
      const address = props.address;
      if (props.wards && !address.hasWards) throw new Error(NO_WARDS);
      const base = props.id || autoId;
      const labels = { ...LABELS, ...props.labels };
      const current = (props.modelValue !== undefined ? props.modelValue : inner.value) || {};
      const province = address.province(current.province ?? null);
      const found = props.wards && province && current.ward ? address.ward(current.ward) : null;
      const ward = found && found.provinceCode === province.code ? found : null;
      const set = (next) => {
        inner.value = next;
        emit("update:modelValue", next);
        emit("change", next, { province: address.province(next.province ?? null), ward: next.ward ? address.ward(next.ward) : null });
      };
      return h("div", { role: "group", "aria-label": props.wards ? `${labels.province}, ${labels.ward}` : labels.province, style: { display: "grid", gap: "12px" } }, [
        h(Combobox, {
          id: `${base}-province`, label: labels.province, placeholder: labels.provincePlaceholder, disabled: props.disabled, labels,
          selected: province ? { key: province.code, label: province.name } : undefined,
          find: (q) => address.searchProvinces(q).map((p) => ({ key: p.code, label: p.name, item: p })),
          onSelect: (p) => set({ province: p ? p.code : null, ward: p && province && p.code === province.code ? ward?.code ?? null : null }),
          icon: props.icons
            ? (p) => (p.icon ? h(LineIcon, { icon: p.icon, size: 16, baseUrl: props.baseUrl, "aria-hidden": "true", role: "presentation" }) : h("span", { style: { width: "16px", flex: "none" } }))
            : undefined,
        }),
        props.wards
          ? h(Combobox, {
              id: `${base}-ward`, label: labels.ward, placeholder: labels.wardPlaceholder, disabled: props.disabled || !province, labels,
              selected: ward ? { key: ward.code, label: ward.fullName } : undefined,
              find: (q) => (province ? (q.trim() ? address.search(q, { province: province.code, limit: 50 }) : address.wards(province.code)) : [])
                .map((w) => ({ key: w.code, label: w.fullName, item: w })),
              onSelect: (w) => set({ province: province?.code ?? null, ward: w ? w.code : null }),
            })
          : null,
      ]);
    };
  },
});

function darkColour(hex) {
  if (typeof hex !== "string") return false;
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.16;
}

/**
 * Flag of a country, a territory or a region: 4:3, `variant="square"` or `variant="round"`. `flag`
 * is the ISO code in lower case or the id.
 * <FlagIcon flag="vn" :height="20" />  ·  <FlagIcon flag="jp" variant="round" :height="32" />
 */
export const FlagIcon = /* @__PURE__ */ defineComponent({
  name: "FlagIcon",
  props: {
    flag: { type: [String, Object], required: true },
    height: { type: Number, default: 24 },
    variant: { type: String, default: "icon" },
    alt: String,
    ...common,
  },
  setup(props) {
    const base = useBase(props);
    return () => {
      const entry = resolve(props.flag, drawFlag);
      if (!entry) return null;
      const height = props.height, width = props.variant === "icon" ? Math.round((height * 4) / 3) : height;
      return h("img", {
        src: props.src || logoUrl(entry, base(), props.variant),
        alt: props.alt ?? entry.name,
        width,
        height,
        draggable: "false",
        style: { width: px(width), height: px(height), display: "inline-block" },
      });
    };
  },
});
