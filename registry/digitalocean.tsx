// DigitalOcean logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkRpZ2l0YWwgT2NlYW48L3RpdGxlPjxwYXRoIGZpbGw9IiMwMDgwZmYiIGQ9Ik0xMjggMjA2LjU1djQ5LjQ0OGM4My44MTMgMCAxNDkuMDctODAuOTY4IDEyMS42NTMtMTY4Ljc5My0xMS45ODEtMzguMzgtNDIuNDc4LTY4Ljg3Ny04MC44NTgtODAuODU4QzgwLjk3LTIxLjA2OSAwIDQ0LjE5IDAgMTI4LjAwMWg0OS41NjFjLjAwOCAwIC4wMTMtLjAxNC4wMTMtLjAxNC4wMDgtNTIuNTk3IDUyLjA2MS05My4yNjIgMTA3LjM2LTczLjE5NiAyMC40ODcgNy40MzUgMzYuODI5IDIzLjc3MyA0NC4yNjggNDQuMjU5IDIwLjA2OSA1NS4yNjYtMjAuNTM1IDEwNy4zLTczLjA4OCAxMDcuMzc0di00OS4yODhsLS4wMDktLjAwM0g3OC42OTdjLS4wMDUgMC0uMDEuMDA3LS4wMS4wMDd2NDkuNDF6bS00OS4zMiAzNy45NzdINDAuNzE1bC0uMDEtLjAwOVYyMDYuNTVoMzcuOTgydjM3Ljk2OHMtLjAwNS4wMDktLjAwOS4wMDlNNDAuNzMyIDIwNi41NUg4LjkwOGMtLjAxMyAwLS4wMjMtLjAwOC0uMDIzLS4wMDh2LTMxLjgxcy4wMS0uMDI0LjAyMy0uMDI0SDQwLjcxYy4wMTMgMCAuMDIzLjAxLjAyMy4wMXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDQgMEM1LjQwOC0uMDIuMDA1IDUuMzcuMDA1IDExLjk5Mmg0LjYzOGMwLTQuOTIzIDQuODgyLTguNzMxIDEwLjA2NC02Ljg1NWE2Ljk1IDYuOTUgMCAwIDEgNC4xNDcgNC4xNDhjMS44ODkgNS4xNzctMS45MjQgMTAuMDU1LTYuODQgMTAuMDY0di00LjYxSDcuMzkxdjQuNjIzaDQuNjFWMjRjNy44NiAwIDEzLjk2Ny03LjU4OCAxMS4zOTctMTUuODMtMS4xMTUtMy41OS0zLjk4NS02LjQ0Ni03LjU3NS03LjU3NUExMi44IDEyLjggMCAwIDAgMTIuMDM5IDB6TTcuMzkgMTkuMzYySDMuODI4djMuNTY0SDcuMzl6bS0zLjU2MyAwdi0yLjk3OEguODV2Mi45Nzh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type DigitaloceanLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** DigitalOcean, brand colour #0080FF. */
export function DigitaloceanLogo({ size = 48, variant = "icon", color = "currentColor", alt = "DigitalOcean", style, ...props }: DigitaloceanLogoProps) {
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

export default DigitaloceanLogo;
