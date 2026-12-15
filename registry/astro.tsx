// Astro logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyMyI+PHRpdGxlPkFzdHJvPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImFzdHJvLWEiIHgxPSIwJSIgeDI9IjExNi44JSIgeTE9IjkxLjMlIiB5Mj0iNDEuMSUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNkODMzMzMiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmMDQxZmYiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNODMuMyAyNzVjLTE0LjYtMTMuMy0xOC45LTQxLjMtMTIuOC02MS42IDEwLjUgMTIuOCAyNS4xIDE2LjggNDAuMyAxOS4xYTExMiAxMTIgMCAwIDAgNjgtOC40cTMuNS0yIDcuNC00LjVhNDAgNDAgMCAwIDEgMS45IDE3LjkgNDkgNDkgMCAwIDEtMjAuOCAzNC44cS03LjEgNS4xLTE0LjUgOS45QzEzOCAyOTIuMiAxMzQgMzA0IDEzOS42IDMyMXEwIC40LjUgMS44YTM5IDM5IDAgMCAxLTE3LjMtMTQuOCA0MiA0MiAwIDAgMS02LjctMjIuNnEuMi02LS42LTEyYy0xLjMtOS42LTUuOC0xMy45LTE0LjMtMTQuMUExNyAxNyAwIDAgMCA4My44IDI3M3oiLz48cGF0aCBmaWxsPSJ1cmwoI2FzdHJvLWEpIiBkPSJNODMuMyAyNzVjLTE0LjYtMTMuMy0xOC45LTQxLjMtMTIuOC02MS42IDEwLjUgMTIuOCAyNS4xIDE2LjggNDAuMyAxOS4xYTExMiAxMTIgMCAwIDAgNjgtOC40cTMuNS0yIDcuNC00LjVhNDAgNDAgMCAwIDEgMS45IDE3LjkgNDkgNDkgMCAwIDEtMjAuOCAzNC44cS03LjEgNS4xLTE0LjUgOS45QzEzOCAyOTIuMiAxMzQgMzA0IDEzOS42IDMyMXEwIC40LjUgMS44YTM5IDM5IDAgMCAxLTE3LjMtMTQuOCA0MiA0MiAwIDAgMS02LjctMjIuNnEuMi02LS42LTEyYy0xLjMtOS42LTUuOC0xMy45LTE0LjMtMTQuMUExNyAxNyAwIDAgMCA4My44IDI3M3oiLz48cGF0aCBmaWxsPSIjMTcxOTFlIiBkPSJNMCAyMTBzNDMuMi0yMSA4Ni41LTIxbDMyLjctMTAxLjFjMS4yLTUgNC44LTguMiA4LjgtOC4yczcuNiAzLjMgOC44IDguMmwzMi43IDEwMUMyMjAuOCAxODkgMjU2IDIxMCAyNTYgMjEwTDE4Mi41IDkuN0MxODAuNCAzLjggMTc2LjggMCAxNzIgMEg4NGMtNC44IDAtOC4yIDMuOC0xMC41IDkuN3oiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyMyI+PHRpdGxlPkFzdHJvPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImFzdHJvLWEiIHgxPSIwJSIgeDI9IjExNi44JSIgeTE9IjkxLjMlIiB5Mj0iNDEuMSUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNkODMzMzMiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmMDQxZmYiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSIjMGEwYTBhIiBkPSJNODMuMyAyNzVjLTE0LjYtMTMuMy0xOC45LTQxLjMtMTIuOC02MS42IDEwLjUgMTIuOCAyNS4xIDE2LjggNDAuMyAxOS4xYTExMiAxMTIgMCAwIDAgNjgtOC40cTMuNS0yIDcuNC00LjVhNDAgNDAgMCAwIDEgMS45IDE3LjkgNDkgNDkgMCAwIDEtMjAuOCAzNC44cS03LjEgNS4xLTE0LjUgOS45QzEzOCAyOTIuMiAxMzQgMzA0IDEzOS42IDMyMXEwIC40LjUgMS44YTM5IDM5IDAgMCAxLTE3LjMtMTQuOCA0MiA0MiAwIDAgMS02LjctMjIuNnEuMi02LS42LTEyYy0xLjMtOS42LTUuOC0xMy45LTE0LjMtMTQuMUExNyAxNyAwIDAgMCA4My44IDI3M3oiLz48cGF0aCBmaWxsPSJ1cmwoI2FzdHJvLWEpIiBkPSJNODMuMyAyNzVjLTE0LjYtMTMuMy0xOC45LTQxLjMtMTIuOC02MS42IDEwLjUgMTIuOCAyNS4xIDE2LjggNDAuMyAxOS4xYTExMiAxMTIgMCAwIDAgNjgtOC40cTMuNS0yIDcuNC00LjVhNDAgNDAgMCAwIDEgMS45IDE3LjkgNDkgNDkgMCAwIDEtMjAuOCAzNC44cS03LjEgNS4xLTE0LjUgOS45QzEzOCAyOTIuMiAxMzQgMzA0IDEzOS42IDMyMXEwIC40LjUgMS44YTM5IDM5IDAgMCAxLTE3LjMtMTQuOCA0MiA0MiAwIDAgMS02LjctMjIuNnEuMi02LS42LTEyYy0xLjMtOS42LTUuOC0xMy45LTE0LjMtMTQuMUExNyAxNyAwIDAgMCA4My44IDI3M3oiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAyMTBzNDMuMi0yMSA4Ni41LTIxbDMyLjctMTAxLjFjMS4yLTUgNC44LTguMiA4LjgtOC4yczcuNiAzLjMgOC44IDguMmwzMi43IDEwMUMyMjAuOCAxODkgMjU2IDIxMCAyNTYgMjEwTDE4Mi41IDkuN0MxODAuNCAzLjggMTc2LjggMCAxNzIgMEg4NGMtNC44IDAtOC4yIDMuOC0xMC41IDkuN3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC4zNiAyMC4xNmMtMS4xOS0xLjA3LTEuNTMtMy4zMS0xLjA0LTQuOTQuODYgMS4wMiAyLjA0IDEuMzUgMy4yNyAxLjUzIDEuOS4yOSAzLjc2LjE4IDUuNTItLjY3cS4zLS4xNi42MS0uMzYuMjUuNy4xNSAxLjQzYTQgNCAwIDAgMS0xLjY4IDIuOHEtLjU4LjQtMS4xOC43OGMtMS4yLjgtMS41MyAxLjc1LTEuMDggMy4xMmwuMDUuMTVhMyAzIDAgMCAxLTEuNDEtMS4xOSAzLjMgMy4zIDAgMCAxLS41NC0xLjgxcS4wMS0uNDktLjA1LS45NmMtLjEtLjc3LS40OC0xLjExLTEuMTYtMS4xMy0uNzEtLjAyLTEuMjcuNC0xLjQyIDEuMDl6TTIuNCAxNS43MnMzLjI0LTEuNTggNi40OS0xLjU4bDIuNDUtNy41NmMuMDktLjM3LjM2LS42Mi42Ni0uNjJzLjU3LjI1LjY2LjYybDIuNDUgNy41NmMzLjg1IDAgNi41IDEuNTggNi41IDEuNThsLTUuNTItMTVDMTUuOTMuMyAxNS42NiAwIDE1LjMgMEg4LjdjLS4zNiAwLS42Mi4yOC0uNzkuNzN6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AstroLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Astro, brand colour #BC52EE. */
export function AstroLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Astro", style, ...props }: AstroLogoProps) {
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

export default AstroLogo;
