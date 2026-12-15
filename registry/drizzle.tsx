// Drizzle ORM logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2Yzk3MDciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTUuMzUgMTEuODJhMS4wNCAxLjA0IDAgMCAwLS40LTEuNDIgMS4wNiAxLjA2IDAgMCAwLTEuNDMuNEwuMTQgMTYuN2ExLjAzIDEuMDMgMCAwIDAgLjQgMS40MiAxLjA2IDEuMDYgMCAwIDAgMS40My0uNHptMTEuMjIgMGExLjA0IDEuMDQgMCAwIDAtLjQtMS40MiAxLjA2IDEuMDYgMCAwIDAtMS40My40bC0zLjM4IDUuOWExLjA0IDEuMDQgMCAwIDAgLjM5IDEuNDJjLjUuMjkgMS4xNS4xIDEuNDQtLjR6bTcuMy00LjUyYTEuMDQgMS4wNCAwIDAgMC0uNC0xLjQyIDEuMDYgMS4wNiAwIDAgMC0xLjQ0LjRsLTMuMzggNS45YTEuMDQgMS4wNCAwIDAgMCAuNCAxLjQyIDEuMDYgMS4wNiAwIDAgMCAxLjQzLS40em0tMTEuMjMgMGExLjAzIDEuMDMgMCAwIDAtLjQtMS40MiAxLjA2IDEuMDYgMCAwIDAtMS40My40bC0zLjM4IDUuOWExLjA0IDEuMDQgMCAwIDAgLjQgMS40MmMuNS4yOCAxLjE0LjEgMS40My0uNHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNjNWY3NGYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTUuMzUgMTEuODJhMS4wNCAxLjA0IDAgMCAwLS40LTEuNDIgMS4wNiAxLjA2IDAgMCAwLTEuNDMuNEwuMTQgMTYuN2ExLjAzIDEuMDMgMCAwIDAgLjQgMS40MiAxLjA2IDEuMDYgMCAwIDAgMS40My0uNHptMTEuMjIgMGExLjA0IDEuMDQgMCAwIDAtLjQtMS40MiAxLjA2IDEuMDYgMCAwIDAtMS40My40bC0zLjM4IDUuOWExLjA0IDEuMDQgMCAwIDAgLjM5IDEuNDJjLjUuMjkgMS4xNS4xIDEuNDQtLjR6bTcuMy00LjUyYTEuMDQgMS4wNCAwIDAgMC0uNC0xLjQyIDEuMDYgMS4wNiAwIDAgMC0xLjQ0LjRsLTMuMzggNS45YTEuMDQgMS4wNCAwIDAgMCAuNCAxLjQyIDEuMDYgMS4wNiAwIDAgMCAxLjQzLS40em0tMTEuMjMgMGExLjAzIDEuMDMgMCAwIDAtLjQtMS40MiAxLjA2IDEuMDYgMCAwIDAtMS40My40bC0zLjM4IDUuOWExLjA0IDEuMDQgMCAwIDAgLjQgMS40MmMuNS4yOCAxLjE0LjEgMS40My0uNHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNS4zNSAxMS44MmExLjA0IDEuMDQgMCAwIDAtLjQtMS40MiAxLjA2IDEuMDYgMCAwIDAtMS40My40TC4xNCAxNi43YTEuMDMgMS4wMyAwIDAgMCAuNCAxLjQyIDEuMDYgMS4wNiAwIDAgMCAxLjQzLS40em0xMS4yMiAwYTEuMDQgMS4wNCAwIDAgMC0uNC0xLjQyIDEuMDYgMS4wNiAwIDAgMC0xLjQzLjRsLTMuMzggNS45YTEuMDQgMS4wNCAwIDAgMCAuMzkgMS40MmMuNS4yOSAxLjE1LjEgMS40NC0uNHptNy4zLTQuNTJhMS4wNCAxLjA0IDAgMCAwLS40LTEuNDIgMS4wNiAxLjA2IDAgMCAwLTEuNDQuNGwtMy4zOCA1LjlhMS4wNCAxLjA0IDAgMCAwIC40IDEuNDIgMS4wNiAxLjA2IDAgMCAwIDEuNDMtLjR6bS0xMS4yMyAwYTEuMDMgMS4wMyAwIDAgMC0uNC0xLjQyIDEuMDYgMS4wNiAwIDAgMC0xLjQzLjRsLTMuMzggNS45YTEuMDQgMS4wNCAwIDAgMCAuNCAxLjQyYy41LjI4IDEuMTQuMSAxLjQzLS40eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type DrizzleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Drizzle ORM, brand colour #C5F74F. */
export function DrizzleLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Drizzle ORM", style, ...props }: DrizzleLogoProps) {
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

export default DrizzleLogo;
