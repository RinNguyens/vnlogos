// Portal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMTEwMjFmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTI2LjMgMjAuOGMtLjIuMy0uMyA3LjYtLjMgMjUuNXYyNWw2IDMuNmM2LjYgNCAxNCA4LjMgMTcuNCAxMC4ybDcuNSA0LjQgMTAuOCA2LjNhMjYgMjYgMCAwIDEgNS44IDMuOWMuMi40LjMgNy44LjMgMjcuNSAwIDIzIDAgMjYuOC4zIDI3bDM2LjItMjAuOCA1LjYtMy4zcTEtLjYgMS4zLTEuMWMuNS0uOC40LTU0LjUgMC01NS4xLS4zLS40LTItMS41LTQtMi43TDIwMCA2My42bC04LjEtNC43LTEwLjUtNi4yLTE1LjQtOS02LjItMy43LTE0LjMtOC40LTE2LjctOS44Yy0yLjMtMS4zLTIuMi0xLjMtMi41LS45TTc4LjYgNDcuNyA2MC4zIDU4LjVsLTEwLjcgNi4zLTEwIDUuOFEzNSA3My41IDM1IDczLjlhNzEwMSA3MTAxIDAgMCAwIDAgMTA2cS40LjUgMi41LS45TDYxIDE2NS4zbDEyLjUtNy40YzMuNy0yLjIgNC40LTIuNSA0LjYtMi4yLjIuMS4zIDEwLjIuMyAyNSAwIDEzLjguMiAyNS4xLjMgMjUuNHMyLjIgMS41IDQuNiAzbDkuNSA1LjUgOC4zIDQuOCA2LjkgNCA1LjEgMyAxMi4zIDcuMWMuNy4zIDEgLjIgNC43LTJsMTUuMy05IDUuNi0zLjIgMTAuNy02LjMgMzQuNC0yMCA3LjYtNC41IDguMi00LjdjNS40LTMuMiA1LjMtMy4yIDQuNC00bC01LjQtMy4zLTExLjYtNi43LTQuNC0yLjctMTEuOC02LjgtNi4yLTMuNy0zLjEtMS44LS44LjNhMTEwIDExMCAwIDAgMC05LjQgNS41bC01LjEgMy01LjIgMy01IDMtMTAuMyA2YTIwNiAyMDYgMCAwIDEtMTEuOSA2LjhjLS4zLjEtMy4yLTEuNS0xNi42LTkuNGwtOC4yLTQuNy01LjYtMy40LTE2LjYtOS44Yy0uNS0uNC0uNS0yLS41LTI4IDAtMjUuOSAwLTI3LjYuNS0yOCAuMi0uMyAxLjUtMS4yIDIuOC0xLjlsNy42LTQuNSAyNC0xNCA2LjgtNGM1LjItMyA1LjQtMy4yIDUtMy42bC0zLjItMi0xMC40LTYuMS03LjItNC4yTDkxIDUxYTU3IDU3IDAgMCAwLTkuMS01cS0uOC4yLTMuNCAxLjciLz48L3N2Zz4K";

export type PortalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Portal, brand colour #11021F. */
export function PortalLogo({ size = 48, alt = "Portal", style, ...props }: PortalLogoProps) {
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

export default PortalLogo;
