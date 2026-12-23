// Maple Finance logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9Im1hcGxlLWZpbmFuY2UtYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iI2U3NWEyOCIvPjxnIGNsaXAtcGF0aD0idXJsKCNtYXBsZS1maW5hbmNlLWMpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTI4LjQgNDguMmMtLjIuNC4xLjUgNC4zIDJhNzEgNzEgMCAwIDEgMjguNCAxNy4zYzUuNSA1LjcgNy41IDkuOCA3LjUgMTUuMWExMSAxMSAwIDAgMS0yLjQgNy44Yy04LjYgMTMtNDAuNSAyMS05MC40IDIyLjlsLTguNS41LS41LjJ2Ni4zYzAgNS41IDAgNi4yLjQgNi40bDEwLjUtLjJjNDgtMS4zIDgxLjItOSA5Ni4xLTIyLjIgOC4yLTcuMSAxMS4zLTE4LjEgNy43LTI3LTUtMTEuOS0yMi42LTIyLjMtNDcuOS0yOC4yLTQuMy0xLTUtMS4yLTUuMi0uOW01Mi40IDY2LjZDMTYzIDEzMS4zIDEzMSAxMzkuMiA3Ny45IDE0MC4zYy02LjIgMC0xMS4zLjMtMTEuNS40bC0uMSA2LjV2Ni4ybDgtLjFjNTguNy0uNSA5Ni44LTExLjMgMTA2LjItMzAgMS42LTMuMyAzLjEtOS42IDIuMy0xMC4xIDAgMC0xIC42LTIgMS42bS40IDI3LjNhODkgODkgMCAwIDEtMzUuMyAxNy43Yy0xNy40IDQuOC0zNi43IDctNzAuOSA4LjJsLTggLjRjLS4yIDAtLjIgMS41LS4yIDYuNHY2LjNsOSAuMWM1Ny4yLjUgOTcuNy0xMS43IDEwNS43LTMxLjcgMS4yLTMgMi04LjIgMS4zLTguNnoiLz48L2c+PC9zdmc+Cg==";

export type MapleFinanceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Maple Finance, brand colour #E75A28. */
export function MapleFinanceLogo({ size = 48, alt = "Maple Finance", style, ...props }: MapleFinanceLogoProps) {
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

export default MapleFinanceLogo;
