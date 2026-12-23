// Aerodrome logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iI2YxZjFmMSIvPjxnIGZpbGw9Im5vbmUiPjxwYXRoIGZpbGw9IiM4YzlmZmYiIGQ9Ik05Ny41IDkzYzMwLTMwLjEgNjYuNi00Mi4zIDgxLjYtMjcuM2EyMCAyMCAwIDAgMSAzLjcgNS4yYy0xNy4xLTguNy00OS40IDQtNzYuNCAzMVM2NyAxNjEgNzUuNSAxNzguMWEyMCAyMCAwIDAgMS01LjEtMy43Yy0xNS0xNS0yLjktNTEuNiAyNy4xLTgxLjZtLTExLjEgODguOGE2MiA2MiAwIDAgMCAzMC01LjUgMTI5IDEyOSAwIDAgMCAzMS44LTE5LjMgMTU2IDE1NiAwIDAgMCAzMi4yLTM1LjUgNTggNTggMCAwIDEtMTcuNiAzNi44bC0xLjcgMS43Yy0yNC45IDI0LjEtNTQuNCAzNS40LTcyLjYgMjkuMnoiLz48cGF0aCBmaWxsPSIjMTU0YWZhIiBkPSJNODAuNyA3Ni4xYzMwLTMwIDY2LjYtNDIuMiA4MS42LTI3LjJhMjAgMjAgMCAwIDEgMy43IDUuMmMtMTcuMS04LjctNDkuNCA0LTc2LjQgMzFzLTM5LjUgNTkuMS0zMC45IDc2LjNhMjAgMjAgMCAwIDEtNS4yLTMuN2MtMTUtMTUtMi44LTUxLjYgMjcuMi04MS42bTcuNSA4Ny4xcTUuNS0xLjUgMTEuNC0zLjlhMTI5IDEyOSAwIDAgMCAzMS44LTE5LjMgMTUyIDE1MiAwIDAgMCAxMi4xLTExcTExLjktMTIgMjAtMjQuNWE1OCA1OCAwIDAgMS0xNy41IDM2LjhsLS44LjktMSAuOGMtMTguNyAxOC4yLTQwLjIgMjkuMS01Ny40IDMwLjd6Ii8+PHBhdGggZmlsbD0iI2YxMCIgZD0iTTExNCAxMDkuN2MzMC0zMCA2Ni41LTQyLjIgODEuNS0yNy4yYTIwIDIwIDAgMCAxIDMuNyA1LjJjLTE3LjEtOC42LTQ5LjQgNC03Ni40IDMxUzgzLjMgMTc3LjggOTIgMTk1YTIwIDIwIDAgMCAxLTUuMi0zLjdjLTE1LTE1LTIuOC01MS41IDI3LjItODEuNk05MiAxOTVjMTAgNS42IDI0LjcgNC42IDQwLjgtMmExMjkgMTI5IDAgMCAwIDMxLjgtMTkuNCAxNTcgMTU3IDAgMCAwIDMyLjItMzUuNSA1OCA1OCAwIDAgMS0xNy42IDM2LjhsLS44LjktMSAuOWMtMjkuNyAyOC43LTY2IDM5LjMtODEuOCAyMy41QTIzIDIzIDAgMCAxIDkyIDE5NSIvPjwvZz48L3N2Zz4K";

export type AerodromeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Aerodrome, brand colour #FF1100. */
export function AerodromeLogo({ size = 48, alt = "Aerodrome", style, ...props }: AerodromeLogoProps) {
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

export default AerodromeLogo;
