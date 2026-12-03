// Roblox logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE4LjkyNiAyMy45OTggMCAxOC44OTIgNS4wNzUuMDAyIDI0IDUuMTA4Wk0xNS4zNDggMTAuMDlsLTUuMjgyLTEuNDUzLTEuNDE0IDUuMjczIDUuMjgyIDEuNDUzeiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE4LjkyNiAyMy45OTggMCAxOC44OTIgNS4wNzUuMDAyIDI0IDUuMTA4Wk0xNS4zNDggMTAuMDlsLTUuMjgyLTEuNDUzLTEuNDE0IDUuMjczIDUuMjgyIDEuNDUzeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguOTI2IDIzLjk5OCAwIDE4Ljg5MiA1LjA3NS4wMDIgMjQgNS4xMDhaTTE1LjM0OCAxMC4wOWwtNS4yODItMS40NTMtMS40MTQgNS4yNzMgNS4yODIgMS40NTN6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type RobloxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Roblox, brand colour #000000. */
export function RobloxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Roblox", style, ...props }: RobloxLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default RobloxLogo;
