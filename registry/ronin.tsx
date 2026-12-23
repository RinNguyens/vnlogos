// Ronin logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMTM3NGU5IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmRmZGZmIiBkPSJNNzYuOSA0OC44YTEzIDEzIDAgMCAwLTEwLjcgMTFjLS4xIDEtLjIgMjIuOC0uMiA1My44bC4xIDUyLjMuNyAxLjdjMS40IDMuNCAyLjEgNC4yIDguNiA5LjRsNDAuMiAzMi4zYzUuMiA0LjIgNiA0LjYgOS40IDQuNiAzLjYgMCAzLjgtLjIgMTQtOC4zbDkuOC03LjggMTQuMS0xMS40IDcuMS01LjdjMTAuOC04LjYgMTEuNi05LjMgMTMtMTIuNyAxLTIuMyAxLTQuNSAxLTU3LjZsLS4xLTUxLjMtLjctMS44YTEzIDEzIDAgMCAwLTcuNi03LjhsLTItLjlIMTI2em03OC45IDE5LjRhMTMgMTMgMCAwIDEgOC4zIDguMmwuNyAxLjZ2MTQuOGMwIDE2LjIgMCAxNi40LTEuNSAxOWExNyAxNyAwIDAgMS01LjcgNS42Yy0yIDEtMiAxLjQuNCAyLjdxNC41IDIuNCA2LjMgNy42Yy45IDIuNi44IDI3LjcgMCAzMC41LTEgMi44LTIuNyA1LTYuMyA3LjhsLTMuNyAzYy0xNS44IDEyLjYtMTQuNiAxMS44LTE1LjkgMTAuOGwtLjYtLjYtLjEtMjMuM3YtMjMuM2wtLjYtMS40Yy0uOS0yLTMtNC4yLTUtNS4ybC0xLjctLjloLThhNTUgNTUgMCAwIDAtOC43LjJjLTEuNS42LTEuNS0uNi0xLjUgMjcuOXYyNmwtLjUuNWMtMS4zIDEuMi0uMyAyLTE5LTEzLjItNC43LTMuNy02LTUuNC03LjEtOC41LS40LTEuMy0uNS0zLjEtLjUtNDAuNVY3OC40bC42LTEuN2MxLjgtNSA2LTguNSAxMS05bDI5LjctLjFIMTU0em0tNDEuMyAxMi4zcS0xIDAtMS41LjdsLS42LjYtLjEgMTQuM2MwIDEzLjggMCAxNC4zLjQgMTUgLjcgMS4yIDEgMS4yIDkuOCAxLjEgOS4xLS4xIDkuNi0uMiAxMi4yLTIuOCAzLTMgMy4xLTMuNyAzLTE3IDAtMTEuMi0uMS0xMS41LTEuNS0xMS44LS42LS4xLTIwLjMtLjMtMjEuNy0uMSIvPjwvc3ZnPgo=";

export type RoninLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Ronin, brand colour #1374E9. */
export function RoninLogo({ size = 48, alt = "Ronin", style, ...props }: RoninLogoProps) {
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

export default RoninLogo;
