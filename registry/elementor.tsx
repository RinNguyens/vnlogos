// Elementor logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM5MjAwM2IiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBDNS4zNzIgMCAwIDUuMzcyIDAgMTJjMCA2LjYyNiA1LjM3MiAxMiAxMiAxMnMxMi01LjM3MiAxMi0xMmMwLTYuNjI2LTUuMzcyLTEyLTEyLTEyTTkgMTdIN1Y3aDJabTggMGgtNnYtMmg2Wm0wLTRoLTZ2LTJoNlptMC00aC02VjdoNloiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNjMDAwNGUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBDNS4zNzIgMCAwIDUuMzcyIDAgMTJjMCA2LjYyNiA1LjM3MiAxMiAxMiAxMnMxMi01LjM3MiAxMi0xMmMwLTYuNjI2LTUuMzcyLTEyLTEyLTEyTTkgMTdIN1Y3aDJabTggMGgtNnYtMmg2Wm0wLTRoLTZ2LTJoNlptMC00aC02VjdoNloiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjM3MiAwIDAgNS4zNzIgMCAxMmMwIDYuNjI2IDUuMzcyIDEyIDEyIDEyczEyLTUuMzcyIDEyLTEyYzAtNi42MjYtNS4zNzItMTItMTItMTJNOSAxN0g3VjdoMlptOCAwaC02di0yaDZabTAtNGgtNnYtMmg2Wm0wLTRoLTZWN2g2WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ElementorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Elementor, brand colour #92003B. */
export function ElementorLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Elementor", style, ...props }: ElementorLogoProps) {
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

export default ElementorLogo;
