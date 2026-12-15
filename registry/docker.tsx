// Docker logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4NSI+PHBhdGggZmlsbD0iIzIzOTZlZCIgZD0iTTI1MC43MiA3MC41Yy01Ljc3LTQtMTguOTgtNS41LTI5LjMtMy41LTEuMi0xMC02LjczLTE4Ljc1LTE2LjM0LTI2LjVsLTUuNTMtNC0zLjg0IDUuNzVjLTQuOCA3LjUtNy4yIDE4LTYuNDggMjhhMzMuNCAzMy40IDAgMCAwIDUuMDQgMTUuMjVjLTMuMzYgMi0xMC4zMyA0LjUtMTkuNDUgNC41SDEuMTZsLS40OCAyYy0xLjY5IDEwLTEuNjkgNDEuMjUgMTggNjUuMjQgMTQuOSAxOC4yNSAzNyAyNy41IDY2LjA2IDI3LjUgNjIuOTMgMCAxMDkuNTMtMzAuMjUgMTMxLjM5LTg1IDguNjQuMjYgMjcuMTQgMCAzNi41LTE4Ljc0LjI1LS41LjczLTEuNSAyLjQtNS4yNWwuOTctMnpNMTM5Ljk5IDBoLTI2LjQydjI1aDI2LjQyem0wIDMwaC0yNi40MnYyNWgyNi40MnptLTMxLjIzIDBIODIuMzR2MjVoMjYuNDJ6bS0zMS4yMiAwSDUxLjF2MjVoMjYuNDN6TTQ2LjMgNjBIMTkuOXYyNWgyNi40MnptMzEuMjMgMEg1MS4xdjI1aDI2LjQzem0zMS4yMiAwSDgyLjM0djI1aDI2LjQyek0xNDAgNjBoLTI2LjQzdjI1SDE0MHptMzEuMjIgMEgxNDQuOHYyNWgyNi40MnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuOTggMTEuMDhoMi4xMmEuMi4yIDAgMCAwIC4xOS0uMTlWOS4wMWEuMi4yIDAgMCAwLS4xOS0uMTloLTIuMTJhLjIuMiAwIDAgMC0uMTguMTl2MS44OGMwIC4xLjA4LjE5LjE4LjE5bS0yLjk1LTUuNDNoMi4xMmEuMi4yIDAgMCAwIC4xOC0uMTlWMy41N2EuMi4yIDAgMCAwLS4xOC0uMThoLTIuMTJhLjIuMiAwIDAgMC0uMTkuMTh2MS45YzAgLjEuMDkuMTguMTkuMThtMCAyLjcxaDIuMTJhLjIuMiAwIDAgMCAuMTgtLjE4VjYuMjlhLjIuMiAwIDAgMC0uMTgtLjE4aC0yLjEyYS4yLjIgMCAwIDAtLjE5LjE4djEuODljMCAuMS4wOS4xOC4xOS4xOG0tMi45MyAwaDIuMTJhLjIuMiAwIDAgMCAuMTgtLjE4VjYuMjlhLjIuMiAwIDAgMC0uMTgtLjE4SDguMWEuMi4yIDAgMCAwLS4xOC4xOHYxLjg5cS4wMS4xNi4xOC4xOG0tMi45NiAwaDIuMTFhLjIuMiAwIDAgMCAuMTktLjE4VjYuMjlhLjIuMiAwIDAgMC0uMTktLjE4aC0yLjFhLjIuMiAwIDAgMC0uMTkuMTh2MS44OXEuMDEuMTYuMTkuMThtNS44OSAyLjcyaDIuMTJhLjIuMiAwIDAgMCAuMTgtLjE5VjkuMDFhLjIuMiAwIDAgMC0uMTgtLjE5aC0yLjEyYS4yLjIgMCAwIDAtLjE5LjE5djEuODhjMCAuMS4wOS4xOS4xOS4xOW0tMi45MyAwaDIuMTJhLjIuMiAwIDAgMCAuMTgtLjE5VjkuMDFhLjIuMiAwIDAgMC0uMTgtLjE5SDguMWEuMi4yIDAgMCAwLS4xOC4xOXYxLjg4YzAgLjEuMDguMTkuMTguMTltLTIuOTYgMGgyLjExYS4yLjIgMCAwIDAgLjE5LS4xOVY5LjAxYS4yLjIgMCAwIDAtLjE4LS4xOUg1LjE0YS4yLjIgMCAwIDAtLjE5LjE5djEuODhjMCAuMS4wOC4xOS4xOS4xOW0tMi45MiAwaDIuMTJhLjIuMiAwIDAgMCAuMTgtLjE5VjkuMDFhLjIuMiAwIDAgMC0uMTgtLjE5SDIuMjJhLjIuMiAwIDAgMC0uMTkuMTl2MS44OGMwIC4xLjA4LjE5LjE5LjE5bTIxLjU0LTEuMTljLS4wNi0uMDUtLjY3LS41MS0xLjk1LS41MXEtLjUgMC0xLjAxLjA5YTMuOCAzLjggMCAwIDAtMS43Mi0yLjU3bC0uMzQtLjItLjIzLjMzYTUgNSAwIDAgMC0uNiAxLjQzcS0uMzYgMS40Ny40IDIuNjZhNSA1IDAgMCAxLTEuNzUuNDJILjc2YS43NS43NSAwIDAgMC0uNzYuNzUgMTEgMTEgMCAwIDAgLjcgNC4wNiA2IDYgMCAwIDAgMi40IDMuMTJjMS4xOC43MyAzLjEgMS4xNCA1LjI4IDEuMTRhMTYgMTYgMCAwIDAgMi45My0uMjYgMTIgMTIgMCAwIDAgMy44Mi0xLjQgMTEgMTEgMCAwIDAgMi42MS0yLjEzYzEuMjUtMS40MiAyLTMgMi41NS00LjRoLjIzYzEuMzcgMCAyLjIxLS41NSAyLjY4LTFxLjQ2LS40Ni43LTEuMDZsLjEtLjI4WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type DockerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Docker, brand colour #2496ED. */
export function DockerLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Docker", style, ...props }: DockerLogoProps) {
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

export default DockerLogo;
