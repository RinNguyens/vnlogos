// Retool logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJldG9vbDwvdGl0bGU+PHBhdGggZmlsbD0iIzI2MjYyNiIgZD0iTTI0NC4zIDIxMy4zYzYuNCAwIDExLjcgNS4zIDExLjcgMTEuOHY3LjRjMCAxMy0xMC41IDIzLjUtMjMuNSAyMy41aC05MS43Yy0xMyAwLTIzLjUtMTAuNS0yMy41LTIzLjV2LTcuNGMwLTYuNSA1LjMtMTEuOCAxMS44LTExLjh6bS0xMS44LTEyOGMxMyAwIDIzLjUgMTAuNSAyMy41IDIzLjV2NjAuOGMwIDYuNS01LjMgMTEuNy0xMS43IDExLjdIMjMuNUMxMC41IDE4MS4zIDAgMTcwLjggMCAxNThWOTdjMC02LjUgNS4zLTExLjggMTEuNy0xMS44ek0xMTUuMiAwYzEzIDAgMjMuNSAxMC41IDIzLjUgMjMuNXYxOC4xYzAgNi41LTUuMyAxMS43LTExLjggMTEuN0gxMS43QzUuMyA1My4zIDAgNDguMSAwIDQxLjZWMjMuNUMwIDEwLjUgMTAuNSAwIDIzLjUgMHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJldG9vbDwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI0NC4zIDIxMy4zYzYuNCAwIDExLjcgNS4zIDExLjcgMTEuOHY3LjRjMCAxMy0xMC41IDIzLjUtMjMuNSAyMy41aC05MS43Yy0xMyAwLTIzLjUtMTAuNS0yMy41LTIzLjV2LTcuNGMwLTYuNSA1LjMtMTEuOCAxMS44LTExLjh6bS0xMS44LTEyOGMxMyAwIDIzLjUgMTAuNSAyMy41IDIzLjV2NjAuOGMwIDYuNS01LjMgMTEuNy0xMS43IDExLjdIMjMuNUMxMC41IDE4MS4zIDAgMTcwLjggMCAxNThWOTdjMC02LjUgNS4zLTExLjggMTEuNy0xMS44ek0xMTUuMiAwYzEzIDAgMjMuNSAxMC41IDIzLjUgMjMuNXYxOC4xYzAgNi41LTUuMyAxMS43LTExLjggMTEuN0gxMS43QzUuMyA1My4zIDAgNDguMSAwIDQxLjZWMjMuNUMwIDEwLjUgMTAuNSAwIDIzLjUgMHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAyLjJBMi4yIDIuMiAwIDAgMSAyLjIgMGg4LjZBMi4yIDIuMiAwIDAgMSAxMyAyLjJ2MS43QTEuMSAxLjEgMCAwIDEgMTEuOSA1SDEuMUExLjEgMS4xIDAgMCAxIDAgMy45em0wIDYuOUExLjEgMS4xIDAgMCAxIDEuMSA4aDIwLjdhMi4yIDIuMiAwIDAgMSAyLjIgMi4ydjUuN2ExLjEgMS4xIDAgMCAxLTEuMSAxLjFIMi4yQTIuMiAyLjIgMCAwIDEgMCAxNC44em0xMSAxMmExLjEgMS4xIDAgMCAxIDEuMS0xLjFoMTAuOGExLjEgMS4xIDAgMCAxIDEuMSAxLjF2LjdhMi4yIDIuMiAwIDAgMS0yLjIgMi4yaC04LjZhMi4yIDIuMiAwIDAgMS0yLjItMi4yeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type RetoolLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Retool, brand colour #3D3D3D. */
export function RetoolLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Retool", style, ...props }: RetoolLogoProps) {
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

export default RetoolLogo;
