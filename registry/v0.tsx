// v0 logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE0LjA3IDYuMDN2Mi4yMmg1Ljg3bC01Ljg1IDUuNzYtLjAyLS4zMVY4LjI1SDExLjd2NS40NWE0LjI2IDQuMjYgMCAwIDAgNC4yNiA0LjIyaDUuNjhWMTUuN0gxNS45bDUuNzMtNS42M3Y1LjYzSDI0di01LjQ3YTQuMiA0LjIgMCAwIDAtNC4yLTQuMnpNMCA4LjI0bDguMjggOS4yN2MuODQuOTQgMi40LjM1IDIuNC0uOTFWOC4yNEg4LjE5djUuNDRMMy4zMyA4LjI0WiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE0LjA3IDYuMDN2Mi4yMmg1Ljg3bC01Ljg1IDUuNzYtLjAyLS4zMVY4LjI1SDExLjd2NS40NWE0LjI2IDQuMjYgMCAwIDAgNC4yNiA0LjIyaDUuNjhWMTUuN0gxNS45bDUuNzMtNS42M3Y1LjYzSDI0di01LjQ3YTQuMiA0LjIgMCAwIDAtNC4yLTQuMnpNMCA4LjI0bDguMjggOS4yN2MuODQuOTQgMi40LjM1IDIuNC0uOTFWOC4yNEg4LjE5djUuNDRMMy4zMyA4LjI0WiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTQuMDcgNi4wM3YyLjIyaDUuODdsLTUuODUgNS43Ni0uMDItLjMxVjguMjVIMTEuN3Y1LjQ1YTQuMjYgNC4yNiAwIDAgMCA0LjI2IDQuMjJoNS42OFYxNS43SDE1LjlsNS43My01LjYzdjUuNjNIMjR2LTUuNDdhNC4yIDQuMiAwIDAgMC00LjItNC4yek0wIDguMjRsOC4yOCA5LjI3Yy44NC45NCAyLjQuMzUgMi40LS45MVY4LjI0SDguMTl2NS40NEwzLjMzIDguMjRaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type V0LogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** v0, brand colour #000000. */
export function V0Logo({ size = 48, variant = "icon", color = "currentColor", alt = "v0", style, ...props }: V0LogoProps) {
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

export default V0Logo;
