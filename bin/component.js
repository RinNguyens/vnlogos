// Writes the source of a standalone React logo component, used by `npx vnlogos add` and by
// the shadcn registry the website publishes. The logo is embedded as a data URI, so the
// file works in any React setup with nothing else to copy.
import { readFileSync } from "node:fs";
import { join } from "node:path";

/** "7-eleven" → "Logo7Eleven"; "highlands" → "HighlandsLogo". */
export function componentName(id) {
  const pascal = id.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());
  return /^\d/.test(pascal) ? `Logo${pascal}` : `${pascal}Logo`;
}

function dataUri(logosDir, file) {
  const bytes = readFileSync(join(logosDir, file));
  const mime = file.endsWith(".svg") ? "image/svg+xml" : "image/png";
  return `data:${mime};base64,${bytes.toString("base64")}`;
}

/**
 * entry: a brand, bank or dish from meta.json; kind: "brand" | "bank" | "dish".
 * Returns the file's text, or null when there is no logo file yet.
 */
export function componentSource(entry, kind, logosDir, { ts = true } = {}) {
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
