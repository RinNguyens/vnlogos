// Applitools logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM1MCI+PHRpdGxlPkFwcGxpdG9vbHM8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMGEyOTgiIGQ9Ik0xOTUuNyAxNzQuN2EyMzggMjM4IDAgMCAxLTUuMSA0OS4yYy0yMS44LTEzLjYtNTAuNy0zMC04OC44LTQ5LjIgMzgtMTkuMiA2Ny0zNS42IDg4LjgtNDkuMmEyMzkgMjM5IDAgMCAxIDUuMSA0OS4yTTI1NiA3NC4yVjIxLjVhMTAyMyAxMDIzIDAgMCAxLTU2LjggNDYuN0ExODIgMTgyIDAgMCAwIDExOC43IDBhMjIwIDIyMCAwIDAgMSA1OSA4NEM3MC4yIDE2MS40IDAgMTc0LjggMCAxNzQuOHM3MC4xIDEzLjQgMTc3LjggOTAuNmEyMjAgMjIwIDAgMCAxLTU5LjEgODQuMSAxODEgMTgxIDAgMCAwIDgwLjUtNjguMkExMDIyIDEwMjIgMCAwIDEgMjU2IDMyOHYtNTIuN3MtNi40LTEwLjgtMzcuMy0zMi43YzcuOS0yMSAxMi4yLTQ0IDEyLjItNjcuOGExOTQgMTk0IDAgMCAwLTEyLjItNjcuOEMyNDkuNiA4NSAyNTYgNzQuMiAyNTYgNzQuMiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM1MCI+PHRpdGxlPkFwcGxpdG9vbHM8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTE5NS43IDE3NC43YTIzOCAyMzggMCAwIDEtNS4xIDQ5LjJjLTIxLjgtMTMuNi01MC43LTMwLTg4LjgtNDkuMiAzOC0xOS4yIDY3LTM1LjYgODguOC00OS4yYTIzOSAyMzkgMCAwIDEgNS4xIDQ5LjJNMjU2IDc0LjJWMjEuNWExMDIzIDEwMjMgMCAwIDEtNTYuOCA0Ni43QTE4MiAxODIgMCAwIDAgMTE4LjcgMGEyMjAgMjIwIDAgMCAxIDU5IDg0QzcwLjIgMTYxLjQgMCAxNzQuOCAwIDE3NC44czcwLjEgMTMuNCAxNzcuOCA5MC42YTIyMCAyMjAgMCAwIDEtNTkuMSA4NC4xIDE4MSAxODEgMCAwIDAgODAuNS02OC4yQTEwMjIgMTAyMiAwIDAgMSAyNTYgMzI4di01Mi43cy02LjQtMTAuOC0zNy4zLTMyLjdjNy45LTIxIDEyLjItNDQgMTIuMi02Ny44YTE5NCAxOTQgMCAwIDAtMTIuMi02Ny44QzI0OS42IDg1IDI1NiA3NC4yIDI1NiA3NC4yIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ApplitoolsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Applitools, brand colour #00A298. */
export function ApplitoolsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Applitools", style, ...props }: ApplitoolsLogoProps) {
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

export default ApplitoolsLogo;
