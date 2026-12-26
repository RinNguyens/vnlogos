// Matcha logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAuODEgMC41IDIzLjAyIDIzIj48cGF0aCBmaWxsPSIjMDBiOTZkIiBkPSJNMTcuOCAzLjE3YS4yLjIgMCAwIDEtLjIzLjA4Yy0xLjMyLS42LTIuOTMtLjgtNC0uOC0zLjggMC03LjYgMS44NS03LjYgNC45YTIuOTYgMi45NiAwIDAgMCAzLjAyIDMuMDJjMS45OCAwIDMuNDYtMS40NSA0LjY1LTIuNzcgMS4wNy0xLjIgMi4zMy0yLjUxIDQuMTItMi41MWEzLjMgMy4zIDAgMCAxIDMuMzYgMy40YzAgMy4wNy0zLjcgNi41My04LjgzIDYuNTNzLTguODQtMi43NC04Ljg0LTYuNTRjMC0zLjU1IDQuMjItNi43NSA4Ljg0LTYuNzUgMi4zNiAwIDQuMTMuNDkgNS40NCAxLjJxLjE0LjA5LjA4LjI0TTEyLjMuNWExMS41IDExLjUgMCAwIDAgMCAyM2M2LjMyIDAgMTEuNTQtNS4xNSAxMS41NC0xMS41M1MxOC42Ny41IDEyLjI5LjUiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAuODEgMC41IDIzLjAyIDIzIj48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xNy44IDMuMTdhLjIuMiAwIDAgMS0uMjMuMDhjLTEuMzItLjYtMi45My0uOC00LS44LTMuOCAwLTcuNiAxLjg1LTcuNiA0LjlhMi45NiAyLjk2IDAgMCAwIDMuMDIgMy4wMmMxLjk4IDAgMy40Ni0xLjQ1IDQuNjUtMi43NyAxLjA3LTEuMiAyLjMzLTIuNTEgNC4xMi0yLjUxYTMuMyAzLjMgMCAwIDEgMy4zNiAzLjRjMCAzLjA3LTMuNyA2LjUzLTguODMgNi41M3MtOC44NC0yLjc0LTguODQtNi41NGMwLTMuNTUgNC4yMi02Ljc1IDguODQtNi43NSAyLjM2IDAgNC4xMy40OSA1LjQ0IDEuMnEuMTQuMDkuMDguMjRNMTIuMy41YTExLjUgMTEuNSAwIDAgMCAwIDIzYzYuMzIgMCAxMS41NC01LjE1IDExLjU0LTExLjUzUzE4LjY3LjUgMTIuMjkuNSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MatchaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Matcha, brand colour #00B96D. */
export function MatchaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Matcha", style, ...props }: MatchaLogoProps) {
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

export default MatchaLogo;
