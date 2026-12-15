// Moment.js logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGcgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBmaWxsPSIjMzc2NjYwIiBkPSJNMTI4IDI1NmExMjggMTI4IDAgMSAwIDAtMjU2IDEyOCAxMjggMCAwIDAgMCAyNTZtMC0xOS4yYTEwOC44IDEwOC44IDAgMSAxIDAtMjE3LjYgMTA4LjggMTA4LjggMCAwIDEgMCAyMTcuNiIvPjxwYXRoIGZpbGw9IiM1Mjk5OTAiIGQ9Ik0xMjggMjMwLjRhMTAyLjQgMTAyLjQgMCAxIDAgMC0yMDQuOCAxMDIuNCAxMDIuNCAwIDAgMCAwIDIwNC44TTEyOCAzMmE2LjQgNi40IDAgMCAwLTYuNCA2LjR2ODMuMkg3Ni44YTYuNCA2LjQgMCAwIDAtNi40IDYuNGMwIDMuNSAzIDYuNCA2LjQgNi40aDU3LjZ2LTk2QTYuNCA2LjQgMCAwIDAgMTI4IDMyIi8+PC9nPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGcgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0xMjggMjU2YTEyOCAxMjggMCAxIDAgMC0yNTYgMTI4IDEyOCAwIDAgMCAwIDI1Nm0wLTE5LjJhMTA4LjggMTA4LjggMCAxIDEgMC0yMTcuNiAxMDguOCAxMDguOCAwIDAgMSAwIDIxNy42Ii8+PHBhdGggZD0iTTEyOCAyMzAuNGExMDIuNCAxMDIuNCAwIDEgMCAwLTIwNC44IDEwMi40IDEwMi40IDAgMCAwIDAgMjA0LjhNMTI4IDMyYTYuNCA2LjQgMCAwIDAtNi40IDYuNHY4My4ySDc2LjhhNi40IDYuNCAwIDAgMC02LjQgNi40YzAgMy41IDMgNi40IDYuNCA2LjRoNTcuNnYtOTZBNi40IDYuNCAwIDAgMCAxMjggMzIiLz48L2c+PC9zdmc+Cg==\") center / contain no-repeat";

export type MomentjsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Moment.js, brand colour #376660. */
export function MomentjsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Moment.js", style, ...props }: MomentjsLogoProps) {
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

export default MomentjsLogo;
