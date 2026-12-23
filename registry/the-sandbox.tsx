// The Sandbox logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMDBhZGVmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNzkuNCA0OWMtLjMuMS0zLjkgMy42LTggNy43TDY0IDY0LjJWMTI1bDcuNiA3LjcgNy43IDcuNmgzMC4yYzE2LjUgMCAzMC4zLjIgMzAuNC4yLjMuMS4zIDMuMy4zIDE1IDAgMTQuNSAwIDE0LjktLjQgMTUuMi0uOC4zLTI5IC4zLTI5LjYtLjEtLjQtLjMtLjUtMS4xLS41LTcuNnYtN0g2NHYxNWwtLjEgMTUuMSA3LjcgNy43IDcuNyA3LjdoOTEuMmw3LjctNy43IDcuNy03Ljd2LTYxbC03LjYtNy41LTcuNi03LjZoLTI4LjZjLTE1LjcgMC0yOS40LS4xLTMwLjQtLjJsLTItLjJWOTQuOGMwLTEzLjggMC0xNSAuNC0xNS4yLjMtLjMgMy43LS4zIDE0LjgtLjNzMTQuNSAwIDE0LjguMy40IDEgLjUgNy41djcuM2wxLjQuMmMxLjguMiA0My42LjEgNDQtLjIuMi0uMS4zLTMuNS4zLTE1LjJ2LTE1bC03LjYtNy43LTcuNy03LjZoLTQ1LjRjLTI1LS4xLTQ1LjYgMC00NiAuMSIvPjwvc3ZnPgo=";

export type TheSandboxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** The Sandbox, brand colour #00ADEF. */
export function TheSandboxLogo({ size = 48, alt = "The Sandbox", style, ...props }: TheSandboxLogoProps) {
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

export default TheSandboxLogo;
