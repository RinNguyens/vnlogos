// Reason ML logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2RkNGIzOSIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE1MS4zIDIzMi43aC0yOC44bC0xNC4yLTI3aC0xOXYyN0g2My44VjEzNWg0NGMyNS44IDAgNDAuNiAxMi41IDQwLjYgMzQuMyAwIDE0LjctNi4xIDI1LjYtMTcuNCAzMS41em0tNjItNzcuNHYzMGgxOC41YzEwLjQgMCAxNi40LTUuMyAxNi40LTE1LjIgMC05LjYtNi0xNC44LTE2LjQtMTQuOHptNzUuNC0yMC4zaDc3djIwLjNoLTUxLjV2MTguM2g0Ni42djIwLjJsLTQ2LjYuMXYxOC40aDUzdjIwLjRoLTc4LjV6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0icmVhc29ubWwtbW9uby1jdXQiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjU2IiB4PSIwIiB5PSIwIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBkPSJNMTUxLjMgMjMyLjdoLTI4LjhsLTE0LjItMjdoLTE5djI3SDYzLjhWMTM1aDQ0YzI1LjggMCA0MC42IDEyLjUgNDAuNiAzNC4zIDAgMTQuNy02LjEgMjUuNi0xNy40IDMxLjV6bS02Mi03Ny40djMwaDE4LjVjMTAuNCAwIDE2LjQtNS4zIDE2LjQtMTUuMiAwLTkuNi02LTE0LjgtMTYuNC0xNC44em03NS40LTIwLjNoNzd2MjAuM2gtNTEuNXYxOC4zaDQ2LjZ2MjAuMmwtNDYuNi4xdjE4LjRoNTN2MjAuNGgtNzguNXoiLz48L21hc2s+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgyNTZ2MjU2SDB6IiBtYXNrPSJ1cmwoI3JlYXNvbm1sLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ReasonmlLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Reason ML, brand colour #DD4B39. */
export function ReasonmlLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Reason ML", style, ...props }: ReasonmlLogoProps) {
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

export default ReasonmlLogo;
