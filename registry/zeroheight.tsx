// zeroheight logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MyI+PHRpdGxlPnplcm9oZWlnaHQ8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZjQ4NTIiIGQ9Ik0xNzQuMiAxNDguOWE1NyA1NyAwIDAgMSA1Ny40IDU3YzAgMzEuNS0yNS43IDU3LTU3LjQgNTdzLTU3LjQtMjUuNS01Ny40LTU3IDI1LjctNTcgNTcuNC01N00xNS44IDBsMTE0LjYgNy41LTcuNiAxMTMuNy04LjMgMTEzLjhMMCAyMjYuN2M0LjUtNjEuNCA1Ny4yLTEwOCAxMTguNy0xMDUuN0w4LjMgMTEzLjh6bTEyNy45IDUwTDI1NiA3My40bC0xMzYuMSA4OHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MyI+PHRpdGxlPnplcm9oZWlnaHQ8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTE3NC4yIDE0OC45YTU3IDU3IDAgMCAxIDU3LjQgNTdjMCAzMS41LTI1LjcgNTctNTcuNCA1N3MtNTcuNC0yNS41LTU3LjQtNTcgMjUuNy01NyA1Ny40LTU3TTE1LjggMGwxMTQuNiA3LjUtNy42IDExMy43LTguMyAxMTMuOEwwIDIyNi43YzQuNS02MS40IDU3LjItMTA4IDExOC43LTEwNS43TDguMyAxMTMuOHptMTI3LjkgNTBMMjU2IDczLjRsLTEzNi4xIDg4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ZeroheightLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** zeroheight, brand colour #FF4852. */
export function ZeroheightLogo({ size = 48, variant = "icon", color = "currentColor", alt = "zeroheight", style, ...props }: ZeroheightLogoProps) {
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

export default ZeroheightLogo;
