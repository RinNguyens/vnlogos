import { defineComponent, h, inject, provide, ref } from "vue";
import { getBank, getBrand, getDish, getLine, getTech, logoUrl } from "./index.js";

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
export const LogoProvider = defineComponent({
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
export const BrandTile = defineComponent({
  name: "BrandTile",
  props: { brand: { type: [String, Object], required: true }, size: { type: Number, default: 44 }, radius: Number, ...common },
  setup(props) {
    const base = useBase(props);
    // The URL that failed to load; a new URL (another brand, another baseUrl) gets a fresh try.
    const failed = ref(null);
    return () => {
      const entry = resolve(props.brand, getBrand);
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
 * Bank wordmark at a fixed height. `variant="mono"` draws it in one colour (the text
 * colour, or `color`) through the bank's mask file. Banks without a logo file show the name.
 * <BankLogo bank="vcb" :height="24" />  ·  <BankLogo bank="hsbc" variant="mono" color="#fff" />
 */
export const BankLogo = defineComponent({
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
      const entry = resolve(props.bank, getBank);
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
      const url = props.src || logoUrl(entry, base(), "color");
      if (!url || failed.value === url) {
        return h("span", { style: { fontWeight: 700, fontSize: px(Math.round(height * 0.7)), lineHeight: px(height), color: entry.color } }, entry.name);
      }
      return h("img", {
        src: url,
        alt: props.alt ?? entry.name,
        height,
        draggable: "false",
        onError: () => (failed.value = url),
        style: { height: px(height), width: props.width ? px(props.width) : "auto", display: "inline-block" },
      });
    };
  },
});

/**
 * Vietnamese dish, square. `variant="icon"` is the drawing (add `tile` to set it on its
 * region's colour); `variant="seal"` is the round stamp with the dish's name.
 * <DishLogo dish="pho-bo" :size="48" />  ·  <DishLogo dish="bun-bo-hue" variant="seal" :size="96" />
 */
export const DishLogo = defineComponent({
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
      const entry = resolve(props.dish, getDish);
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
export const LineIcon = defineComponent({
  name: "LineIcon",
  props: { icon: { type: [String, Object], required: true }, size: { type: Number, default: 24 }, color: String, ...common },
  setup(props) {
    const base = useBase(props);
    return () => {
      const entry = resolve(props.icon, getLine);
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
 * or `color`) through a CSS mask.
 * <TechLogo tech="python" :size="32" />  ·  <TechLogo tech="github" variant="mono" color="#fff" />
 */
export const TechLogo = defineComponent({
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
      const entry = resolve(props.tech, getTech);
      if (!entry) return null;
      const size = px(props.size);
      const url = props.src || logoUrl(entry, base(), props.variant);
      if (props.variant === "mono") {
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

function darkColour(hex) {
  if (typeof hex !== "string") return false;
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.16;
}
