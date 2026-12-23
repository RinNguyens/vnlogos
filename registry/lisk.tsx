// Lisk logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9Imxpc2stYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjxnIGNsaXAtcGF0aD0idXJsKCNsaXNrLWMpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTIzLjQgNTcuNkMxMTAuOCA3OCAxMTEgNzcuOSAxMTEuMSA3OC40bDEwLjYgMTcuNCAyLjMgMy43IDUuOCA5LjMgNS42IDkuMiAxMi4yIDE5LjkgOC4zIDEzLjVxLjggMS4zLjggMS45LS4xLjYtMyAzLjhhMjUxNiAyNTE2IDAgMCAwLTM0LjQgMzdjMCAuNS4yLjUgMS41LjcgMi4yLjIgMjkuNyAwIDMwLjMtLjJsMTcuMy0xOC4yIDE4LjMtMTkuN2MuNC0uNy4zLS45LTItNC43LTEtMS4zLTMuOC02LTYuNC0xMC4zbC04LjItMTMuMy0yMS0zNC4xLTguOC0xNC41LTYuOC0xMS03LTExLjRxLTEtMS43LTEuNS0xLjd0LTEuNiAxLjhtLTE3LjMgMjguMi01LjMgOC43LTIuNyA0LjMtMi4zIDMuNy01LjEgOC40LTcuNyAxMi42LTguMSAxMy4xLTYuOCAxMS4yLTMuNiA1LjdxLTEuNyAyLjQtMS4yIDMuM2MuMi40IDQuMSA0LjYgOC43IDkuNWwxNS4zIDE2LjIgOS40IDEwTDk5IDE5NWg1LjdjMy4yLS4xIDUuOC0uMiA2LS40bDUuNC01LjVjMi42LTIuOSA3LjMtNy44IDEwLjQtMTFxNS40LTUuOCA1LjMtNi4yYy0uMS0uMy0xLjctLjQtMTEtLjRIMTEwbC0uNy0uNi0xMi43LTEzLjVjLTIuNy0yLjktMy4zLTMuNy0zLjMtNC4yIDAtLjMgMi4xLTMuOCA0LjUtNy44bDE1LjYtMjUuMyA2LTkuOGMuOS0xLjQgMS42LTIuOCAxLjYtMy4xcy0xLjQtMi44LTMtNS41bC02LjctMTFhNTUgNTUgMCAwIDAtNC4xLTUuOXEtLjUgMC0xLjEgMSIvPjwvZz48L3N2Zz4K";

export type LiskLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Lisk, brand colour #000000. */
export function LiskLogo({ size = 48, alt = "Lisk", style, ...props }: LiskLogoProps) {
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

export default LiskLogo;
