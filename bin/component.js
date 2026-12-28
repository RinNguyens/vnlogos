// Writes the source of a standalone React logo component, used by `npx vnlogos add` and by
// the shadcn registry the website publishes. The logo is embedded as a data URI, so the
// file works in any React setup with nothing else to copy.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/** A file by its content: the first 12 hex digits of its git blob hash, as data/changes.json keys it. */
export function fileKey(bytes) {
  return createHash("sha1").update(`blob ${bytes.length}\0`).update(bytes).digest("hex").slice(0, 12);
}

/** A line icon by its drawing (what `add` inlines), spaces collapsed: the same in .jsx, .vue and .svelte. */
export function drawingKey(svg) {
  const body = svg.replace(/^[\s\S]*?<\/title>\s*/, "").replace(/\s*<\/svg>\s*$/, "").trim().replace(/\s+/g, " ");
  return createHash("sha1").update(`line\0${body}`).digest("hex").slice(0, 12);
}

/** "7-eleven" → "Logo7Eleven"; "highlands" → "HighlandsLogo"; a line icon "khue-van-cac" → "KhueVanCacIcon"; a flag "flag-vn" → "FlagVn". */
export function componentName(id, kind) {
  const pascal = id.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());
  if (kind === "flag") return pascal;
  const suffix = kind === "line" ? "Icon" : "Logo";
  return /^\d/.test(pascal) ? `${suffix}${pascal}` : `${pascal}${suffix}`;
}

/** File name for a component: line icons get "-icon" so they never clash with a dish of the same id. */
export function componentFile(id, kind) {
  return kind === "line" ? `${id}-icon` : id;
}

/** A line icon as an inline SVG component: crisp at any size, drawn in the text colour or `color`. */
function lineSource(entry, logosDir, ts) {
  const name = componentName(entry.id, "line");
  const svg = readFileSync(join(logosDir, entry.logo.file), "utf8");
  const body = svg.replace(/^[\s\S]*?<\/title>\s*/, "").replace(/\s*<\/svg>\s*$/, "").trim();
  if (/<[a-z]+[^>]*\s[a-z]+-[a-z]+=/i.test(body)) throw new Error(`${entry.logo.file}: hyphenated attribute in the drawing; add a JSX rename.`);
  const quote = JSON.stringify;
  const where = [entry.place, entry.provinceName].filter(Boolean).join(" · ");
  return `// ${entry.name} line icon (${where}), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
${ts ? `import type { SVGProps } from "react";\n` : ""}${ts ? `
export type ${name}Props = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default ${quote(entry.name)}. */
  title?: string;
};
` : ""}
/** ${entry.name}, ${where}. Line icon on the 24 px grid. */
export function ${name}({ size = 24, color, strokeWidth = 1.75, title = ${quote(entry.name)}, ...props }${ts ? `: ${name}Props` : ""}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      color={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={title}
      {...props}
    >
      <title>{title}</title>
      ${body.split("\n").join("\n      ")}
    </svg>
  );
}

export default ${name};
`;
}

const FLAG_DOC = '"icon" is 4:3, "square" is 1:1, "round" is a circle.';
// The MIT notice of the drawings, short: a component is a copy of them.
const FLAG_CREDIT = [
  "Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:",
  "https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md",
];
const WORDMARK_DOC = '"wordmark" is the full logo with the name, made for light backgrounds.';

function dataUri(logosDir, file) {
  const bytes = readFileSync(join(logosDir, file));
  const mime = file.endsWith(".svg") ? "image/svg+xml" : "image/png";
  return `data:${mime};base64,${bytes.toString("base64")}`;
}

/**
 * entry: a brand, bank, dish, line icon, tech logo or flag from meta.json; kind: "brand" | "bank" | "dish" | "line" | "tech" | "flag".
 * Returns the file's text, or null when there is no logo file yet.
 */
export function componentSource(entry, kind, logosDir, { ts = true } = {}) {
  if (kind === "line") return entry.logo ? lineSource(entry, logosDir, ts) : null;
  const name = componentName(entry.id, kind);
  const T = (s) => (ts ? s : "");
  const quote = JSON.stringify;

  if (kind === "tech") {
    const t = techPlan(entry, logosDir);
    return `// ${entry.name} logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
` + (ts ? `import type { ImgHTMLAttributes } from "react";\n` : "") + `
${t.consts.map(([k, v]) => `const ${k} = ${v};`).join("\n")}
${T(`
export type ${name}Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;${t.variants.length > 1 ? `
  /** ${t.variantDoc} */
  variant?: ${t.variantType};` : ""}${t.mono ? `
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;` : ""}
};
`)}
/** ${entry.name}${entry.hex ? `, brand colour ${entry.hex}` : ""}. */
export function ${name}({ size = 48, ${t.variants.length > 1 ? `variant = "icon", ` : ""}${t.mono ? `color = "currentColor", ` : ""}alt = ${quote(entry.name)}, style, ...props }${T(`: ${name}Props`)}) {${t.mono ? `
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...${ts ? "(props as object)" : "props"}}
      />
    );
  }` : ""}
  return (
    <img
      src={${t.dark ? `variant === "dark" ? dark : icon` : "icon"}}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default ${name};
`;
  }

  if (kind === "flag") {
    return `// Flag of ${entry.name}, from vnlogos (https://github.com/RinNguyens/vnlogos).
${FLAG_CREDIT.map((l) => `// ${l}`).join("\n")}
` + (ts ? `import type { ImgHTMLAttributes } from "react";\n` : "") + `
const icon = ${quote(dataUri(logosDir, entry.logos.icon.file))};
const square = ${quote(dataUri(logosDir, entry.logos.square.file))};
const round = ${quote(dataUri(logosDir, entry.logos.round.file))};
${T(`
export type ${name}Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** ${FLAG_DOC} */
  variant?: "icon" | "square" | "round";
};
`)}
/** Flag of ${entry.name}. */
export function ${name}({ height = 24, variant = "icon", alt = ${quote(entry.name)}, style, ...props }${T(`: ${name}Props`)}) {
  return (
    <img
      src={variant === "round" ? round : variant === "square" ? square : icon}
      width={variant === "icon" ? Math.round((height * 4) / 3) : height}
      height={height}
      alt={alt}
      draggable={false}
      style={style}
      {...props}
    />
  );
}

export default ${name};
`;
  }

  if (kind === "dish") {
    const head = `// ${entry.name} (${entry.english}) icon and seal, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Original artwork made for vnlogos, MIT licensed like the code.
`;
    return head + (ts ? `import type { ImgHTMLAttributes } from "react";\n` : "") + `
const icon = ${quote(dataUri(logosDir, entry.logos.icon.file))};
const seal = ${quote(dataUri(logosDir, entry.logos.seal.file))};
${T(`
export type ${name}Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Side in px. */
  size?: number;
  /** "icon" is the drawing; "seal" is the round stamp logo. */
  variant?: "icon" | "seal";
  /** Put the icon on its region's tile colour (${entry.background}). */
  tile?: boolean;
};
`)}
/** ${entry.name}, ${entry.place}. */
export function ${name}({ size = 48, variant = "icon", tile = false, alt = ${quote(entry.name)}, style, ...props }${T(`: ${name}Props`)}) {
  const onTile = tile && variant === "icon";
  return (
    <img
      src={variant === "seal" ? seal : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={onTile ? { background: ${quote(entry.background)}, borderRadius: Math.round(size * 0.24), ...style } : style}
      {...props}
    />
  );
}

export default ${name};
`;
  }

  const head = `// ${entry.name} logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify ${kind === "bank" ? "the bank" : "the brand"}, not to suggest endorsement.
`;

  if (kind === "brand") {
    if (!entry.logo) return null;
    const word = entry.wordmark;
    return head + (ts ? `import type { ImgHTMLAttributes } from "react";\n` : "") + `
const src = ${quote(dataUri(logosDir, entry.logo.file))};
${word ? `const wordmark = ${quote(dataUri(logosDir, word.file))};\n` : ""}${T(`
export type ${name}Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** ${word ? "Tile side, or the wordmark's height, in px." : "Tile side in px."} */
  size?: number;
  /** ${word ? "Corner radius of the tile in px." : "Corner radius in px."} Default: 24% of size. */
  radius?: number;${word ? `
  /** ${WORDMARK_DOC} */
  variant?: "tile" | "wordmark";` : ""}
};
`)}
/** ${entry.name}: square tile, brand colour ${entry.background}${word ? ", and the wordmark" : ""}. */
export function ${name}({ size = 40, radius, ${word ? `variant = "tile", ` : ""}alt = ${quote(entry.name)}, style, ...props }${T(`: ${name}Props`)}) {${word ? `
  if (variant === "wordmark") {
    return <img src={wordmark} height={size} alt={alt} draggable={false} style={{ height: size, width: "auto", ...style }} {...props} />;
  }` : ""}
  return (
    <img
      src={src}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ borderRadius: radius ?? Math.round(size * 0.24), background: ${quote(entry.background)}, ...style }}
      {...props}
    />
  );
}

export default ${name};
`;
  }

  const color = entry.logos.color;
  if (!color) return null;
  const mask = entry.oneColour ? entry.logos.mono || color : null;
  const ratio = Math.round((color.width / color.height) * 1000) / 1000;
  return head + (ts ? `import type { ImgHTMLAttributes } from "react";\n` : "") + `
const color = ${quote(dataUri(logosDir, color.file))};
${mask ? `const mask = ${mask === color ? "color" : quote(dataUri(logosDir, mask.file))};\n` : ""}${T(`
export type ${name}Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;${mask ? `
  /** "mono" draws the logo in one colour: \`tint\`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;` : ""}
};
`)}
/** ${entry.name} wordmark, brand colour ${entry.color}. The colour logo is made for light backgrounds. */
export function ${name}({ height = 24, ${mask ? `variant = "color", tint = "currentColor", ` : ""}alt = ${quote(entry.name)}, style, ...props }${T(`: ${name}Props`)}) {${mask ? `
  if (variant === "mono") {
    const m = \`url("\${mask}") center / contain no-repeat\`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * ${ratio}), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
        {...${ts ? "(props as object)" : "props"}}
      />
    );
  }` : ""}
  return (
    <img
      src={color}
      height={height}
      alt={alt}
      draggable={false}
      style={{ height, width: "auto", ...style }}
      {...props}
    />
  );
}

export default ${name};
`;
}

// ---------- Vue and Svelte ----------
// The same components as single-file components, for `npx vnlogos add` in a Vue (Nuxt) or
// Svelte (SvelteKit) project. The file is named after the component: VcbLogo.vue,
// KhueVanCacIcon.svelte.

/** File name (without extension) for a Vue or Svelte component. */
export function sfcFile(id, kind) {
  return componentName(id, kind);
}

function lineBody(entry, logosDir) {
  const svg = readFileSync(join(logosDir, entry.logo.file), "utf8");
  return svg.replace(/^[\s\S]*?<\/title>\s*/, "").replace(/\s*<\/svg>\s*$/, "").trim();
}

function credit(entry, kind) {
  if (kind === "line") {
    const where = [entry.place, entry.provinceName].filter(Boolean).join(" · ");
    return `${entry.name} line icon (${where}), from vnlogos (https://github.com/RinNguyens/vnlogos).\n  Drawn for vnlogos, MIT licensed like the code.`;
  }
  if (kind === "tech") return `${entry.name} logo, from vnlogos (https://github.com/RinNguyens/vnlogos).\n  The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.`;
  if (kind === "flag") return `Flag of ${entry.name}, from vnlogos (https://github.com/RinNguyens/vnlogos).\n  ${FLAG_CREDIT.join("\n  ")}`;
  if (kind === "dish") return `${entry.name} (${entry.english}) icon and seal, from vnlogos (https://github.com/RinNguyens/vnlogos).\n  Original artwork made for vnlogos, MIT licensed like the code.`;
  return `${entry.name} logo, from vnlogos (https://github.com/RinNguyens/vnlogos).\n  The logo is a trademark of its owner. Use it to identify ${kind === "bank" ? "the bank" : "the brand"}, not to suggest endorsement.`;
}

/** A tech logo's files as constants: the colour icon, the dark one, the one-colour mask. */
function techPlan(entry, logosDir) {
  const quote = JSON.stringify;
  const { icon, mono, dark } = entry.logos;
  const variants = ["icon", ...(mono ? ["mono"] : []), ...(dark ? ["dark"] : [])];
  return {
    variants,
    mono: Boolean(mono),
    dark: Boolean(dark),
    variantType: variants.map((v) => `"${v}"`).join(" | "),
    variantDoc: ['"icon" in colour', mono && '"mono" in one colour', dark && '"dark" for dark backgrounds'].filter(Boolean).join(", ") + ".",
    consts: [
      ["icon", quote(dataUri(logosDir, icon.file))],
      ...(dark ? [["dark", quote(dataUri(logosDir, dark.file))]] : []),
      ...(mono ? [["mono", quote(`url("${dataUri(logosDir, mono.file)}") center / contain no-repeat`)]] : []),
    ],
  };
}

/** What each kind of component needs: its props with defaults, and the files it embeds. */
function plan(entry, kind, logosDir) {
  const quote = JSON.stringify;
  if (kind === "line") {
    if (!entry.logo) return null;
    return {
      props: [
        ["size", "number", "24", "Side in px."],
        ["color", "string", null, "Stroke colour. Default: the text colour."],
        ["strokeWidth", "number", "1.75", "On the 24 px grid."],
        ["title", "string", quote(entry.name), "Accessible name."],
      ],
      consts: [],
      body: lineBody(entry, logosDir),
    };
  }
  if (kind === "tech") {
    const t = techPlan(entry, logosDir);
    return {
      props: [
        ["size", "number", "48", "Side in px."],
        ...(t.variants.length > 1 ? [["variant", t.variantType, '"icon"', t.variantDoc]] : []),
        ...(t.mono ? [["color", "string", '"currentColor"', 'Colour for variant="mono". Default: the text colour.']] : []),
        ["alt", "string", JSON.stringify(entry.name), null],
      ],
      consts: t.consts,
      tech: t,
    };
  }
  if (kind === "flag") {
    return {
      props: [
        ["height", "number", "24", "Height in px; the width follows the shape."],
        ["variant", '"icon" | "square" | "round"', '"icon"', FLAG_DOC],
        ["alt", "string", quote(entry.name), null],
      ],
      consts: ["icon", "square", "round"].map((v) => [v, quote(dataUri(logosDir, entry.logos[v].file))]),
    };
  }
  if (kind === "dish") {
    return {
      props: [
        ["size", "number", "48", "Side in px."],
        ["variant", '"icon" | "seal"', '"icon"', '"icon" is the drawing; "seal" is the round stamp logo.'],
        ["tile", "boolean", "false", `Put the icon on its region's tile colour (${entry.background}).`],
        ["alt", "string", quote(entry.name), null],
      ],
      consts: [["icon", quote(dataUri(logosDir, entry.logos.icon.file))], ["seal", quote(dataUri(logosDir, entry.logos.seal.file))]],
    };
  }
  if (kind === "brand") {
    if (!entry.logo) return null;
    const word = entry.wordmark;
    return {
      props: [
        ["size", "number", "40", word ? "Tile side, or the wordmark's height, in px." : "Tile side in px."],
        ["radius", "number", null, `${word ? "Corner radius of the tile in px." : "Corner radius in px."} Default: 24% of size.`],
        ...(word ? [["variant", '"tile" | "wordmark"', '"tile"', WORDMARK_DOC]] : []),
        ["alt", "string", quote(entry.name), null],
      ],
      consts: [["src", quote(dataUri(logosDir, entry.logo.file))], ...(word ? [["wordmark", quote(dataUri(logosDir, word.file))]] : [])],
      word: Boolean(word),
    };
  }
  const color = entry.logos.color;
  if (!color) return null;
  const mask = entry.oneColour ? entry.logos.mono || color : null;
  return {
    props: [
      ["height", "number", "24", "Height in px; width follows the logo."],
      ...(mask ? [["variant", '"color" | "mono"', '"color"', '"mono" draws the logo in one colour: `tint`, or the text colour.'], ["tint", "string", '"currentColor"', null]] : []),
      ["alt", "string", quote(entry.name), null],
    ],
    consts: [
      ["color", quote(dataUri(logosDir, color.file))],
      ...(mask ? [["mask", mask === color ? '`url("${color}") center / contain no-repeat`' : quote(`url("${dataUri(logosDir, mask.file)}") center / contain no-repeat`)]] : []),
    ],
    mask: Boolean(mask),
    ratio: Math.round((color.width / color.height) * 1000) / 1000,
  };
}

/** A Vue 3 single-file component (<script setup>), or null when there is no logo file yet. */
export function vueSource(entry, kind, logosDir, { ts = true } = {}) {
  const p = plan(entry, kind, logosDir);
  if (!p) return null;
  const name = componentName(entry.id, kind);
  const lang = ts ? ' lang="ts"' : "";
  const props = ts
    ? `withDefaults(\n  defineProps<{\n${p.props.map(([k, t, , doc]) => `${doc ? `    /** ${doc} */\n` : ""}    ${k}?: ${t};`).join("\n")}\n  }>(),\n  { ${p.props.filter(([, , d]) => d != null).map(([k, , d]) => `${k}: ${d}`).join(", ")} },\n)`
    : `defineProps({\n${p.props.map(([k, t, d]) => `  ${k}: { type: ${t === "number" ? "Number" : t === "boolean" ? "Boolean" : "String"}${d != null ? `, default: ${d}` : ""} },`).join("\n")}\n})`;
  const consts = p.consts.map(([k, v]) => `const ${k} = ${v};`).join("\n");
  const script = `<script setup${lang}>\ndefineOptions({ name: ${JSON.stringify(name)} });\n${consts ? consts + "\n" : ""}${props};\n</script>`;
  let template;
  if (kind === "line") {
    template = `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    :width="size"
    :height="size"
    fill="none"
    stroke="currentColor"
    :color="color"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    role="img"
    :aria-label="title"
  >
    <title>{{ title }}</title>
    ${p.body.split("\n").join("\n    ")}
  </svg>`;
  } else if (kind === "tech") {
    const t = p.tech;
    template = `${t.mono ? `<span
    v-if="variant === 'mono'"
    role="img"
    :aria-label="alt"
    :style="{ display: 'inline-block', width: \`\${size}px\`, height: \`\${size}px\`, flex: 'none', backgroundColor: color, '-webkit-mask': mono, mask: mono }"
  />
  ` : ""}<img${t.mono ? " v-else" : ""} :src="${t.dark ? "variant === 'dark' ? dark : icon" : "icon"}" :width="size" :height="size" :alt="alt" draggable="false" style="object-fit: contain" />`;
  } else if (kind === "flag") {
    template = `<img
    :src="variant === 'round' ? round : variant === 'square' ? square : icon"
    :width="variant === 'icon' ? Math.round((height * 4) / 3) : height"
    :height="height"
    :alt="alt"
    draggable="false"
  />`;
  } else if (kind === "dish") {
    template = `<img
    :src="variant === 'seal' ? seal : icon"
    :width="size"
    :height="size"
    :alt="alt"
    draggable="false"
    :style="tile && variant === 'icon' ? { background: '${entry.background}', borderRadius: \`\${Math.round(size * 0.24)}px\` } : undefined"
  />`;
  } else if (kind === "brand") {
    template = `${p.word ? `<img v-if="variant === 'wordmark'" :src="wordmark" :height="size" :alt="alt" draggable="false" :style="{ height: \`\${size}px\`, width: 'auto' }" />
  ` : ""}<img${p.word ? "\n    v-else" : ""}
    :src="src"
    :width="size"
    :height="size"
    :alt="alt"
    draggable="false"
    :style="{ borderRadius: \`\${radius ?? Math.round(size * 0.24)}px\`, background: '${entry.background}' }"
  />`;
  } else {
    template = `${p.mask ? `<span
    v-if="variant === 'mono'"
    role="img"
    :aria-label="alt"
    :style="{ display: 'inline-block', height: \`\${height}px\`, width: \`\${Math.round(height * ${p.ratio})}px\`, backgroundColor: tint, '-webkit-mask': mask, mask }"
  />
  ` : ""}<img${p.mask ? ` v-else` : ""} :src="color" :height="height" :alt="alt" draggable="false" :style="{ height: \`\${height}px\`, width: 'auto' }" />`;
  }
  return `<!--\n  ${credit(entry, kind)}\n-->\n${script}\n\n<template>\n  ${template}\n</template>\n`;
}

/** A Svelte 5 component (runes), or null when there is no logo file yet. */
export function svelteSource(entry, kind, logosDir, { ts = true } = {}) {
  const p = plan(entry, kind, logosDir);
  if (!p) return null;
  const lang = ts ? ' lang="ts"' : "";
  // A mono bank logo is a <span>, but it takes the <img> attributes too: the colour one is an <img>.
  const element = kind === "line" ? "SVGAttributes<SVGSVGElement>" : "HTMLImgAttributes";
  const elementImport = kind === "line" ? "SVGAttributes" : (kind === "bank" && p.mask) || (kind === "tech" && p.tech.mono) ? "HTMLAttributes, HTMLImgAttributes" : "HTMLImgAttributes";
  const own = p.props.map(([k]) => `"${k}"`).concat(kind === "line" ? [] : ['"src"', '"width"']).join(" | ");
  const type = ts
    ? `: Omit<${element}, ${own}> & {\n${p.props.map(([k, t, , doc]) => `    ${doc ? `/** ${doc} */ ` : ""}${k}?: ${t};`).join("\n")}\n  }`
    : "";
  const destructure = p.props.map(([k, , d]) => (d != null ? `${k} = ${d}` : k)).join(", ");
  const head = `<!--\n  ${credit(entry, kind)}\n-->\n<script${lang}>\n${ts ? `  import type { ${elementImport} } from "svelte/elements";\n\n` : ""}${p.consts.map(([k, v]) => `  const ${k} = ${v};\n`).join("")}  let { ${destructure}, style = "", ...rest }${type} = $props();\n</script>\n\n`;
  if (kind === "line") {
    return head + `<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  width={size}
  height={size}
  fill="none"
  stroke="currentColor"
  {color}
  stroke-width={strokeWidth}
  stroke-linecap="round"
  stroke-linejoin="round"
  role="img"
  aria-label={title}
  {style}
  {...rest}
>
  <title>{title}</title>
  ${p.body.split("\n").join("\n  ")}
</svg>
`;
  }
  if (kind === "tech") {
    const t = p.tech;
    const img = `<img src={${t.dark ? `variant === "dark" ? dark : icon` : "icon"}} width={size} height={size} {alt} draggable="false" style="object-fit:contain;{style ?? ''}" {...rest} />`;
    return head + (t.mono ? `{#if variant === "mono"}
  <span
    role="img"
    aria-label={alt}
    style="display:inline-block;width:{size}px;height:{size}px;flex:none;background-color:{color};-webkit-mask:{mono};mask:{mono};{style ?? ''}"
    {...${ts ? "(rest as HTMLAttributes<HTMLSpanElement>)" : "rest"}}
  ></span>
{:else}
  ${img}
{/if}
` : img + "\n");
  }
  if (kind === "flag") {
    return head + `<img
  src={variant === "round" ? round : variant === "square" ? square : icon}
  width={variant === "icon" ? Math.round((height * 4) / 3) : height}
  {height}
  {alt}
  draggable="false"
  {style}
  {...rest}
/>
`;
  }
  if (kind === "dish") {
    return head + `<img
  src={variant === "seal" ? seal : icon}
  width={size}
  height={size}
  {alt}
  draggable="false"
  style="{tile && variant === 'icon' ? \`background:${entry.background};border-radius:\${Math.round(size * 0.24)}px;\` : ''}{style ?? ''}"
  {...rest}
/>
`;
  }
  if (kind === "brand") {
    const tile = `<img
  {src}
  width={size}
  height={size}
  {alt}
  draggable="false"
  style="border-radius:{radius ?? Math.round(size * 0.24)}px;background:${entry.background};{style ?? ''}"
  {...rest}
/>
`;
    return head + (p.word ? `{#if variant === "wordmark"}
  <img src={wordmark} height={size} {alt} draggable="false" style="height:{size}px;width:auto;{style ?? ''}" {...rest} />
{:else}
${tile.trimEnd().replace(/^/gm, "  ")}
{/if}
` : tile);
  }
  return head + (p.mask ? `{#if variant === "mono"}
  <span
    role="img"
    aria-label={alt}
    style="display:inline-block;height:{height}px;width:{Math.round(height * ${p.ratio})}px;background-color:{tint};-webkit-mask:{mask};mask:{mask};{style ?? ''}"
    {...${ts ? "(rest as HTMLAttributes<HTMLSpanElement>)" : "rest"}}
  ></span>
{:else}
  <img src={color} {height} {alt} draggable="false" style="height:{height}px;width:auto;{style ?? ''}" {...rest} />
{/if}
` : `<img src={color} {height} {alt} draggable="false" style="height:{height}px;width:auto;{style ?? ''}" {...rest} />
`);
}
