// Threshold Network logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjN2QwMGZlIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMzUuOCA3NWMtLjQuNS0uNCAxOC44IDAgMTkuMi4yLjIgNy4yLjMgMjkuNy4zSDk1bC4xLS42YTE2NCAxNjQgMCAwIDAtLjItMTguNmwtLjQtLjVINjUuM2E0MzUgNDM1IDAgMCAwLTI5LjUuM203OS41IDBhNTUgNTUgMCAwIDAtLjMgMTB2OS41SDk1LjN2OS42YzAgNS4zLS4xIDkuOC0uMiAxMC0uMS40LTMgLjQtMjkuNi40YTQ0MiA0NDIgMCAwIDAtMjkuNy4zYy0uNC40LS40IDE4LjcgMCAxOS4xczU4LjguNSA1OS4yIDBjLjItLjMuMy0yLjkuMi05Ljh2LTkuNWg5LjlsOS45LS4xdjkuOWwtLjEgOS45aC05LjVxLTkuNiAwLTkuOC4zYy0uNS4zLS41IDU4LjcgMCA1OS4xczE4LjcuNCAxOS4xIDBjLjItLjIuMy03LjEuMy0yOS42IDAtMjguNyAwLTI5LjMuNS0yOS42LjctLjMgMTguMy0uMyAxOSAwIC41LjMuNS44LjUgMjkuNiAwIDIyLjUgMCAyOS40LjMgMjkuNi41LjUgMTguOC40IDE5LjItLjEuNi0uNy42LTU4LjMgMC01OS0uMy0uMy0xLjEtLjQtOS44LS4zSDEzNXYtOS45bC0uMS05LjloMjB2OS40bC4xIDkuOWMuMi40IDEuOC40IDI5LjUuNCAyMi41IDAgMjkuNCAwIDI5LjYtLjIuNC0uNS40LTE4LjggMC0xOS4yLS4yLS4yLTcuMi0uMy0yOS43LS4zSDE1NXYtOS43YzAtNCAwLTgtLjItOC44bC0uMS0xLjVIMTM1Vjg1YzAtNy4xIDAtOS42LS4zLTkuOS0uMi0uMi0yLjctLjItOS43LS4ycy05LjUgMC05LjcuM20xOS43IDI5LjV2MTBoLTIwdi0yMGgyMHptMjAuMy0yOS40YTU1IDU1IDAgMCAwLS4zIDkuOHY5LjZoMjkuNGMyMi42IDAgMjkuNiAwIDI5LjgtLjNzLjMtMi43LjMtOS42IDAtOS4zLS4zLTkuNWMtLjQtLjUtNTguNS0uNS01OC45IDAiLz48L3N2Zz4K";

export type ThresholdNetworkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Threshold Network, brand colour #7D00FE. */
export function ThresholdNetworkLogo({ size = 48, alt = "Threshold Network", style, ...props }: ThresholdNetworkLogoProps) {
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

export default ThresholdNetworkLogo;
