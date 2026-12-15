// Code Climate logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE0MiI+PHRpdGxlPkNvZGUgQ2xpbWF0ZTwvdGl0bGU+PHBhdGggZmlsbD0iIzJiMmIyYiIgZD0ibTg0LjggMjguMyAyOC44IDI4LjggMjguOCAyOS41IDI3LjMgMjcuMy0yOC44IDI4LTI3LjMtMjYuNS0yOC44LTI4LjgtOCA2LjYtMzcgMzcuNi0xMSAxMS4xTDAgMTE0bDEwLjMtMTIuNnpNMTcxLjIgMCAyNTYgODQuMWwtMjguOCAyOS41LTU2LTU2LTIwIDE5LjktMjguNy0yOC44eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE0MiI+PHRpdGxlPkNvZGUgQ2xpbWF0ZTwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTg0LjggMjguMyAyOC44IDI4LjggMjguOCAyOS41IDI3LjMgMjcuMy0yOC44IDI4LTI3LjMtMjYuNS0yOC44LTI4LjgtOCA2LjYtMzcgMzcuNi0xMSAxMS4xTDAgMTE0bDEwLjMtMTIuNnpNMTcxLjIgMCAyNTYgODQuMWwtMjguOCAyOS41LTU2LTU2LTIwIDE5LjktMjguNy0yOC44eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTYuMTI1IDUuMjcyLTQuNTExIDQuNDc1IDIuNjg0IDIuNjU5IDEuODI3LTEuODEzIDUuMTkgNS4xNDVMMjQgMTMuMDc5ek04LjEzIDguMjY1IDAgMTYuMDY2bDIuNzcyIDIuNjYyIDUuMzU3LTUuMTQ1IDUuMzU3IDUuMTQ1IDIuNzcyLTIuNjYyeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CodeclimateLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Code Climate, brand colour #000000. */
export function CodeclimateLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Code Climate", style, ...props }: CodeclimateLogoProps) {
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

export default CodeclimateLogo;
