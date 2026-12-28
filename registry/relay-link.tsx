// Relay logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iIzQ2MTVjOCIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xODYuNSAyMjcuMWMtMi0zLjItNC0yLjQtMy02LjdsMTUuNi02Ny40YzEuOS04LjItMi40LTExLjUtOS43LTEyLjctNC44IDEuNy03LjEgMi4zLTguNCA4LjFsLTE5IDgyLjFjLTQuMi0xLjUtMy42LjktNi43LTMuMmwtMjUuMi0zMi42Yy0zLjctNC45LTYuMS00LjctMTEuNC00LjEtNC4yIDMtMi40IDEuMi01LjQgNS4zLS42IDQuNS0xLjMgNS43IDEuOCA5LjhsMjkgMzcuNmMtMi45IDIuMi0yIDMuNS02IDMuNUg2Ny40Yy02IDAtNyAyLTEwIDYuMi0uMyA0LjMtLjMgMi44LjMgNi44IDEuOCAyLjMgMi43IDMuNSA0LjggNS42aDY1LjdjNC4xIDAgMy4zIDEuOCA0LjYgMy40LTEuMyAyLjQuNiAxLjUtMyA0LjRMOTAuNyAzMDVjLTQuNyAzLjktNC4zIDYuNS0zLjQgMTEuNyAyLjkgMy43IDEuMiAyIDUgNC43IDIuOS40IDQgLjUgNy4xLjVsNDUuMS0zNi42YzIuNiAzIDMuMyAxLjIgMy41IDUuNS4xLjgtMy42IDE1LjYtNCAxNy43bC0xMS43IDUwLjRjLTEuOCA3LjcgMS4yIDEwLjcgNy45IDEyLjkgNS4xLS44IDguNy0xLjcgMTAuMS03LjdsMTcuOS03Ny43YzEuMS00LjYgMS44LTIuOCAzLjctNC4zIDIuMyAxLjMgMS43LS40IDQuNCAzLjFsNzkuOCAxMDMuN2MzLjYgNC43IDYuMSA0LjEgMTEgMy41IDQuMi0yLjggMi4yLS45IDUuMy01IC42LTQuOCAxLjMtNi4xLTItMTAuNGwtODMuMi0xMDguMmMyLjYtMS45IDIuMi0zLjYgNi0zLjZoMjU4LjNjNS43LTQuNyA1LjktNC40IDUuNS0xMS45LTIuNS00LTItMy4zLTUuNi02LjVIMTk5Yy4zLTMuOS0xLjktNC4zIDItNy41bDEyNy0xMDMuMmM0LjUtMy43IDQtNi4zIDMuNi0xMS4yLTIuNy0zLjYtMS4yLTIuMi00LjctNS05LjctMi0xMi4xIDMtMTkuNiA5LjF6Ii8+PC9zdmc+Cg==";

export type RelayLinkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Relay, brand colour #4615C8. */
export function RelayLinkLogo({ size = 48, alt = "Relay", style, ...props }: RelayLinkLogoProps) {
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

export default RelayLinkLogo;
