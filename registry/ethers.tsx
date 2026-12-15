// Ethers logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyNTM1YTAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTI0IDE3LjQ0Yy0xMi41NSAxLjY0LTIxLjUgMy42MS0yMS42NC00LjQ3IDAgMCAuMjgtMy4xMyA0LjEyLTMuMzMgMCAwIC4xMy0yLjc4IDMuMDctMy4xQzExLjEyIDYuMzcgMTIuOSA4IDEzLjEgOS43MWMwIDAgMy44OC0uNzIgNC4wNSAzLjA2LjA2IDEuMzItLjI0IDMuNTctMy45OCAzLjQ3IDAgMC0yLjE3LS4zLTIuNDYtMy42NC0uNjEgNi40OCA4Ljc2IDYuMSA4LjkuMjEuMDYtMi41NC0xLjU3LTUuMTYtNS4yNS00LjY3QzEyLjM2IDMuMDcgNyAzLjM2IDUgOC4wNmE0LjkgNC45IDAgMCAwLTUgNS4wNmMuMTEgOS4yNCAxMi45NSA2LjQ1IDI0IDQuMzIiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzZjUyZDMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTI0IDE3LjQ0Yy0xMi41NSAxLjY0LTIxLjUgMy42MS0yMS42NC00LjQ3IDAgMCAuMjgtMy4xMyA0LjEyLTMuMzMgMCAwIC4xMy0yLjc4IDMuMDctMy4xQzExLjEyIDYuMzcgMTIuOSA4IDEzLjEgOS43MWMwIDAgMy44OC0uNzIgNC4wNSAzLjA2LjA2IDEuMzItLjI0IDMuNTctMy45OCAzLjQ3IDAgMC0yLjE3LS4zLTIuNDYtMy42NC0uNjEgNi40OCA4Ljc2IDYuMSA4LjkuMjEuMDYtMi41NC0xLjU3LTUuMTYtNS4yNS00LjY3QzEyLjM2IDMuMDcgNyAzLjM2IDUgOC4wNmE0LjkgNC45IDAgMCAwLTUgNS4wNmMuMTEgOS4yNCAxMi45NSA2LjQ1IDI0IDQuMzIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMTcuNDRjLTEyLjU1IDEuNjQtMjEuNSAzLjYxLTIxLjY0LTQuNDcgMCAwIC4yOC0zLjEzIDQuMTItMy4zMyAwIDAgLjEzLTIuNzggMy4wNy0zLjFDMTEuMTIgNi4zNyAxMi45IDggMTMuMSA5LjcxYzAgMCAzLjg4LS43MiA0LjA1IDMuMDYuMDYgMS4zMi0uMjQgMy41Ny0zLjk4IDMuNDcgMCAwLTIuMTctLjMtMi40Ni0zLjY0LS42MSA2LjQ4IDguNzYgNi4xIDguOS4yMS4wNi0yLjU0LTEuNTctNS4xNi01LjI1LTQuNjdDMTIuMzYgMy4wNyA3IDMuMzYgNSA4LjA2YTQuOSA0LjkgMCAwIDAtNSA1LjA2Yy4xMSA5LjI0IDEyLjk1IDYuNDUgMjQgNC4zMiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type EthersLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Ethers, brand colour #2535A0. */
export function EthersLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Ethers", style, ...props }: EthersLogoProps) {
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

export default EthersLogo;
