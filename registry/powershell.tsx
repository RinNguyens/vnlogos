// PowerShell logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48dGl0bGU+UG93ZXJTaGVsbDwvdGl0bGU+PGxpbmVhckdyYWRpZW50IGlkPSJwb3dlcnNoZWxsLWEiIHgxPSI5NS4xIiB4Mj0iMjYuOSIgeTE9IjkxLjgiIHkyPSIzMC44IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdHlsZT0ic3RvcC1jb2xvcjojNTM5MWZlIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdHlsZT0ic3RvcC1jb2xvcjojM2U2ZGJmIi8+PC9saW5lYXJHcmFkaWVudD48cGF0aCBmaWxsPSJ1cmwoI3Bvd2Vyc2hlbGwtYSkiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTkuNSAxMDlhNSA1IDAgMCAxLTQtMS44IDUgNSAwIDAgMS0uOC00LjVsMTcuOC03Ny45YTggOCAwIDAgMSA3LjEtNS44aDg4LjlhNSA1IDAgMCAxIDQgMS44cTEuNCAxLjkuOCA0LjVsLTE3LjggNzcuOWE4IDggMCAwIDEtNy4xIDUuOHoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjxsaW5lYXJHcmFkaWVudCBpZD0icG93ZXJzaGVsbC1iIiB4MT0iMjYuMiIgeDI9IjkzLjciIHkxPSIzMCIgeTI9IjkwLjciIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0eWxlPSJzdG9wLWNvbG9yOiM1MzkxZmUiLz48c3RvcCBvZmZzZXQ9IjEiIHN0eWxlPSJzdG9wLWNvbG9yOiMzZTZkYmYiLz48L2xpbmVhckdyYWRpZW50PjxwYXRoIGZpbGw9InVybCgjcG93ZXJzaGVsbC1iKSIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMjkuNiAyMGg4OC45YzIuOCAwIDQuNSAyLjMgMy45IDVsLTE3LjkgNzhjLS42IDIuNy0zLjQgNS02LjEgNWgtODljLTIuNyAwLTQuNC0yLjMtMy44LTVsMTcuOS03OGMuNi0yLjcgMy40LTUgNi4xLTUiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGZpbGw9IiMyYzU1OTEiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTY0LjIgODcuNmgyMS42YzIuNSAwIDQuNSAyIDQuNSA0LjcgMCAyLjYtMiA0LjgtNC41IDQuOEg2NC4yYTQuNyA0LjcgMCAwIDEtNC42LTQuOGMwLTIuNiAyLTQuNyA0LjYtNC43bTE0LTIxLjFxLS42IDEtMi41IDIuNUwzNS42IDk3LjhhNSA1IDAgMCAxLTctMS4zIDUgNSAwIDAgMSAuOS03LjFsMzYuMS0yNi4ydi0uNUw0MyAzOC41YTUgNSAwIDAgMSAuNC03LjEgNSA1IDAgMCAxIDcuMiAwbDI3LjIgMjlhNSA1IDAgMCAxIC41IDYiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTc3LjIgNjUuNXEtLjYgMS0yLjUgMi41TDM0LjYgOTYuOGE1IDUgMCAwIDEtNy0xLjMgNSA1IDAgMCAxIC45LTcuMWwzNi4xLTI2LjJ2LS41TDQyIDM3LjVhNSA1IDAgMCAxIC40LTcuMSA1IDUgMCAwIDEgNy4yIDBsMjcuMiAyOWE1IDUgMCAwIDEgLjUgNk02My42IDg3aDIxLjZjMi41IDAgNC41IDIgNC41IDQuNXMtMiA0LjUtNC41IDQuNUg2My41QzYxIDk2IDU5IDk0IDU5IDkxLjVzMi00LjUgNC41LTQuNSIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+Cg==";

export type PowershellLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** PowerShell, brand colour #2C5591. */
export function PowershellLogo({ size = 48, alt = "PowerShell", style, ...props }: PowershellLogoProps) {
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

export default PowershellLogo;
