// Algorand logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjg3NCAwaDMuNjczbDEuNjEgNS45NjNoMy43ODlsLTIuNTg4IDQuNSAzLjYyNCAxMy41MzNoLTMuNzU3bC0yLjQ0LTkuMDc3LTUuMjQ3IDkuMDc5SDguMzQ1bDguMTA3LTE0LjA1MS0xLjMwNC00Ljg3OEw0LjIxNSAyNEguMDE4WiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjg3NCAwaDMuNjczbDEuNjEgNS45NjNoMy43ODlsLTIuNTg4IDQuNSAzLjYyNCAxMy41MzNoLTMuNzU3bC0yLjQ0LTkuMDc3LTUuMjQ3IDkuMDc5SDguMzQ1bDguMTA3LTE0LjA1MS0xLjMwNC00Ljg3OEw0LjIxNSAyNEguMDE4WiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuODc0IDBoMy42NzNsMS42MSA1Ljk2M2gzLjc4OWwtMi41ODggNC41IDMuNjI0IDEzLjUzM2gtMy43NTdsLTIuNDQtOS4wNzctNS4yNDcgOS4wNzlIOC4zNDVsOC4xMDctMTQuMDUxLTEuMzA0LTQuODc4TDQuMjE1IDI0SC4wMThaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AlgorandLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Algorand, brand colour #000000. */
export function AlgorandLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Algorand", style, ...props }: AlgorandLogoProps) {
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

export default AlgorandLogo;
