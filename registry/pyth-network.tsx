// Pyth Network logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAuNzUgMC43NSAyNDguNSAyNDguNSI+PGRlZnM+PGNsaXBQYXRoIGlkPSJweXRoLW5ldHdvcmstYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjQuMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNC4yNSIgZmlsbD0iI2U2ZGFmZSIvPjxnIGNsaXAtcGF0aD0idXJsKCNweXRoLW5ldHdvcmstYykiPjxwYXRoIGZpbGw9IiMyNDIzMzUiIGQ9Ik0xMjIuMzggNTAuNjVjLTMxLjYzIDMuMTUtNTUuOSAyNy40Mi01OC42MyA1OC42LS4xNSAxLjY3LS4yNSAxMy4zNS0uMjUgMjcuOTUgMCAyMi43My4wNSAyNS4xNS40IDI1Ljg3LjUuOTUgMTMuNzUgMTQuMzYgMTQuNCAxNC41OCAxLjIzLjM3IDEuMTggMS44NyAxLjI4LTM0LjEuMDctMzYuNDMgMC0zNC40MyAxLjQyLTQwLjMzIDUuMDUtMjEuMyAyNC42LTM2LjYyIDQ2LjYyLTM2LjU3YTQ4LjEgNDguMSAwIDAgMSA0NS4wMyA2NS42NWMtNi41NSAxNy4yMi0yMi45IDI5LjItNDEuNzIgMzAuNTgtMy4zOC4yNC0zLjE4LS4yOC0zLjE4IDguMTkgMCA4LjQtLjE1IDcuOTMgMi43OCA3LjkzIDUuMjUtLjAzIDEzLjk3LTEuNzUgMTkuNTktMy44OCAyMi4wOC04LjM1IDM3LjYzLTI3LjYyIDQxLjI4LTUxLjEyLjYzLTQuMDUuNjUtMTMuOS4wMy0xOC4xMi00LjItMjguNDEtMjUuODEtNTAuMjYtNTQuMDUtNTQuNjYtMy4xMy0uNS0xMi4zMy0uODQtMTUtLjU3bS0xLjQ1IDMyLjdjLTEzLjM4IDMuMjUtMjMuMzMgMTMuOTctMjQuOSAyNi43Ny0uNDUgMy43Ni0uMzggODQuNDUuMDcgODUuMzMuNDMuNzcgMTQuMTggMTQuNTUgMTQuNTIgMTQuNTUgMS4wNi0uMDMgMSAyLjIyIDEuMTMtNDkuNDMuMTMtNDYuNzUuMTUtNDkgLjU4LTUwLjMyIDMuMS05LjIgMTIuOTUtMTMuOTMgMjEuNTUtMTAuMzMgNy4zNyAzLjExIDExLjQ3IDExLjM2IDkuNCAxOC45Ni0xLjY4IDYuMDctNi4zOCAxMC4zOS0xMi43NSAxMS43Mi0yLjk1LjYtMi43OC4wOC0yLjc4IDguMzMgMCA4Ljk1LS4yNyA4LjQ1IDQuNSA3LjY5IDkuNTgtMS41MiAxNy41LTYuNjUgMjIuNi0xNC41NSAxLjE4LTEuODIgMS41NS0yLjYyIDMuMDUtNi4yNyAyLjcyLTYuNjggMi40OC0xNi42LS42LTIzLjczLTMuOTUtOS4xOS0xMi4xLTE2LTIyLjMtMTguNjItMy4xNy0uODMtMTAuODgtLjg4LTE0LjA3LS4xIi8+PC9nPjwvc3ZnPgo=";

export type PythNetworkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Pyth Network, brand colour #E6DAFE. */
export function PythNetworkLogo({ size = 48, alt = "Pyth Network", style, ...props }: PythNetworkLogoProps) {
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

export default PythNetworkLogo;
