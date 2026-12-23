// Seeker logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTE0LjMgMjUuNGE4NCA4NCAwIDAgMC0xNi44IDNjLTMuMiAxLTQgMS4yLTQuMyAxLjctLjEuMS0uMiA3LjEtLjIgMTUuNCAwIDE2LjcgMCAxNi40IDEuNCAxNS4yIDExLjMtOS41IDM2LjUtMTEgNTEuMy0zLjJhMzYgMzYgMCAwIDEgMTguNCAyMS42YzEgMy41LS45IDMuMiAxNi43IDMuMiAxNi41IDAgMTYgMCAxNi0xLjQgMC0xLjktMS40LTguMi0yLjYtMTEuOEMxODcuNyA0OC44IDE3MC42IDM0IDE0NyAyOGMtMTAtMi41LTIyLjItMy41LTMyLjctMi41TTU2LjIgNjUuMmEzNyAzNyAwIDAgMC0zIDEzLjggNTAgNTAgMCAwIDAgNy42IDMyLjJjOCAxMS4xIDE5LjMgMTggMzcuOCAyMi44bDQuMyAxLjFjMS4zLjQgMy41LjggMTEuOCAyLjQgMjUuOCA0LjkgMzQuOCA3LjIgNDAuNyAxMC42IDguMiA0LjUgMTIgMTAgMTIuOSAxNy45LjYgNS43LS44IDEyLjItMy42IDE2LjZxLTEuMyAyLS45IDIuM2MuNC4zIDMuNC4zIDE2LjcuMyAxOC41IDAgMTYuOC4zIDE3LjYtMmE1NyA1NyAwIDAgMCAyLjktMThjMC0xNy40LTYtMjkuOC0xOS4zLTM5LjRhNjggNjggMCAwIDAtMjEtOS42Yy02LjYtMi01LjctMS43LTE1LjctNGExMzkgMTM5IDAgMCAwLTExLjUtMi4ybC03LjEtMS40Yy05LjQtMS43LTE5LjYtNC41LTI0LjctNi43cS0xMC43LTQuNi0xNC0xMS41YTE5IDE5IDAgMCAxLTItMTBjMC01LjkuNS04LjIgMi44LTEyLjZxMS40LTIuNSAxLTIuN2MtLjItLjMtMy4yLS4zLTE2LjYtLjMtMTUuOCAwLTE2LjMgMC0xNi44LjRtLTYuOSA5Ny4xYy0xIDEuMSAxLjUgMTMuMSA0IDE5LjJRNjYgMjE0IDEwNS4zIDIyMi44YzEyLjMgMi44IDMyLjMgMi44IDQzLjggMCAyLjYtLjYgNy44LTIgOS0yLjUgMi4zLS43IDIgLjggMi0xNi4yIDAtMTYuNi4xLTE2LTEuNC0xNC45YTQ0IDQ0IDAgMCAxLTIwIDcuOSA4OSA4OSAwIDAgMS0yMSAwYy0xMS42LTItMTkuNi02LTI2LjctMTMuNHEtNy40LTcuNi05LjctMTguMS0uNy0yLjYtMS0zYy0uNC0uMy0yLjQtLjMtOC4yLS4zbC0xNS4xLS4yYy02LjYtLjItNy41LS4xLTcuOC4yIi8+PC9zdmc+Cg==";

export type SeekerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Seeker, brand colour #000000. */
export function SeekerLogo({ size = 48, alt = "Seeker", style, ...props }: SeekerLogoProps) {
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

export default SeekerLogo;
