import { createContext, createElement, useContext, useEffect, useRef, useState } from "react";
import * as React from "react";
import { logoUrl } from "./index.js";
import { drawBank, drawBanks, drawBrand, drawDish, drawFlag, drawLine, drawTech } from "./draw.js";
import * as builtInAddress from "./address.js";
import { NO_WARDS, comboboxKey } from "./address.js";

const BaseUrl = createContext("/logos");

/** An id looked up with `get`, or an entry passed in directly; anything else is null. */
function resolve(value, get) {
  if (typeof value === "string") return get(value) || null;
  return value && typeof value === "object" && typeof value.id === "string" ? value : null;
}

/** CSS url() with the URL quoted and escaped, so a `"` in `src` cannot end it. */
function cssUrl(url) {
  return `url(${JSON.stringify(String(url))})`;
}

/** Drops props that only mean something on an <img> before they reach a <span>. */
function spanProps({ alt, loading, decoding, crossOrigin, referrerPolicy, srcSet, sizes, fetchPriority, onError, onLoad, ...rest }) {
  return rest;
}

/** Where the logo files are served from. Default "/logos" (see `npx vnlogos copy`). */
export function LogoProvider({ baseUrl, children }) {
  return createElement(BaseUrl.Provider, { value: baseUrl }, children);
}

/**
 * Square brand tile, as in the app: the brand's logo on its colour, or its short mark
 * when there is no logo or it fails to load.
 * <BrandTile brand="gs25" size={44} />  ·  <BrandTile brand="gs25" src={importedUrl} />
 */
export function BrandTile({ brand, size = 44, radius, src, baseUrl, style, ...rest }) {
  const contextBase = useContext(BaseUrl);
  const [failed, setFailed] = useState(null);
  const entry = resolve(brand, drawBrand);
  if (!entry) return null;
  const url = src || logoUrl(entry, baseUrl || contextBase);
  const corner = radius ?? Math.round(size * 0.24);
  const ring = darkColour(entry.background) ? "inset 0 0 0 1px rgba(255,255,255,0.14)" : undefined;
  const box = {
    width: size,
    height: size,
    borderRadius: corner,
    background: entry.background,
    color: entry.foreground,
    overflow: "hidden",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flex: "none",
    boxShadow: ring,
    fontWeight: 700,
    fontSize: Math.round(size * (String(entry.mark || "").length > 2 ? 0.28 : 0.4)),
    fontFamily: "system-ui, -apple-system, sans-serif",
    letterSpacing: "-0.02em",
    ...style,
  };
  const child =
    url && failed !== url
      ? createElement("img", {
          src: url,
          alt: "",
          width: size,
          height: size,
          draggable: false,
          onError: () => setFailed(url),
          style: { width: "100%", height: "100%", objectFit: "cover", display: "block" },
        })
      : entry.mark;
  return createElement("span", { role: "img", "aria-label": entry.name, title: entry.name, ...rest, style: box }, child);
}

/**
 * A brand's full logo with its name (`brand.wordmark`) at a fixed height. A brand without one
 * shows its square tile; when the file fails to load, its name.
 * <BrandLogo brand="honda" height={24} />
 */
export function BrandLogo({ brand, height = 24, width, src, baseUrl, style, ...rest }) {
  const contextBase = useContext(BaseUrl);
  const [failed, setFailed] = useState(null);
  const entry = resolve(brand, drawBrand);
  if (!entry) return null;
  const url = src || logoUrl(entry, baseUrl || contextBase, "wordmark");
  if (!url || failed === url) {
    return createElement("span", { ...spanProps(rest), style: { fontWeight: 700, fontSize: Math.round(height * 0.7), lineHeight: `${height}px`, ...style } }, entry.name);
  }
  const tile = !src && !entry.wordmark;
  return createElement("img", {
    src: url,
    alt: entry.name,
    height,
    draggable: false,
    onError: () => setFailed(url),
    ...rest,
    style: { height, width: width ?? (tile ? height : "auto"), display: "inline-block", ...style },
  });
}

/**
 * Bank wordmark at a fixed height. `variant="mono"` draws it in one colour (the text
 * colour, or `color`), using the bank's mask file as a CSS mask. Banks without a logo
 * file (NCB) show the name. `variant="round"` draws the round icon, `height` × `height`.
 * <BankLogo bank="vcb" height={24} />  ·  <BankLogo bank="hsbc" variant="mono" color="#fff" />  ·  <BankLogo bank="tcb" variant="round" height={40} />
 */
export function BankLogo({ bank, height = 24, width, variant = "color", color, src, baseUrl, style, ...rest }) {
  const contextBase = useContext(BaseUrl);
  const [failed, setFailed] = useState(null);
  const entry = resolve(bank, drawBank);
  if (!entry) return null;
  if (variant === "mono" && entry.oneColour) {
    const file = entry.logos.mono || entry.logos.color;
    const mask = `${cssUrl(src || logoUrl(entry, baseUrl || contextBase, "mono"))} center / contain no-repeat`;
    const ratio = file.width && file.height ? file.width / file.height : 4;
    return createElement("span", {
      role: "img",
      "aria-label": rest.alt ?? entry.name,
      ...spanProps(rest),
      style: { display: "inline-block", height, width: width ?? Math.round(height * ratio), backgroundColor: color || "currentColor", WebkitMask: mask, mask, ...style },
    });
  }
  const round = variant === "round" && Boolean(src || entry.logos.round);
  const url = src || logoUrl(entry, baseUrl || contextBase, round ? "round" : "color");
  if (!url || failed === url) {
    return createElement(
      "span",
      { ...spanProps(rest), style: { fontWeight: 700, fontSize: Math.round(height * 0.7), lineHeight: `${height}px`, color: entry.color, ...style } },
      entry.name,
    );
  }
  return createElement("img", {
    src: url,
    alt: entry.name,
    height,
    draggable: false,
    onError: () => setFailed(url),
    ...rest,
    style: { height, width: width ?? (round ? height : "auto"), display: "inline-block", ...style },
  });
}

const MARQUEE_CSS =
  "@keyframes vnl-mq{to{transform:translateX(var(--vnl-mq-shift))}}" +
  ".vnl-mq-row{overflow:hidden}" +
  ".vnl-mq-track{display:flex;width:max-content;animation:vnl-mq var(--vnl-mq-time) linear infinite}" +
  ".vnl-mq[data-pause] .vnl-mq-row:hover .vnl-mq-track{animation-play-state:paused}" +
  ".vnl-mq-group{display:flex;align-items:center;flex:none;margin:0;list-style:none}" +
  ".vnl-mq-group>li{display:flex}" +
  "@media (prefers-reduced-motion:reduce){.vnl-mq-track{animation:none}.vnl-mq-row{overflow-x:auto}.vnl-mq-group[aria-hidden]{display:none}}";

/** One row of a marquee: the list repeated until it fills the box, sliding by one list width. */
function MarqueeRow({ list, speed, reverse, height, gap, mono, color, baseUrl }) {
  const box = useRef(null);
  const [boxWidth, setBoxWidth] = useState(1920);
  useEffect(() => {
    const el = box.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(() => setBoxWidth(el.offsetWidth));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const sized = list.map((entry) => {
    const file = (mono && entry.logos.mono) || entry.logos.color;
    return { entry, width: Math.round(height * (file.width && file.height ? file.width / file.height : 4)) };
  });
  const groupWidth = sized.reduce((sum, item) => sum + item.width + gap, 0);
  const copies = Math.min(40, Math.max(2, Math.ceil(boxWidth / groupWidth) + 1));
  const track = {
    "--vnl-mq-shift": `${-100 / copies}%`,
    "--vnl-mq-time": `${speed > 0 ? groupWidth / speed : 0}s`,
    animationDirection: reverse ? "reverse" : "normal",
  };
  return createElement(
    "div",
    { ref: box, className: "vnl-mq-row" },
    createElement(
      "div",
      { className: "vnl-mq-track", style: track },
      Array.from({ length: copies }, (_, copy) =>
        createElement(
          "ul",
          { key: copy, className: "vnl-mq-group", "aria-hidden": copy > 0 || undefined, style: { gap, padding: `0 ${gap}px 0 0` } },
          sized.map(({ entry, width }) =>
            createElement(
              "li",
              { key: entry.id },
              createElement(BankLogo, { bank: entry, height, width, variant: mono ? "mono" : "color", color, baseUrl, title: entry.name, loading: "lazy" }),
            ),
          ),
        ),
      ),
    ),
  );
}

/**
 * A strip of bank logos that slides sideways forever, for a "we support these banks" row.
 * It stops while the pointer is over it, and stands still under prefers-reduced-motion.
 * `speed` is px per second. `mono` draws the logos in one colour (currentColor, or `color`)
 * and leaves out the banks whose logo cannot be drawn that way.
 * <BankMarquee />  ·  <BankMarquee banks={["vcb", "tcb", "mbb"]} rows={2} mono />
 */
export function BankMarquee({
  banks: only, speed = 40, direction = "left", rows = 1, mono = false, color, height = 28, gap = 56,
  fade = true, pauseOnHover = true, baseUrl, className, style, ...rest
}) {
  const list = (only ? only.map((bank) => resolve(bank, drawBank)) : drawBanks())
    .filter((entry) => entry && entry.logos && entry.logos.color && (!mono || entry.oneColour));
  if (!list.length) return null;
  const count = Math.max(1, Math.min(Math.floor(rows) || 1, list.length));
  const per = Math.ceil(list.length / count);
  const mask = "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)";
  return createElement(
    "div",
    {
      role: "group",
      "aria-label": "Banks",
      ...rest,
      className: className ? `vnl-mq ${className}` : "vnl-mq",
      "data-pause": pauseOnHover ? "" : undefined,
      style: { display: "grid", gap: Math.round(height * 0.8), ...(fade ? { WebkitMaskImage: mask, maskImage: mask } : null), ...style },
    },
    createElement("style", null, MARQUEE_CSS),
    Array.from({ length: count }, (_, row) =>
      createElement(MarqueeRow, {
        key: row, list: list.slice(row * per, (row + 1) * per), speed, reverse: (direction === "right") !== (row % 2 === 1),
        height, gap, mono, color, baseUrl,
      }),
    ).filter((row) => row.props.list.length),
  );
}

/**
 * Vietnamese dish logo, square. `variant="icon"` is the drawing (add `tile` to set it on
 * its region's colour); `variant="seal"` is the round stamp with the dish's name.
 * <DishLogo dish="pho-bo" size={48} />  ·  <DishLogo dish="bun-bo-hue" variant="seal" size={96} />
 */
export function DishLogo({ dish, size = 48, variant = "icon", tile = false, src, baseUrl, style, ...rest }) {
  const contextBase = useContext(BaseUrl);
  const entry = resolve(dish, drawDish);
  if (!entry) return null;
  const url = src || logoUrl(entry, baseUrl || contextBase, variant);
  const onTile = tile && variant !== "seal";
  return createElement("img", {
    src: url,
    alt: entry.name,
    width: size,
    height: size,
    draggable: false,
    ...rest,
    style: {
      width: size,
      height: size,
      display: "inline-block",
      ...(onTile ? { background: entry.background, borderRadius: Math.round(size * 0.24) } : null),
      ...style,
    },
  });
}

/**
 * Line icon of a place or a piece of culture, 24 × 24, drawn in one colour (the text
 * colour, or `color`) through a CSS mask.
 * <LineIcon icon="khue-van-cac" />  ·  <LineIcon icon="cho-noi-cai-rang" size={32} color="#A8541F" />
 */
export function LineIcon({ icon, size = 24, color, src, baseUrl, style, ...rest }) {
  const contextBase = useContext(BaseUrl);
  const entry = resolve(icon, drawLine);
  if (!entry) return null;
  const mask = `${cssUrl(src || logoUrl(entry, baseUrl || contextBase))} center / contain no-repeat`;
  return createElement("span", {
    role: "img",
    "aria-label": entry.name,
    ...rest,
    style: { display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color || "currentColor", WebkitMask: mask, mask, ...style },
  });
}

/**
 * Tech logo: a programming language, framework, cloud or dev tool. "icon" (default) is the
 * colour SVG, "dark" the version for dark backgrounds, "mono" one colour (the text colour, or
 * `color`) through a CSS mask. A logo with no one-colour file (javascript, php, zod…) shows its
 * colour icon instead: masking that would fill its whole outline.
 * <TechLogo tech="python" size={32} />  ·  <TechLogo tech="github" variant="mono" color="#fff" />
 */
export function TechLogo({ tech, size = 48, variant = "icon", color, src, baseUrl, style, ...rest }) {
  const contextBase = useContext(BaseUrl);
  const entry = resolve(tech, drawTech);
  if (!entry) return null;
  const url = src || logoUrl(entry, baseUrl || contextBase, variant);
  if (variant === "mono" && (src || entry.logos.mono)) {
    const mask = `${cssUrl(url)} center / contain no-repeat`;
    return createElement("span", {
      role: "img",
      "aria-label": entry.name,
      ...spanProps(rest),
      style: { display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color || "currentColor", WebkitMask: mask, mask, ...style },
    });
  }
  return createElement("img", {
    src: url,
    alt: entry.name,
    width: size,
    height: size,
    draggable: false,
    ...rest,
    style: { width: size, height: size, display: "inline-block", objectFit: "contain", ...style },
  });
}

// ---------- Address picker ----------

// Unstyled but usable: the list floats under the field in the system's own colours. Style it
// through className/style on the picker and [role=combobox], [role=listbox], [role=option],
// [aria-selected=true] and [data-active] in CSS.
const FIELD = { position: "relative", display: "grid", gap: 4 };
const LIST = {
  position: "absolute", top: "100%", left: 0, right: 0, zIndex: 10, margin: "2px 0 0", padding: 0, listStyle: "none",
  maxHeight: "16em", overflowY: "auto", background: "Canvas", color: "CanvasText", border: "1px solid GrayText", borderRadius: 4,
};
const OPTION = { display: "flex", alignItems: "center", gap: 8, padding: "4px 8px", cursor: "default" };
const ACTIVE = { background: "Highlight", color: "HighlightText" };
const UNSEEN = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };
const LABELS = {
  province: "Tỉnh, thành phố",
  ward: "Phường, xã",
  provincePlaceholder: "Chọn tỉnh, thành phố",
  wardPlaceholder: "Chọn phường, xã",
  noResults: "Không tìm thấy",
  results: (n) => `${n} kết quả`,
};

let lastId = 0;
/** React 18's useId, or a stable id of our own on React 17. */
const useFieldId = typeof React.useId === "function" ? React.useId : () => {
  const ref = useRef(null);
  if (ref.current === null) ref.current = `vnl-${++lastId}`;
  return ref.current;
};

/** A text field with a list of options under it (WAI-ARIA combobox, list autocomplete). */
function Combobox({ id, label, placeholder, disabled, selected, find, onSelect, icon, labels }) {
  const [query, setQuery] = useState(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const results = disabled ? [] : find(query ?? "");
  const shown = open ? results : [];
  const listId = `${id}-list`;
  const optionId = (i) => `${id}-option-${i}`;
  useEffect(() => {
    if (open && active >= 0 && typeof document !== "undefined") document.getElementById(optionId(active))?.scrollIntoView?.({ block: "nearest" });
  }, [open, active]);
  const close = () => { setOpen(false); setActive(-1); };
  const choose = (option) => { setQuery(null); close(); onSelect(option.item); };
  const onKeyDown = (event) => {
    const r = comboboxKey(event.key, { open, active, count: results.length, altKey: event.altKey });
    if (!r) return;
    if (r.prevent) event.preventDefault();
    if (r.choose !== undefined) return choose(results[r.choose]);
    if (r.clear) return setQuery(null);
    if (r.open !== undefined) setOpen(r.open);
    if (r.active !== undefined) setActive(r.active);
  };
  return createElement(
    "div",
    { style: FIELD },
    createElement("label", { htmlFor: id }, label),
    createElement("input", {
      id, type: "text", role: "combobox", autoComplete: "off", spellCheck: false, disabled, placeholder,
      "aria-autocomplete": "list", "aria-expanded": open && shown.length > 0, "aria-controls": listId,
      "aria-activedescendant": open && active >= 0 ? optionId(active) : undefined,
      value: query ?? (selected ? selected.label : ""),
      onChange: (event) => { setQuery(event.target.value); setOpen(true); setActive(event.target.value.trim() ? 0 : -1); },
      onClick: () => setOpen(true),
      onKeyDown,
      onBlur: () => {
        if (query !== null && !query.trim() && selected) onSelect(null);
        setQuery(null);
        close();
      },
      style: { font: "inherit" },
    }),
    createElement(
      "ul",
      { id: listId, role: "listbox", "aria-label": label, hidden: !shown.length, style: LIST },
      shown.map((option, i) =>
        createElement(
          "li",
          {
            key: option.key, id: optionId(i), role: "option", "aria-selected": selected?.key === option.key, "data-active": i === active ? "" : undefined,
            onMouseDown: (event) => event.preventDefault(),
            onMouseMove: () => i !== active && setActive(i),
            onClick: () => choose(option),
            style: i === active ? { ...OPTION, ...ACTIVE } : OPTION,
          },
          icon ? icon(option.item) : null,
          option.label,
        ),
      ),
    ),
    createElement("span", { role: "status", "aria-live": "polite", style: UNSEEN }, open ? (shown.length ? labels.results(shown.length) : labels.noResults) : ""),
  );
}

/**
 * Province then ward, for Vietnamese addresses since 1/7/2025 (no districts). Type to search, any
 * accents; arrow keys, Enter and Escape as in any combobox. `value` is codes: { province: "01",
 * ward: "00004" }; `onChange(value, { province, ward })` also gets the entries. `wards={false}` asks
 * for the province only. Until the package ships the official ward list, a picker with wards throws:
 * pass `address={createAddress({ provinces, wards })}` from vnlogos/address with a list of your own.
 * <AddressPicker onChange={(v) => setAddress(v)} />  ·  <AddressPicker wards={false} icons />
 */
export function AddressPicker({
  value, defaultValue, onChange, address = builtInAddress, wards = true, icons = false, labels: own,
  disabled = false, id, baseUrl, className, style, ...rest
}) {
  if (wards && !address.hasWards) throw new Error(NO_WARDS);
  const autoId = useFieldId();
  const base = id || `vnl-address-${autoId.replace(/[^\w-]/g, "")}`;
  const labels = { ...LABELS, ...own };
  const [inner, setInner] = useState(() => defaultValue || {});
  const current = (value !== undefined ? value : inner) || {};
  const province = address.province(current.province ?? null);
  const found = wards && province && current.ward ? address.ward(current.ward) : null;
  const ward = found && found.provinceCode === province.code ? found : null;
  const set = (next) => {
    if (value === undefined) setInner(next);
    onChange?.(next, { province: address.province(next.province ?? null), ward: next.ward ? address.ward(next.ward) : null });
  };
  return createElement(
    "div",
    { role: "group", "aria-label": wards ? `${labels.province}, ${labels.ward}` : labels.province, ...rest, className, style: { display: "grid", gap: 12, ...style } },
    createElement(Combobox, {
      id: `${base}-province`, label: labels.province, placeholder: labels.provincePlaceholder, disabled, labels,
      selected: province && { key: province.code, label: province.name },
      find: (q) => address.searchProvinces(q).map((p) => ({ key: p.code, label: p.name, item: p })),
      onSelect: (p) => set({ province: p ? p.code : null, ward: p && province && p.code === province.code ? ward?.code ?? null : null }),
      icon: icons
        ? (p) => (p.icon ? createElement(LineIcon, { icon: p.icon, size: 16, baseUrl, "aria-hidden": true, "aria-label": undefined, role: undefined }) : createElement("span", { style: { width: 16, flex: "none" } }))
        : null,
    }),
    wards
      ? createElement(Combobox, {
          id: `${base}-ward`, label: labels.ward, placeholder: labels.wardPlaceholder, disabled: disabled || !province, labels,
          selected: ward && { key: ward.code, label: ward.fullName },
          find: (q) => (province ? (q.trim() ? address.search(q, { province: province.code, limit: 50 }) : address.wards(province.code)) : [])
            .map((w) => ({ key: w.code, label: w.fullName, item: w })),
          onSelect: (w) => set({ province: province?.code ?? null, ward: w ? w.code : null }),
        })
      : null,
  );
}

function darkColour(hex) {
  if (typeof hex !== "string") return false;
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.16;
}

/**
 * Flag of a country, a territory or a region: 4:3, `variant="square"` or `variant="round"`. `flag`
 * is the ISO code in lower case or the id.
 * <FlagIcon flag="vn" height={20} />  ·  <FlagIcon flag="jp" variant="round" height={32} />
 */
export function FlagIcon({ flag, height = 24, variant = "icon", src, baseUrl, style, ...rest }) {
  const contextBase = useContext(BaseUrl);
  const entry = resolve(flag, drawFlag);
  if (!entry) return null;
  const width = variant === "icon" ? Math.round((height * 4) / 3) : height;
  return createElement("img", {
    src: src || logoUrl(entry, baseUrl || contextBase, variant),
    alt: entry.name,
    width,
    height,
    draggable: false,
    ...rest,
    style: { width, height, display: "inline-block", ...style },
  });
}
