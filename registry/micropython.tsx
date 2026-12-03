// MicroPython logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk1pY3JvUHl0aG9uPC90aXRsZT48cGF0aCBkPSJNMCAwaDEyMi43NnYxOTkuODZoMTAuNDhWMEgyNTZ2MjU2aC01Ni4xNFY1Ni4xNGgtMTAuNDhWMjU2SDY2LjYyVjU2LjE0bC0xMC40OC4zNzVWMjU2SDB6bTIzNy4yODcgMjA4LjA5NGgtMTQuOTcxdjI1LjQ1aDE0Ljk3eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk1pY3JvUHl0aG9uPC90aXRsZT48cGF0aCBkPSJNMCAwaDEyMi43NnYxOTkuODZoMTAuNDhWMEgyNTZ2MjU2aC01Ni4xNFY1Ni4xNGgtMTAuNDhWMjU2SDY2LjYyVjU2LjE0bC0xMC40OC4zNzVWMjU2SDB6bTIzNy4yODcgMjA4LjA5NGgtMTQuOTcxdjI1LjQ1aDE0Ljk3eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAwaDExLjUwOXYxOC43MzdoLjk4MlYwSDI0djI0aC01LjI2M1Y1LjI2M2gtLjk4M1YyNEg2LjI0NlY1LjI2M2wtLjk4My4wMzVWMjRIMHptMjIuMjQ2IDE5LjUwOWgtMS40MDR2Mi4zODZoMS40MDR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MicropythonLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** MicroPython, brand colour #2B2728. */
export function MicropythonLogo({ size = 48, variant = "icon", color = "currentColor", alt = "MicroPython", style, ...props }: MicropythonLogoProps) {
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

export default MicropythonLogo;
