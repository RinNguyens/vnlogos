// Appium logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48cGF0aCBmaWxsPSIjNjYyZDkxIiBkPSJNLjMgMTE5LjRjMjQuOCA1NyA4Ny44IDY2LjYgMTYzIDE4LjIgMzQuNiAzMi4xIDQzLjIgNzAuMiAxNC4zIDEwOC40cS0yMyA5LjktNDkuNiAxMEExMjggMTI4IDAgMCAxIC4zIDExOS40bTExNy0yNC43QzEyOC43IDQ4IDE1OS45IDIxLjIgMjA5IDI4LjlhMTI4IDEyOCAwIDAgMS0yNC41IDIxNGMzOC41LTU0LjggNy0xMTIuNi02Ny4xLTE0OC4yTTEyOCAwYzI3LjQgMCA1Mi45IDguNiA3My43IDIzLjMtNzAtOC4xLTEwMyA1MC4yLTk4LjQgMTMwLjctNDUuNCAxNC04Mi41IDMuNy0xMDItNDRBMTI4IDEyOCAwIDAgMSAxMjggMCIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48cGF0aCBmaWxsPSIjODczYmMwIiBkPSJNLjMgMTE5LjRjMjQuOCA1NyA4Ny44IDY2LjYgMTYzIDE4LjIgMzQuNiAzMi4xIDQzLjIgNzAuMiAxNC4zIDEwOC40cS0yMyA5LjktNDkuNiAxMEExMjggMTI4IDAgMCAxIC4zIDExOS40bTExNy0yNC43QzEyOC43IDQ4IDE1OS45IDIxLjIgMjA5IDI4LjlhMTI4IDEyOCAwIDAgMS0yNC41IDIxNGMzOC41LTU0LjggNy0xMTIuNi02Ny4xLTE0OC4yTTEyOCAwYzI3LjQgMCA1Mi45IDguNiA3My43IDIzLjMtNzAtOC4xLTEwMyA1MC4yLTk4LjQgMTMwLjctNDUuNCAxNC04Mi41IDMuNy0xMDItNDRBMTI4IDEyOCAwIDAgMSAxMjggMCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOTIgMEExMiAxMiAwIDAgMCAuMDcgMTAuMTJhMTIgMTIgMCAwIDEgNy42NS0yLjc2IDEyIDEyIDAgMCAxIDkuNDMgNC41OCAxMiAxMiAwIDAgMCAxLjAxLTguNzcgMTIgMTIgMCAwIDAtLjYzLTEuNzcgMTIgMTIgMCAwIDAtNS42LTEuNG03LjcxIDIuNzVBMTIgMTIgMCAwIDEgOS40IDE2LjUyYTEyIDEyIDAgMCAwIDkuMDIgNS42MmMuMjQtLjEyLjc2LS41MSAxLjIyLS45QTEyIDEyIDAgMCAwIDI0IDEyYTEyIDEyIDAgMCAwLTQuMzUtOS4yNXpNOS4zMyA3LjU1YTEyIDEyIDAgMCAwLTIuNjUuNEExMiAxMiAwIDAgMCAuMDEgMTIuNnEuMDMuNjQuMTMgMS4yOGExMiAxMiAwIDAgMCAxNi4xIDkuMzVBMTIgMTIgMCAwIDEgOS4zMiA3LjU2Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AppiumLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Appium, brand colour #EE376D. */
export function AppiumLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Appium", style, ...props }: AppiumLogoProps) {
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

export default AppiumLogo;
