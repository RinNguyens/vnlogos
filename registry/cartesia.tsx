// Cartesia logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMyI+PHRpdGxlPkNhcnRlc2lhPC90aXRsZT48cGF0aCBmaWxsPSIjMzA5ZDRiIiBkPSJNMjU2IDgxdjY0aC0zMi4ybC00LjItNS43LTEwLjEtMTMuOC03LTkuNC0xMS43LTE2IDMuNSAxNiA1LjIgMjMuMiAxLjMgNS44IDMuOCAxNy40IDQuOSAyMS43LjMgMS41IDUuMSAyMy4zIDUuMiAyMy4yaC03Mi43bC01LjItMjMuMi0yLjYtMTEuOC0yLjUtMTEuNS01LjItMjMuMi0zLjgtMTcuNC0zLjkgMTcuNC01LjIgMjMuMi0yLjYgMTIuMS0yLjUgMTEuMi01LjIgMjMuMkgzNmw1LjItMjMuMiA1LTIyLjYuNC0uNC40LS4yTDcwIDE2OWw4LjgtNi41IDE0LjQtMTAuNCA5LjYtN0gwVjgxaDY5LjRsLjQtMS44IDIuMi05LjYgNS0yMy4yIDUuMi0yMy4yTDg3LjQgMGg4MS4ybDUuMSAyMy4yIDEuMSA0LjktMTEuOSA4LjctMTMuMiA5LjYtMTAgNy4zLTIxLjkgMTYtMS40IDEtMTQuMiAxMC40eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4OS4yOCIgaGVpZ2h0PSI4MS4yNiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwLjUxIDg5LjI4IDgxLjI2Ij48cGF0aCBmaWxsPSIjZmVmZWZlIiBkPSJNODkuMTI2IDI4LjYzNXYyMi42MTdINzcuOTE4bC0xLjQ3LTIuMDM2LTMuNTI2LTQuODgtMi40MDEtMy4zMjMtNC4xMDUtNS42OCAxLjI0MiA1LjY4IDEuNzkzIDguMjAzLjQ0NSAyLjAzNiAxLjM0OSA2LjE2NyAxLjY3NiA3LjY3My4xMTcuNTMgMS43OTIgOC4yMDIgMS43OTQgOC4yMDNINTEuMzE1bC0xLjc5My04LjIwMy0uOTA4LTQuMTU1LS44ODUtNC4wNDYtMS43OTQtOC4yMDQtMS4zNDgtNi4xNjctMS4zNDggNi4xNjctMS43OTMgOC4yMDQtLjkzNCA0LjI3LS44NTkgMy45MzEtMS43OTQgOC4yMDNIMTIuNTAybDEuNzk0LTguMjAzIDEuNzQzLTcuOTguMTY1LS4xMjIuMTM1LS4xIDcuOTY4LTUuOSAzLjExLTIuMzAzIDQuOTkzLTMuNjk4IDMuMzM0LTIuNDY5SDBWMjguNjM1aDI0LjE3M2wuMTM0LS42MS43NDctMy40MTcgMS43OTMtOC4yMDMgMS43OTQtOC4yMDNMMzAuNDMzIDBoMjguMjZsMS43OTIgOC4yMDIuMzc2IDEuNzE3LTQuMTQ1IDMuMDY5LTQuNjE1IDMuNDE3LTMuNDg3IDIuNTgzLTcuNTkgNS42Mi0uNTEyLjM3OS00LjkyNSAzLjY0OHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMyI+PHRpdGxlPkNhcnRlc2lhPC90aXRsZT48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0yNTYgODF2NjRoLTMyLjJsLTQuMi01LjctMTAuMS0xMy44LTctOS40LTExLjctMTYgMy41IDE2IDUuMiAyMy4yIDEuMyA1LjggMy44IDE3LjQgNC45IDIxLjcuMyAxLjUgNS4xIDIzLjMgNS4yIDIzLjJoLTcyLjdsLTUuMi0yMy4yLTIuNi0xMS44LTIuNS0xMS41LTUuMi0yMy4yLTMuOC0xNy40LTMuOSAxNy40LTUuMiAyMy4yLTIuNiAxMi4xLTIuNSAxMS4yLTUuMiAyMy4ySDM2bDUuMi0yMy4yIDUtMjIuNi40LS40LjQtLjJMNzAgMTY5bDguOC02LjUgMTQuNC0xMC40IDkuNi03SDBWODFoNjkuNGwuNC0xLjggMi4yLTkuNiA1LTIzLjIgNS4yLTIzLjJMODcuNCAwaDgxLjJsNS4xIDIzLjIgMS4xIDQuOS0xMS45IDguNy0xMy4yIDkuNi0xMCA3LjMtMjEuOSAxNi0xLjQgMS0xNC4yIDEwLjR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CartesiaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Cartesia, brand colour #309D4B. */
export function CartesiaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Cartesia", style, ...props }: CartesiaLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default CartesiaLogo;
