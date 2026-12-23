// Starpower logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTIxLjEgMjUuOGExMDEuNiAxMDEuNiAwIDAgMC05NS40IDgyLjZjLTEgNS45LTEuMiA4LTEuNCAxNi43czAgMTAuNC42IDExIDEwLjguNiAxMS4zLjFjLjItLjIuMy0xLjguMS02LjJhODguOSA4OC45IDAgMCAxIDE2OS40LTQwLjljMiA0LjQgMi4yIDUgMS45IDUuNnMtNjYuMi44LTY2LjkuMWMtLjQtLjMtLjQtMS41LS41LTI0LjhWNDUuNmgtLjdjLS41IDAtMS4yLjgtNCA0LjZsLTMwLjMgNDAuNGMtMzAuNCA0MC42LTMwLjUgNDAuNy0zMC40IDQxLjV2LjVsMzguNC4xYzM3LjkgMCAzOSAwIDM5IC44bC0xMC4xIDEzLjgtMTggMjRjLTEuNiAyLjItMS42IDIuMy0xLjYtMTEuOCAwLTkuMyAwLTEyLjUtLjMtMTIuNy0uNS0uNS05NS0uNC05NS40IDBzLS4yIDEuNyAxIDZhMTAyIDEwMiAwIDAgMCAzNi40IDU0LjMgMTAyIDEwMiAwIDAgMCA2OSAyMC40YzE5LjctMS43IDM3LjctOC40IDUyLjgtMTkuOWw0LjMtMy4yYTEwMiAxMDIgMCAwIDAgMzYuMS04MS42Yy0uMy02LjQuMy01LjgtNi41LTUuOHEtNS4zIDAtNS42LjMtLjMuMS0uMSA3YTg4IDg4IDAgMCAxLTQ3LjYgODEuM0E4OC43IDg4LjcgMCAwIDEgNTAgMTc0LjFhNTcgNTcgMCAwIDEtNy4zLTE1LjJjLjQtLjUgNjctLjYgNjcuNC0uMS4yLjIuMyA2IC4zIDI0LjYgMCAyNi45IDAgMjUuOSAxLjUgMjRhMjcyIDI3MiAwIDAgMCAxMS44LTE1LjRsNDcuMy02My4yYzIuOC0zLjYgNC45LTYuOCA0LjktNy4yIDAtLjggMC0uOC0zOS0uOS0zNiAwLTM4LjQtLjEtMzguNC0uNWE4NTQgODU0IDAgMCAxIDI5LjEtMzguOGMuNCAwIC40LjkuNSAxMi43LjIgMTAuOS4yIDEyLjcuNiAxMi45LjIuMiAxOC4yLjMgNDcuNC4zIDQyLjQgMCA0Ny0uMSA0Ny40LS41LjYtLjUuNS0uNy0uNS00LjVhMTAzIDEwMyAwIDAgMC0xOS44LTM5LjZBMTAzIDEwMyAwIDAgMCAxMjEgMjUuOCIvPjwvc3ZnPgo=";

export type StarpowerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Starpower, brand colour #000000. */
export function StarpowerLogo({ size = 48, alt = "Starpower", style, ...props }: StarpowerLogoProps) {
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

export default StarpowerLogo;
