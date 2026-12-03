// AMP logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDVhZjAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBjNi42MjggMCAxMiA1LjM3MyAxMiAxMnMtNS4zNzIgMTItMTIgMTJDNS4zNzMgMjQgMCAxOC42MjcgMCAxMlM1LjM3MyAwIDEyIDBtLS45MiAxOS4yNzggNS4wMzQtOC4zNzdhLjQ0LjQ0IDAgMCAwIC4wOTctLjI2OC40NTUuNDU1IDAgMCAwLS40NTUtLjQ1NWwtMi44NTEuMDA0LjkyNC01LjQ2OC0uOTI3LS4wMDMtNS4wMTggOC4zNjdzLS4xLjE4My0uMS4yOTFjMCAuMjUxLjIwNC40NTUuNDU1LjQ1NWwyLjgzMS0uMDA0LS45MDEgNS40NTh6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGM2LjYyOCAwIDEyIDUuMzczIDEyIDEycy01LjM3MiAxMi0xMiAxMkM1LjM3MyAyNCAwIDE4LjYyNyAwIDEyUzUuMzczIDAgMTIgMG0tLjkyIDE5LjI3OCA1LjAzNC04LjM3N2EuNDQuNDQgMCAwIDAgLjA5Ny0uMjY4LjQ1NS40NTUgMCAwIDAtLjQ1NS0uNDU1bC0yLjg1MS4wMDQuOTI0LTUuNDY4LS45MjctLjAwMy01LjAxOCA4LjM2N3MtLjEuMTgzLS4xLjI5MWMwIC4yNTEuMjA0LjQ1NS40NTUuNDU1bDIuODMxLS4wMDQtLjkwMSA1LjQ1OHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type AmpLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AMP, brand colour #005AF0. */
export function AmpLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AMP", style, ...props }: AmpLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default AmpLogo;
