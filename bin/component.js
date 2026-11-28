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
 * entry: a brand or bank from meta.json; kind: "brand" | "bank".
 * Returns the file's text, or null when there is no logo file yet.
 */
export function componentSource(entry, kind, logosDir, { ts = true } = {}) {
  const name = componentName(entry.id);
  const head = `// ${entry.name} logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify ${kind === "bank" ? "the bank" : "the brand"}, not to suggest endorsement.
`;
  const T = (s) => (ts ? s : "");
  const quote = JSON.stringify;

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
