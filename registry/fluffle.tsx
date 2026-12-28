// Fluffle logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDI2MC4zdjUxLjZoNjEuOGMxMy42IDAgMzYuMi05LjYgNDYuNi0xOC4zbDEwMC41LTgyLjlhMzYgMzYgMCAwIDEgNDEuMS0xLjNsNDMuMSAzMS4zYzYuOSA1IDE3LjQgNS4xIDI0LjEtLjRsMjMuMi0xOS4yYzMuNC0yLjggMi4zLTMuMyAyLjctNi43LTEuNy0yLjQtLjQtMS45LTMuNS00LjJsLTU5LTQyLjdjLTI5LjctMjEuNi03NS41LTIxLjEtMTA0IDIuNGwtMjQuOCAyMC41LTc1LjYgNjIuNWMtNC44IDQtMTQuNCA3LjQtMjAuNyA3LjR6bTE2OC45IDM3LjJjMS43IDIuNS40IDIgMy41IDQuMmw1OS41IDQzLjJhODggODggMCAwIDAgNjguNyAxMy4yYzE5LjUtNC4zIDI5LjctMTIgNDQuNy0yNC40bDkwLjEtNzQuNGEzNyAzNyAwIDAgMSAyMS4zLTcuNkg1MTJ2LTUxLjloLTU1YTg5IDg5IDAgMCAwLTUzLjUgMTguNWwtOTkuOSA4Mi41YTM2IDM2IDAgMCAxLTQyLjQgMS4ybC00Mi41LTMwLjhhMjAgMjAgMCAwIDAtMjQuNS45TDE3MiAyOTAuM2MtMy43IDMuMS0yLjcgMy4zLTMuMSA3LjIiLz48L3N2Zz4K";

export type FluffleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Fluffle, brand colour #000000. */
export function FluffleLogo({ size = 48, alt = "Fluffle", style, ...props }: FluffleLogoProps) {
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

export default FluffleLogo;
