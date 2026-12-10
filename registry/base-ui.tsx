// Base UI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM5MTkxOTEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjA4MiA2LjU2MmEuNTIuNTIgMCAwIDAtLjU0Ni41MjlWMjRhOC43MjcgOC43MjcgMCAwIDAgLjU0Ni0xNy40MzhNMTEuNDQ2IDkuNlYyNGMtNC44MiAwLTguNzI4LTQuMjk4LTguNzI4LTkuNlYwYzQuODIgMCA4LjcyOCA0LjI5OCA4LjcyOCA5LjYiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNlZGVkZWQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjA4MiA2LjU2MmEuNTIuNTIgMCAwIDAtLjU0Ni41MjlWMjRhOC43MjcgOC43MjcgMCAwIDAgLjU0Ni0xNy40MzhNMTEuNDQ2IDkuNlYyNGMtNC44MiAwLTguNzI4LTQuMjk4LTguNzI4LTkuNlYwYzQuODIgMCA4LjcyOCA0LjI5OCA4LjcyOCA5LjYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuMDgyIDYuNTYyYS41Mi41MiAwIDAgMC0uNTQ2LjUyOVYyNGE4LjcyNyA4LjcyNyAwIDAgMCAuNTQ2LTE3LjQzOE0xMS40NDYgOS42VjI0Yy00LjgyIDAtOC43MjgtNC4yOTgtOC43MjgtOS42VjBjNC44MiAwIDguNzI4IDQuMjk4IDguNzI4IDkuNiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type BaseUiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Base UI, brand colour #EDEDED. */
export function BaseUiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Base UI", style, ...props }: BaseUiLogoProps) {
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

export default BaseUiLogo;
