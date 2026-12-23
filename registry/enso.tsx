// Enso logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTE5LjYgNDkuNWE3NCA3NCAwIDAgMC05IDEuNCA3OCA3OCAwIDAgMC0zOC44IDIyLjNBNzYuMyA3Ni4zIDAgMCAwIDEzNC4yIDIwMWwzLjItLjVhNzMgNzMgMCAwIDAgNTUuMy00MC4yYy0uNC0uNC0uNC0uNC0yLjggM2E3NSA3NSAwIDAgMS04NC40IDMwLjIgNjcgNjcgMCAwIDEtNDMuNC00NC42bC0uNi0yLjEtLjItMS4zLS4zLTEuM2EyMyAyMyAwIDAgMS0xLTUuOGwtLjUtNGE2NSA2NSAwIDAgMSAwLTEwLjhsLjUtMy43QTY1IDY1IDAgMCAxIDEwMC41IDY3YzkuOS0zLjUgMjEuNy00IDMyLjEtMS4zIDE1IDMuNyAyNi43IDEyLjUgMjkuOSAyMi41LjggMi41LjcgNi4yLS4zIDguMmE4IDggMCAwIDEtNy44IDQuOGMtNC4xIDAtNi4xLTEuMy0xMy43LTguNy05LjEtOS0xMi43LTExLjItMjAuOC0xM2E0MiA0MiAwIDAgMC0xMi44LjQgMzggMzggMCAwIDAtMTIgNC42IDUxIDUxIDAgMCAwLTI0IDQ0LjIgNTYgNTYgMCAwIDAgMzcuNSA1NC44bDMgMSAxLjguNCAzLjEuN2M0LjUuOSAxOC43LjUgMTkuOC0uNi41LS42LS42LS43LTcuMi0uN3MtNy40LS4xLTExLjctMUE0NCA0NCAwIDAgMSA4My41IDE1MWMtMy4xLTEyLS43LTIxLjggNi42LTI2LjMgMy4xLTIgOC40LTIuMyAxMS40LS45IDMuMiAxLjYgNS43IDQuNCAxMSAxMi4zbDQuNiA2LjZhNDIgNDIgMCAwIDAgMjkuMiAxNy41YzIuOC40IDEzLjcuNCAxNiAwIDIyLjEtNC4yIDM1LTE5LjcgMzYuMS00My4zYTY1IDY1IDAgMCAwLTM0LjgtNTggNzkgNzkgMCAwIDAtMjcuMi05LjIgMTQ1IDE0NSAwIDAgMC0xNi44LS4zIi8+PC9zdmc+Cg==";

export type EnsoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Enso, brand colour #000000. */
export function EnsoLogo({ size = 48, alt = "Enso", style, ...props }: EnsoLogoProps) {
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

export default EnsoLogo;
