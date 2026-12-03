// Poetry logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2MGE1ZmEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIxLjYwNCAwYTE5LjE0IDE5LjE0IDAgMCAxLTUuMjY4IDEzLjIxM0wyLjM5NiAwbDEzLjU4MyAxMy41ODNhMTkuMTUgMTkuMTUgMCAwIDEtMTMuNTgzIDUuNjI0VjB6bS0xLjkxMSAxNy4yOTdBMjQuNDYgMjQuNDYgMCAwIDEgNy4xODkgMjRsLTQuMDUzLTQuMDUzYTE5LjkgMTkuOSAwIDAgMCAxMy4zNy01LjgzOHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNjA0IDBhMTkuMTQgMTkuMTQgMCAwIDEtNS4yNjggMTMuMjEzTDIuMzk2IDBsMTMuNTgzIDEzLjU4M2ExOS4xNSAxOS4xNSAwIDAgMS0xMy41ODMgNS42MjRWMHptLTEuOTExIDE3LjI5N0EyNC40NiAyNC40NiAwIDAgMSA3LjE4OSAyNGwtNC4wNTMtNC4wNTNhMTkuOSAxOS45IDAgMCAwIDEzLjM3LTUuODM4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type PoetryLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Poetry, brand colour #60A5FA. */
export function PoetryLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Poetry", style, ...props }: PoetryLogoProps) {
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

export default PoetryLogo;
