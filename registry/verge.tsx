// Verge logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMDIwMjAyIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMzdiZGUyIiBkPSJNNDEuNCA0My4yYy0uNi42LS42LjUgMS42IDUuNmwyLjYgNiAxLjYgMy43IDEyIDI3LjMgMiA0LjggMy4zIDcuNWEyNjYgMjY2IDAgMCAxIDYuNCAxNC43bDcuOCAxOGEzODEgMzgxIDAgMCAxIDcuOCAxNy44bDMuOCA5IDEwIDIyLjcgMiA0LjQgNi4zIDE0LjcuOCAxLjhxLjEuNy41IDEuMmwxLjcgMy44IDIuOSA2LjcgNy4zIDE2LjcgMS4yIDIuOCAxLjMgM2MxLjYgMy43IDIgMy41IDQuNi0yLjVsNC41LTEwLjRhNzQ3IDc0NyAwIDAgMSA5LjgtMjIuN2wxMS4zLTI2IDIuMi01IDIuMy01LjQgNC41LTEwLjUgMS4zLTIuOCAxLjEtMi42IDQuMS05LjUgNC42LTEwLjYgMy4yLTcuMyAxLjgtNC4yIDEwLjgtMjUgMi4zLTUuMyA0LjQtMTAuMSAyLTQuNiA0LTkuMiAyLjEtNSAxLjMtMi44IDEuMy0yLjkgMS44LTQuNGMxLjMtMi45IDEuMy0yLjkuNy0zLjQtLjQtLjQtMS43LS41LTEzLS41LTE0LjEgMC0xMy0uMS0xNC4xIDIuMmwtNC4zIDkuOS0xLjIgMi42LTEuMiAyLjlMMTcwIDc1bC00LjggMTEtMiA0LjgtNS43IDEyLjctMiA0LjctMiA0LjYtMiA0LjYtMS44IDQuMy01LjMgMTItMi41IDUuOC0xLjkgNC40LTUuMyAxMi4zLTQgOS4zLTEuMyAyLjgtMi4xIDUtLjggMS4xYy0uNi42LS42LjYtMSAuMWE1OSA1OSAwIDAgMS0zLjgtOC4xbC0yLTQuNi01LjItMTEuOGMtMy02LjgtNC05LTQuNi0xMC43bC0zLjQtNy44LTIuNi02LjEtMi45LTYuNS0yLjEtNS0yLTQuNUw5Mi41IDk5bC01LjItMTEuNy0yLjUtNi0yLTQuNC0yLTQuOC0yLjEtNC44LTIuOC02LjMtNC40LTEwLjEtMi4yLTVjLTEuNS0zLjQtLjEtMy4xLTE1LTMuMS0xMS44IDAtMTIuNSAwLTEyLjkuNG01NSAwYy0uNi43LS41LjkgMi44IDguNWw0LjEgMTAuMkE0NiA0NiAwIDAgMSAxMDYgNjhsNC43IDExLjMgMiA0LjhjMSAyIDEuNSAzLjMgMi41IDUuOWwxLjMgMi45LjUgMS4yLjkgMi4zIDEuMyAzLjEgMS44IDQgMS44IDQuNiAxLjcgMy41Yy44IDIgMSAyLjMgMS41IDIuMy43IDAgMS0uNCAyLjMtMy43bDItNC42IDEuMi0zIDItNC43LjUtMS4xIDEuNi0zLjggNS44LTEzLjkgMi41LTUuOCAyLjYtNi4zIDEuMy0zIDgtMTguOWMuNi0xLjMuNi0xLjQgMC0yLS40LS4zLTIuOS0uNC0yOS43LS40SDk2Ljh6Ii8+PC9zdmc+Cg==";

export type VergeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Verge, brand colour #37BDE2. */
export function VergeLogo({ size = 48, alt = "Verge", style, ...props }: VergeLogoProps) {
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

export default VergeLogo;
