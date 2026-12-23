// Infinex logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmU2ZjM5IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMTAxMTE0IiBkPSJNMzcuNyA1OC4yYy0uMi40LS4yIDEzMy4xIDAgMTMzLjYuMS42IDEyNyAuNyAxMjcuNS4xLjItLjIuMy0xMC4yLjMtNDMuM3YtNDNsLS42LS40Yy0uOS0uNy0zMi4yLS43LTMyLjcgMC0uNC40LS40IDIuNi0uNCAyNi43IDAgMjAtLjEgMjYuMy0uNCAyNi41LS40LjUtNTkuNC41LTU5LjkgMC0uMi0uMi0uMi0xMS43LS4yLTUwLjIgMC0zOC40LS4xLTUwLS4zLTUwLjItLjYtLjUtMzMuMS0uNC0zMy4zLjFtNDcuMS0uMmMtLjIuMy0uMyAxMC4zLS4zIDQzLjR2NDNsLjUuNGMxIC43IDMyLjMuNiAzMi44IDAgLjQtLjQuNS0yLjcuNS0yNi43IDAtMjAgMC0yNi4zLjMtMjYuNS40LS41IDU5LjQtLjUgNTkuOSAwIC4yLjIuMyAxMS43LjMgNTAuMiAwIDM4LjQgMCA1MCAuMyA1MC4xLjUuNiAzMyAuNSAzMy4zIDBzLjItMTMzLjIgMC0xMzMuNy0xMjctLjctMTI3LjYtLjIiLz48L3N2Zz4K";

export type InfinexLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Infinex, brand colour #FE6F39. */
export function InfinexLogo({ size = 48, alt = "Infinex", style, ...props }: InfinexLogoProps) {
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

export default InfinexLogo;
