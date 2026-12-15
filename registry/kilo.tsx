// Kilo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPktpbG88L3RpdGxlPjxwYXRoIGZpbGw9IiMyMzFmMjAiIGQ9Ik0wIDB2MjU2aDI1NlYwem0yMzcgMjM3SDE5VjE5aDIxOHptLTgwLjYtNTNoMjMuN3YxOWgtMjkuN2wtMTMtMTIuOHYtMjkuOGgxOXptNDIuNyAwaC0xOXYtMjMuNmgtMjMuN3YtMTloMjkuOGwxMyAxMi45em0tODAuNi0yNy42aC0xOXYtMTloMTl6bS02MS42LTE5aDE5djQyLjdoNDIuNnYxOUg2OS44bC0xMy0xMi45ek0xOTkgOTkuN3YxOWgtNjEuNnYtMTloMjEuMlY3NS45aC0yMS4ydi0xOWgyNy4zbDEyLjggMTIuOXYyOS44ek03NiA3OC4yaDIzLjdsMTkgMTl2MjEuM2gtMTlWOTcuMkg3NS45djIxLjNoLTE5VjU3aDE5em00Mi42IDBoLTE5VjU3aDE5eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPktpbG88L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDB2MjU2aDI1NlYwem0yMzcuMDQgMjM3LjA0SDE4Ljk2VjE4Ljk2aDIxOC4wOHptLTgwLjYtNTIuOTVoMjMuN3YxOC45NmgtMjkuNzlsLTEyLjg3LTEyLjg3di0yOS44aDE4Ljk3em00Mi42NyAwaC0xOC45NnYtMjMuN2gtMjMuN3YtMTguOTdoMjkuOGwxMi44NiAxMi44N3ptLTgwLjYtMjcuNjVIOTkuNTd2LTE4Ljk2aDE4Ljk2ek01Ni45IDEzNy40OGgxOC45NnY0Mi42N2g0Mi42N3YxOC45Nkg2OS43NmwtMTIuODctMTIuODd6bTE0Mi4yLTM3LjkydjE4Ljk2aC02MS42M1Y5OS41NmgyMS4ydi0yMy43aC0yMS4yVjU2Ljg4aDI3LjI5bDEyLjg3IDEyLjg3djI5Ljh6TTc1Ljg1IDc4LjIyaDIzLjdsMTguOTcgMTguOTZ2MjEuMzRIOTkuNTZWOTcuMTloLTIzLjd2MjEuMzNINTYuODhWNTYuODloMTguOTZ6bTQyLjY3IDBIOTkuNTZWNTYuOWgxOC45NnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPktpbG88L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMHYyNTZoMjU2VjB6bTIzNyAyMzdIMTlWMTloMjE4em0tODAuNi01M2gyMy43djE5aC0yOS43bC0xMy0xMi44di0yOS44aDE5em00Mi43IDBoLTE5di0yMy42aC0yMy43di0xOWgyOS44bDEzIDEyLjl6bS04MC42LTI3LjZoLTE5di0xOWgxOXptLTYxLjYtMTloMTl2NDIuN2g0Mi42djE5SDY5LjhsLTEzLTEyLjl6TTE5OSA5OS43djE5aC02MS42di0xOWgyMS4yVjc1LjloLTIxLjJ2LTE5aDI3LjNsMTIuOCAxMi45djI5Ljh6TTc2IDc4LjJoMjMuN2wxOSAxOXYyMS4zaC0xOVY5Ny4ySDc1Ljl2MjEuM2gtMTlWNTdoMTl6bTQyLjYgMGgtMTlWNTdoMTl6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type KiloLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Kilo. */
export function KiloLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Kilo", style, ...props }: KiloLogoProps) {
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

export default KiloLogo;
