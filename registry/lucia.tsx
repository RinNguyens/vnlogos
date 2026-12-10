// Lucia logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM1ZjU3ZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIwLjM4MiAyMC43MTQgMTIgMCAzLjYxOCAyMC43MTQgMi4yODggMjRoMTkuNDIzek0xMiAxMy42MWwtNS43MyA3LjA1OCAxLjI4OC0zLjE4NEwxMiA2LjUwNWw0LjQ0MiAxMC45NzggMS4yODkgMy4xODR6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuMzgyIDIwLjcxNCAxMiAwIDMuNjE4IDIwLjcxNCAyLjI4OCAyNGgxOS40MjN6TTEyIDEzLjYxbC01LjczIDcuMDU4IDEuMjg4LTMuMTg0TDEyIDYuNTA1bDQuNDQyIDEwLjk3OCAxLjI4OSAzLjE4NHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type LuciaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Lucia, brand colour #5F57FF. */
export function LuciaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Lucia", style, ...props }: LuciaLogoProps) {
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

export default LuciaLogo;
