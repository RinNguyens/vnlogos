// YouTube Music logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9InJlZCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjM3NiAwIDAgNS4zNzYgMCAxMnM1LjM3NiAxMiAxMiAxMiAxMi01LjM3NiAxMi0xMlMxOC42MjQgMCAxMiAwbTAgMTkuMTA0Yy0zLjkyNCAwLTcuMTA0LTMuMTgtNy4xMDQtNy4xMDRTOC4wNzYgNC44OTYgMTIgNC44OTZzNy4xMDQgMy4xOCA3LjEwNCA3LjEwNC0zLjE4IDcuMTA0LTcuMTA0IDcuMTA0bTAtMTMuMzMyYy0zLjQzMiAwLTYuMjI4IDIuNzk2LTYuMjI4IDYuMjI4UzguNTY4IDE4LjIyOCAxMiAxOC4yMjhzNi4yMjgtMi43OTYgNi4yMjgtNi4yMjhTMTUuNDMyIDUuNzcyIDEyIDUuNzcyTTkuNjg0IDE1LjU0VjguNDZMMTUuODE2IDEyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjM3NiAwIDAgNS4zNzYgMCAxMnM1LjM3NiAxMiAxMiAxMiAxMi01LjM3NiAxMi0xMlMxOC42MjQgMCAxMiAwbTAgMTkuMTA0Yy0zLjkyNCAwLTcuMTA0LTMuMTgtNy4xMDQtNy4xMDRTOC4wNzYgNC44OTYgMTIgNC44OTZzNy4xMDQgMy4xOCA3LjEwNCA3LjEwNC0zLjE4IDcuMTA0LTcuMTA0IDcuMTA0bTAtMTMuMzMyYy0zLjQzMiAwLTYuMjI4IDIuNzk2LTYuMjI4IDYuMjI4UzguNTY4IDE4LjIyOCAxMiAxOC4yMjhzNi4yMjgtMi43OTYgNi4yMjgtNi4yMjhTMTUuNDMyIDUuNzcyIDEyIDUuNzcyTTkuNjg0IDE1LjU0VjguNDZMMTUuODE2IDEyeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type YoutubemusicLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** YouTube Music, brand colour #FF0000. */
export function YoutubemusicLogo({ size = 48, variant = "icon", color = "currentColor", alt = "YouTube Music", style, ...props }: YoutubemusicLogoProps) {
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

export default YoutubemusicLogo;
