// Kaia logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImthaWEtYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzA0MDQwNCIvPjxnIGNsaXAtcGF0aD0idXJsKCNrYWlhLWMpIj48cGF0aCBmaWxsPSIjYmZmMDA5IiBkPSJNMTI3LjUgNTMuNmEzNC41IDM0LjUgMCAwIDAtMjguOCA0NC42cS45IDMuMy42IDMuNWMtLjEuMy0xLjMgMS0yLjYgMS43LTcgMy43LTEyIDguMy0xNi4yIDE0LjZhNDcgNDcgMCAwIDAtNy41IDE5LjUgNzAgNzAgMCAwIDAgLjIgMTcuNCA0NSA0NSAwIDAgMCAxOS43IDMwLjhjNC40IDIuOSA4LjQgNC41IDE1LjEgNiA0LjQgMSAxMiAxIDE2LjYgMHE5LTEuOSAxNC4zLTZjMi45LTIuMyAzLTIuMyAzLjYtMS44LjQuNC41LjguNSAzIDAgMi44LjMgMy42IDEuNCAzLjYgNy40LjEgMjIuNCAwIDIyLjgtLjJsLjctLjdjMC0uMy4yLTcwLjcuMS05MC4ycTAtLjQtLjUtLjljLS41LS41LS44LS41LTE4LS41LTEwLjMgMC0xOC4zLS4xLTE5LjMtLjJhMTAgMTAgMCAwIDEtNS4zLTE3LjNjMi44LTIuNSAzLjgtMi43IDE0LjYtMi43IDguNyAwIDkgMCA5LjYtLjZsLjctLjV2LTExYzAtNi0uMS0xMS4xLS4yLTExLjMtLjQtMS0xLjEtMS4xLTEwLjQtMS4xLTQuOCAwLTEwLjEuMi0xMS43LjNtMTUuOCA2OS40Yy41LjUuNS42LjQgMTNzLS4xIDEyLjQtLjggMTQuOWEyMiAyMiAwIDAgMS02LjggMTEuNyAyMCAyMCAwIDAgMS05LjEgNS4zbC0yLjkuOS00LjMtLjFhMTggMTggMCAwIDEtOS40LTIgMjMgMjMgMCAwIDEtMTMuMi0xOC4xcS0xLjItMTEuMSA2LjUtMTkuMWEyNCAyNCAwIDAgMSAxMi43LTYuOCA0NDIgNDQyIDAgMCAxIDI2LjkuMyIvPjwvZz48L3N2Zz4K";

export type KaiaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Kaia, brand colour #BFF009. */
export function KaiaLogo({ size = 48, alt = "Kaia", style, ...props }: KaiaLogoProps) {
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

export default KaiaLogo;
