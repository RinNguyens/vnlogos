// Continue logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii02LjEgLTYuMSAzMTIuMiAzMTIuMiI+PHRpdGxlPkNvbnRpbnVlPC90aXRsZT48ZyBjbGlwLXBhdGg9InVybCgjY29udGludWUtZGV2LWEpIj48cGF0aCBmaWxsPSIjZjNmM2YzIiBkPSJNMzAwIDE1MGExNTAgMTUwIDAgMSAwLTMwMCAwIDE1MCAxNTAgMCAwIDAgMzAwIDAiLz48cGF0aCBmaWxsPSIjMzMzMzNiIiBkPSJtMjA3IDkyLjgtOS4yIDE2IDIzLjIgNDAuMXEuMy41LjMgMSAwIC43LS4zIDFsLTIzLjIgNDAuMyA5LjIgMTYgMzMtNTcuM3ptLTEyLjggMTMuOSA5LjItMTZIMTg1bC05LjIgMTZ6bS0xOC40IDQuMSAyMS41IDM3LjFoMTguNGwtMjEuNS0zNy4xem0xOC40IDc4LjQgMjEuNS0zNy4yaC0xOC40bC0yMS41IDM3LjJ6bS0xOC40IDQuMSA5LjIgMTUuOWgxOC40bC05LjItMTUuOXptLTYyLjMgMTkuOGEyIDIgMCAwIDEtMS44LTFsLTIzLjItNDAuM0g3MGwzMyA1Ny4yaDY2bC05LjEtMTUuOXptNTAtMiA5LjIgMTUuOEwxODIgMjExbC05LjItMTZ6bTUuNy0xOGgtNDNsLTkuMSAxNS45SDE2MHptLTQ2LjUtMi4xLTIxLjUtMzcuMi05LjIgMTYgMjEuNSAzNy4xem0tNTIuNi0yMy4zaDE4LjNsOS4yLTE2SDc5LjN6TTExMS42IDg4bC44LS43cS41LS4zIDEtLjNIMTYwbDkuMi0xNS45aC02Nkw3MCAxMjguMmgxOC40em0tMTQgNjAuMy05LjItMTZINzAuMWw5LjIgMTZ6bTE1LjgtNTUuMS0yMS40IDM3IDkuMiAxNiAyMS40LTM3LjJ6bTQ2LjUtMkgxMTdsOS4yIDE1LjloNDN6bTEyLjggMTMuOCA5LjMtMTYtOS4yLTE2LTkuMiAxNnoiLz48L2c+PGRlZnM+PGNsaXBQYXRoIGlkPSJjb250aW51ZS1kZXYtYSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGgzMDB2MzAwSDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PC9zdmc+Cg==";

export type ContinueDevLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Continue, brand colour #33333B. */
export function ContinueDevLogo({ size = 48, alt = "Continue", style, ...props }: ContinueDevLogoProps) {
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

export default ContinueDevLogo;
