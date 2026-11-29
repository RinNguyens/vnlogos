// Writes the source of a standalone React logo component, used by `npx vnlogos add` and by
// the shadcn registry the website publishes. The logo is embedded as a data URI, so the
// file works in any React setup with nothing else to copy.
import { readFileSync } from "node:fs";
import { join } from "node:path";

/** "7-eleven" → "Logo7Eleven"; "highlands" → "HighlandsLogo"; a line icon "khue-van-cac" → "KhueVanCacIcon". */
export function componentName(id, kind) {
  const pascal = id.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());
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

function dataUri(logosDir, file) {
  const bytes = readFileSync(join(logosDir, file));
  const mime = file.endsWith(".svg") ? "image/svg+xml" : "image/png";
  return `data:${mime};base64,${bytes.toString("base64")}`;
}

/**
 * entry: a brand, bank, dish or line icon from meta.json; kind: "brand" | "bank" | "dish" | "line".
 * Returns the file's text, or null when there is no logo file yet.
 */
export function componentSource(entry, kind, logosDir, { ts = true } = {}) {
  if (kind === "line") return entry.logo ? lineSource(entry, logosDir, ts) : null;
  const name = componentName(entry.id);
  const T = (s) => (ts ? s : "");
  const quote = JSON.stringify;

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
    return head + (ts ? `import type { ImgHTMLAttributes } from "react";\n` : "") + `
const src = ${quote(dataUri(logosDir, entry.logo.file))};
${T(`
export type ${name}Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Tile side in px. */
  size?: number;
  /** Corner radius in px. Default: 24% of size. */
  radius?: number;
};
`)}
/** ${entry.name}: square tile, brand colour ${entry.background}. */
export function ${name}({ size = 40, radius, alt = ${quote(entry.name)}, style, ...props }${T(`: ${name}Props`)}) {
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
