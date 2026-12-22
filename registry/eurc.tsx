// EURC logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzBkNTViZiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMDIuNSA1MC4zVjMzLjdhOTQgOTQgMCAwIDAgMCAxODIuNnYtMTYuNmE3OCA3OCAwIDAgMSAwLTE0OS40bTQ1IDBWMzMuN2E5NCA5NCAwIDAgMSAwIDE4Mi42di0xNi42YTc4IDc4IDAgMCAwIDAtMTQ5LjQiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTI4LjMgNzguN3EtNi4xLjctMTMgMy41QTQ0IDQ0IDAgMCAwIDkyLjYgMTA1Yy0uNyAyLTEuMyAyLjgtMi4yIDMuMmwtNSAuMmMtNi41IDAtNi0uNC02IDYgMCA1LjctLjMgNS40IDQuOCA1LjUgNC45IDAgNC42LS4zIDQuNiA1LjFzLjMgNS00LjYgNS4xYy01LjEuMS00LjgtLjItNC44IDUuNiAwIDYuMy0uNSA1LjggNiA2IDUuOCAwIDUuOCAwIDcgMi43YTQ1IDQ1IDAgMCAwIDM4IDI3LjFjMy42LjMgMTAuNCAwIDEzLjItLjVhMjcgMjcgMCAwIDAgNy44LTIuNGMuNy0uNS43LS44LjctNi41czAtNS44LS43LTYuMy0xLS40LTMuNy40Yy0zLjggMS4xLTQgMS4yLTYuNyAxLjVhMzEgMzEgMCAwIDEtMTEuMy4yYy02LjQtLjktMTEtMy0xNS4zLTYuNi0zLjYtMy4yLTYuNi03LjctNi05IC41LS42IDAtLjYgMTItLjdzMTEuMiAwIDEyLS45Yy41LS41LjctLjkgMS45LTMuOGwxLjUtMy41cS44LTEuOC4zLTIuNmMtLjUtLjYuMi0uNi0xNS41LS43LTE0IDAtMTQuNiAwLTE1LS4zLTEuMS0uNS0xLjMtMS4yLTEuMy00LjcgMC0zLjIuMS0zLjkuNy00LjUuOC0uOC4yLS43IDE4LjEtLjcgMTIuMiAwIDE2LjcgMCAxNy4xLS4yIDEtLjMgMS42LTEgMi42LTMuNmwxLjYtMy45YzEtMiAxLTMgMC0zLjUtLjQtLjMtLjktLjMtMTcuNy0uMy0xOSAwLTE3LjggMC0xOC4yLS44LS44LTEuNCAyLjUtNi4yIDYuNC05LjRxNi42LTUuNSAxNy02LjRhNDggNDggMCAwIDEgMTcuMiAyLjRxMi4zLjggMi44LS43Yy4zLTEgLjItMTEuMi0uMS0xMS43LS42LS44LTEuOC0xLjMtNS42LTIuMmE1NyA1NyAwIDAgMC0xNy44LTEiLz48L3N2Zz4K";

export type EurcLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** EURC, brand colour #0D55BF. */
export function EurcLogo({ size = 48, alt = "EURC", style, ...props }: EurcLogoProps) {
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

export default EurcLogo;
