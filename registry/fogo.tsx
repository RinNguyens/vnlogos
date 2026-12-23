// Fogo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImZvZ28tYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iI2ZmM2QwMCIvPjxnIGNsaXAtcGF0aD0idXJsKCNmb2dvLWMpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTE0LjggNTgtNCAxNS4xYy0yIDguMi0zLjYgMTUtMy44IDE1LjNsLS4yLjZIOTUuM2E2MyA2MyAwIDAgMC0xMS43LjNjLS4zLjQtOS44IDM4LjUtMTAuMiA0MC42LS40IDIuNCAxLjMgNi4xIDMuNSA3LjYgMi4zIDEuNCAyLjcgMS41IDE0IDEuNWwxMC40LjEtMS41IDctOS4yIDM2LjYtNy4zIDMwLjJjMCAuMyAzLjgtMy41IDEwLjItMTAuM2wxMi41LTEzLjJjMTQuNi0xNS4zIDQwLjctNDMgNDEuMy00NCAyLjYtNCAuOS05LjgtMy41LTExLjlsLTEuNC0uNi0xNi4yLS4yYTczIDczIDAgMCAxLTE2LS40YzAtMSA4LjktMzYuNSA5LjEtMzYuOHM1LjYtLjIgMjUuNi0uMmgyNS4zbC4zLS42YTQ4NiA0ODYgMCAwIDAgNi45LTI5LjRxLS42LTQuNS00LjYtNi43bC0xLjQtLjctMjguMi0uMWMtMjIuOSAwLTI4LjIgMC0yOC40LjMiLz48L2c+PC9zdmc+Cg==";

export type FogoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Fogo, brand colour #FF3D00. */
export function FogoLogo({ size = 48, alt = "Fogo", style, ...props }: FogoLogoProps) {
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

export default FogoLogo;
