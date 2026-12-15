// Ghost logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxNTE3MWEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBhMTIgMTIgMCAxIDAgMCAyNCAxMiAxMiAwIDAgMCAwLTI0bS4yNiAyLjMxYzIuNDcgMCA1LjExIDIuMDEgNS45IDIuOTdsLjI0LjNjMS42NCAxLjk5IDMuNTcgNC4zNCAzLjU3IDYuOTYgMCAzLjcyLTIuOTggNS44LTYuMTYgNy41LTEuNDMuNzgtMi45OCAxLjUyLTQuNzUgMS41Mi00LjU0IDAtOC4zNy0zLjU3LTguMzctOC4xMSAwLS43MS4xNy0xLjQzLjM1LTIuMTZxLjItLjc3LjMtMS41NGMuNTUtNC41NCAyLjk3LTYuOCA4LjQzLTcuNDF6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBhMTIgMTIgMCAxIDAgMCAyNCAxMiAxMiAwIDAgMCAwLTI0bS4yNiAyLjMxYzIuNDcgMCA1LjExIDIuMDEgNS45IDIuOTdsLjI0LjNjMS42NCAxLjk5IDMuNTcgNC4zNCAzLjU3IDYuOTYgMCAzLjcyLTIuOTggNS44LTYuMTYgNy41LTEuNDMuNzgtMi45OCAxLjUyLTQuNzUgMS41Mi00LjU0IDAtOC4zNy0zLjU3LTguMzctOC4xMSAwLS43MS4xNy0xLjQzLjM1LTIuMTZxLjItLjc3LjMtMS41NGMuNTUtNC41NCAyLjk3LTYuOCA4LjQzLTcuNDF6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDEgMCAwIDI0IDEyIDEyIDAgMCAwIDAtMjRtLjI2IDIuMzFjMi40NyAwIDUuMTEgMi4wMSA1LjkgMi45N2wuMjQuM2MxLjY0IDEuOTkgMy41NyA0LjM0IDMuNTcgNi45NiAwIDMuNzItMi45OCA1LjgtNi4xNiA3LjUtMS40My43OC0yLjk4IDEuNTItNC43NSAxLjUyLTQuNTQgMC04LjM3LTMuNTctOC4zNy04LjExIDAtLjcxLjE3LTEuNDMuMzUtMi4xNnEuMi0uNzcuMy0xLjU0Yy41NS00LjU0IDIuOTctNi44IDguNDMtNy40MXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type GhostLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Ghost, brand colour #15171A. */
export function GhostLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Ghost", style, ...props }: GhostLogoProps) {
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

export default GhostLogo;
