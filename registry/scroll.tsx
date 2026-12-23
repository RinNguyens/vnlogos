// Scroll logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZlZWRhIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48ZyBmaWxsPSJub25lIj48cGF0aCBmaWxsPSIjZmZlZWRhIiBkPSJNMTgyLjcgMTQ4LjFWNjcuNmExMi4zIDEyLjMgMCAwIDAtMTIuMy0xMi4ySDg1LjJhMzMuNSAzMy41IDAgMCAwLTMzIDMzLjMgMzIgMzIgMCAwIDAgMTMgMjYuMmwzLjQgMi4xYzQgMi41IDguNSAzLjcgOC41IDMuN3Y0OC4xcTAgMy41IDEgNi41YzEuOCA2LjggNi42IDEyIDEzIDE0LjVxNC4zIDEuNyA5LjEgMS44bDY4IC4zYTI0LjQgMjQuNCAwIDAgMCAyNC41LTI0LjNjMC04LTQtMTUtMTAtMTkuNSIvPjxwYXRoIGZpbGw9IiNlYmMyOGUiIGQ9Ik0xODQuNCAxNjguMmExNiAxNiAwIDAgMS0xNi4yIDE1LjVsLTQ2LjgtLjJhMjQgMjQgMCAwIDAgNi0xNS44YzAtOS41LTUuNy0xNi01LjctMTZoNDYuNmM4LjkgMCAxNi4yIDcuMiAxNi4yIDE2eiIvPjxwYXRoIGZpbGw9IiMxMDEwMTAiIGQ9Ik02OS43IDEwOGMtNS40LTUtOS4yLTExLjUtOS4yLTE5LjJWODhhMjUuNCAyNS40IDAgMCAxIDI0LjgtMjQuMmg4NS4xYzIuMiAwIDQgMS42IDQgMy44djcxLjFhMjYgMjYgMCAwIDEgOC4zIDN2LTc0YTEyLjMgMTIuMyAwIDAgMC0xMi4zLTEyLjJIODUuMmEzMy41IDMzLjUgMCAwIDAtMzMgMzMuM2MwIDEwLjYgNC44IDE5LjYgMTIuOCAyNiAuNS40IDEgMSAyLjUgMWE0IDQgMCAwIDAgNC4xLTQuMmMwLTEuOC0uOC0yLjQtMi0zLjUiLz48cGF0aCBmaWxsPSIjMTAxMDEwIiBkPSJNMTY4LjIgMTQzLjRoLTY2LjdhOCA4IDAgMCAwLTguMSA4djkuNWE4LjUgOC41IDAgMCAwIDguMyA4LjFoNXYtOGgtNXYtOS4zaDIuOGM4LjQgMCAxNC42IDcuNyAxNC42IDE2IDAgNy4zLTYuOCAxNi43LTE4IDE1LjlhMTcgMTcgMCAwIDEtMTUuNi0xNlY4Ny41YzAtMy43LTMtNi42LTYuNi02LjZoLTYuN1Y4OWg1djc4LjdjLS4zIDE2IDExLjUgMjQgMjMuOCAyNGw2Ny4zLjNhMjQuNCAyNC40IDAgMCAwIDI0LjUtMjQuM2MwLTEzLjQtMTEtMjQuMy0yNC42LTI0LjNtMTYuMiAyNC44YTE2IDE2IDAgMCAxLTE2LjIgMTUuNWwtNDYuOC0uMmEyNCAyNCAwIDAgMCA2LTE1LjhjMC05LjUtNS43LTE2LTUuNy0xNmg0Ni42YzguOSAwIDE2LjIgNy4yIDE2LjIgMTZ6bS0zNC4yLTc3LjdIMTAwdi04LjJoNTAuM2MyLjMgMCA0LjIgMS44IDQuMiA0cy0xLjkgNC4yLTQuMiA0LjIiLz48cGF0aCBmaWxsPSIjMTAxMDEwIiBkPSJNMTUwLjIgMTI5LjFIMTAwVjEyMWg1MC4zYzIuMyAwIDQuMiAxLjggNC4yIDQuMXMtMS45IDQuMS00LjIgNC4xbTguOC0xOS40SDk5Ljl2LTguMkgxNTljMi4zIDAgNC4yIDEuOCA0LjIgNC4xYTQgNCAwIDAgMS00LjEgNC4xIi8+PC9nPjwvc3ZnPgo=";

export type ScrollLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Scroll, brand colour #FFEEDA. */
export function ScrollLogo({ size = 48, alt = "Scroll", style, ...props }: ScrollLogoProps) {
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

export default ScrollLogo;
