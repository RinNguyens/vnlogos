// Reason ML logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2RkNGIzOSIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE1MS4zMyAyMzIuNjc0aC0yOC44NWwtMTQuMjE1LTI3LjAzOEg4OS4zMTF2MjcuMDM4SDYzLjgwN3YtOTcuNjk3aDQzLjljMjUuOTIzIDAgNDAuNjk2IDEyLjU0MyA0MC42OTYgMzQuMjg0IDAgMTQuNzczLTYuMTMyIDI1LjY0NC0xNy40MiAzMS40OTd6bS02Mi4wMTktNzcuMzV2MjkuOTY0aDE4LjUzNmMxMC4zMTMgMCAxNi4zMDYtNS4yOTUgMTYuMzA2LTE1LjE5IDAtOS42MTctNS45OTMtMTQuNzc0LTE2LjMwNi0xNC43NzR6bTc1LjM5OC0yMC4zNDdoNzcuMDd2MjAuMzQ3aC01MS41NjV2MTguMjU4aDQ2LjU0OHYyMC4yMDhsLTQ2LjU0OC4xNHYxOC4zOTZoNTIuOTZ2MjAuMzQ4aC03OC40NjV6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0icmVhc29ubWwtbW9uby1jdXQiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjAiIHk9IjAiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjU2Ij48ZyBmaWxsPSIjMDAwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTUxLjMzIDIzMi42NzRoLTI4Ljg1bC0xNC4yMTUtMjcuMDM4SDg5LjMxMXYyNy4wMzhINjMuODA3di05Ny42OTdoNDMuOWMyNS45MjMgMCA0MC42OTYgMTIuNTQzIDQwLjY5NiAzNC4yODQgMCAxNC43NzMtNi4xMzIgMjUuNjQ0LTE3LjQyIDMxLjQ5N3ptLTYyLjAxOS03Ny4zNXYyOS45NjRoMTguNTM2YzEwLjMxMyAwIDE2LjMwNi01LjI5NSAxNi4zMDYtMTUuMTkgMC05LjYxNy01Ljk5My0xNC43NzQtMTYuMzA2LTE0Ljc3NHptNzUuMzk4LTIwLjM0N2g3Ny4wN3YyMC4zNDdoLTUxLjU2NXYxOC4yNThoNDYuNTQ4djIwLjIwOGwtNDYuNTQ4LjE0djE4LjM5Nmg1Mi45NnYyMC4zNDhoLTc4LjQ2NXoiLz48L2c+PC9tYXNrPjwvZGVmcz48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgZmlsbD0iY3VycmVudENvbG9yIiBtYXNrPSJ1cmwoI3JlYXNvbm1sLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
