// UnJS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlVuSlM8L3RpdGxlPjxwYXRoIGZpbGw9IiNlY2RjNWEiIGQ9Ik0yNTUuMSAyNTZIMFYwaDI1NnYyNTZ6Ii8+PHBhdGggZmlsbD0iIzExMTgyNyIgZD0iTTIxMS4yIDE2Ny4zYzIuNiAzLjUgMy43IDcuNCA0LjIgMTEuNXEuMyAzLjMuMyA2Ljd2MjguM3EuMiAzLjQtMi43IDVjLTMgMS43LTctLjUtNy00VjE4M3EuMS00LjYtMi4zLTguNWExMCAxMCAwIDAgMC03LjYtNC42cS05LjktMS4yLTE2LjMgNi42YTEyIDEyIDAgMCAwLTIuNSA3LjZ2MzAuMmE1IDUgMCAwIDEtNi41IDQuOGMtMi0uNi0zLjItMi41LTMuMi00Ljh2LTQ2LjhxLS4yLTMgMi4yLTQuNyAyLjQtMS40IDQuOC0uMyAyLjUgMS40IDIuNyA0LjJ2MS4ybC42LS41LjItLjFxNi4yLTUuOCAxNC41LTYuN2M2LjQtLjYgMTIuNS40IDE3LjMgNS4zem0tNjEuMy01LjNxNC4yLjkgNC4zIDUgLjEgMTYuNS0uMiAzMi44YTIwIDIwIDAgMCAxLTEwLjEgMTcuMiAzMSAzMSAwIDAgMS0yMS4zIDIuMSAyMCAyMCAwIDAgMS0xMy44LTEyIDI3IDI3IDAgMCAxLTEuNy0xMC4zdi0yOS42YzAtMy4yIDIuMi01LjMgNS4zLTUuMiAyLjUuMiA0LjQgMi40IDQuNCA1LjN2MzEuMXEuMSAzLjQgMS43IDYuNCAyLjMgNC4yIDYuOSA1LjMgNiAxLjcgMTEuOC0uNSA1LjktMi40IDctOC43bC4zLTQuOHYtMjguOHEwLTQuMSAzLjYtNS4xeiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlVuSlM8L3RpdGxlPjxwYXRoIGZpbGw9IiNlY2RjNWEiIGQ9Ik0yNTUuMSAyNTZIMFYwaDI1NnYyNTZ6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTIxMS4yIDE2Ny4zYzIuNiAzLjUgMy43IDcuNCA0LjIgMTEuNXEuMyAzLjMuMyA2Ljd2MjguM3EuMiAzLjQtMi43IDVjLTMgMS43LTctLjUtNy00VjE4M3EuMS00LjYtMi4zLTguNWExMCAxMCAwIDAgMC03LjYtNC42cS05LjktMS4yLTE2LjMgNi42YTEyIDEyIDAgMCAwLTIuNSA3LjZ2MzAuMmE1IDUgMCAwIDEtNi41IDQuOGMtMi0uNi0zLjItMi41LTMuMi00Ljh2LTQ2LjhxLS4yLTMgMi4yLTQuNyAyLjQtMS40IDQuOC0uMyAyLjUgMS40IDIuNyA0LjJ2MS4ybC42LS41LjItLjFxNi4yLTUuOCAxNC41LTYuN2M2LjQtLjYgMTIuNS40IDE3LjMgNS4zem0tNjEuMy01LjNxNC4yLjkgNC4zIDUgLjEgMTYuNS0uMiAzMi44YTIwIDIwIDAgMCAxLTEwLjEgMTcuMiAzMSAzMSAwIDAgMS0yMS4zIDIuMSAyMCAyMCAwIDAgMS0xMy44LTEyIDI3IDI3IDAgMCAxLTEuNy0xMC4zdi0yOS42YzAtMy4yIDIuMi01LjMgNS4zLTUuMiAyLjUuMiA0LjQgMi40IDQuNCA1LjN2MzEuMXEuMSAzLjQgMS43IDYuNCAyLjMgNC4yIDYuOSA1LjMgNiAxLjcgMTEuOC0uNSA1LjktMi40IDctOC43bC4zLTQuOHYtMjguOHEwLTQuMSAzLjYtNS4xeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuNjkgMEgxLjI5QTEuNSAxLjUgMCAwIDAgMCAxLjN2MjEuMzhDLjA5IDIzLjQzLjcxIDI0IDEuNDggMjRIMjIuNWExLjUgMS41IDAgMCAwIDEuNS0xLjVWMS40OGMwLS43Ny0uNTktMS40LTEuMzEtMS40OG0tNC40IDE1LjA1Yy41Mi0uMDEgMSAuMTEgMS40LjUxbC4xMi4xM3EuMzQuNS40IDEuMDlsLjAzLjYydjIuNjZxLjAxLjMtLjI1LjQ2YS40NS40NSAwIDAgMS0uNjYtLjM4di0yLjk3cTAtLjQzLS4yMi0uOGExIDEgMCAwIDAtLjcxLS40M3EtLjk0LS4xMS0xLjUzLjYxLS4yNS4zMi0uMjQuNzJ2Mi44NGEuNDYuNDYgMCAwIDEtLjYuNDRjLS4xOS0uMDUtLjMtLjIzLS4zLS40NXYtLjI2bC0uMDEtNC4xM3EtLjAyLS4yOC4yMS0uNDRhLjQuNCAwIDAgMSAuNDUtLjAycS4yNC4xMi4yNS4zOXYuMTJsLjA3LS4wNnEuNTktLjU1IDEuMzctLjYzem0tNy43NS4xNWMuMjQuMDIuNDIuMjMuNDIuNXYyLjkycTAgLjMxLjE2LjZhMSAxIDAgMCAwIC42NC41cS41Ny4xNSAxLjExLS4wNS41NS0uMjQuNjUtLjgyLjA0LS4yMi4wMy0uNDV2LTIuN3EwLS4zOS4zNC0uNDguMDgtLjAyLjE3LS4wMi4zOS4wOS40LjQ3LjAyIDEuNTQtLjAxIDMuMDctLjAzIDEuMDctLjk1IDEuNjFhMyAzIDAgMCAxLTIgLjIgMS45IDEuOSAwIDAgMS0xLjMtMS4xMiAzIDMgMCAwIDEtLjE1LS45N1YxNS43YzAtLjMuMi0uNS41LS40OSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type UnjsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** UnJS, brand colour #ECDC5A. */
export function UnjsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "UnJS", style, ...props }: UnjsLogoProps) {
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

export default UnjsLogo;
