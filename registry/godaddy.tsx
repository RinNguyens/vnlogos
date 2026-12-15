// GoDaddy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxYmRiZGIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIwLjcgMi4yOUMxOC4yLjc0IDE0LjkyIDEuMSAxMiAyLjk0IDkuMDggMS4xIDUuNzkuNzQgMy4zIDIuM2MtMy45NCAyLjQ2LTQuNDIgOC44LTEuMDcgMTQuMTdDNC43IDIwLjQgOC41NiAyMi43MyAxMiAyMi42OGMzLjQ0LjA1IDcuMy0yLjI3IDkuNzctNi4yMiAzLjM1LTUuMzYgMi44Ny0xMS43LTEuMDctMTQuMTdNNC4wNCAxNS4zM2ExMyAxMyAwIDAgMS0xLjU0LTMuNTQgMTAgMTAgMCAwIDEtLjM0LTMuMzRjLjE1LTEuOTguOTYtMy41MyAyLjI3LTQuMzVzMy4wNS0uODcgNC45LS4xM3EuNDIuMTcuODMuMzhBMTUgMTUgMCAwIDAgNy41IDcuNTRjLTIuMDMgMy4yNi0yLjY1IDYuODgtMS45NCA5Ljc3YTEzIDEzIDAgMCAxLTEuNTItMS45OG0xNy40Ny0zLjU0YTEzIDEzIDAgMCAxLTEuNTUgMy41NCAxMyAxMyAwIDAgMS0xLjUxIDEuOThjLjYzLTIuNTkuMi01Ljc2LTEuMzYtOC43M2EuNC40IDAgMCAwLS41Ni0uMTZsLTQuODUgMy4wNGEuNC40IDAgMCAwLS4xMy41NGwuNzEgMS4xNGEuNC40IDAgMCAwIC41NS4xM2wzLjE1LTEuOTdxLjE1LjQ0LjI4LjkyLjQ0IDEuNjMuMzMgMy4zM2MtLjE1IDEuOTktLjk1IDMuNTMtMi4yNyA0LjM1YTQuNCA0LjQgMCAwIDEtMi4yNS42NWgtLjFhNC40IDQuNCAwIDAgMS0yLjI1LS42NWMtMS4zMS0uODItMi4xMi0yLjM2LTIuMjctNC4zNWExMCAxMCAwIDAgMSAuMzQtMy4zMyAxMyAxMyAwIDAgMSA0LjA1LTYuNDggMTAgMTAgMCAwIDEgMi44NC0xLjc3YzEuODUtLjczIDMuNi0uNjggNC45LjE0IDEuMzIuODIgMi4xMyAyLjM2IDIuMjggNC4zNGExMCAxMCAwIDAgMS0uMzMgMy4zNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuNyAyLjI5QzE4LjIuNzQgMTQuOTIgMS4xIDEyIDIuOTQgOS4wOCAxLjEgNS43OS43NCAzLjMgMi4zYy0zLjk0IDIuNDYtNC40MiA4LjgtMS4wNyAxNC4xN0M0LjcgMjAuNCA4LjU2IDIyLjczIDEyIDIyLjY4YzMuNDQuMDUgNy4zLTIuMjcgOS43Ny02LjIyIDMuMzUtNS4zNiAyLjg3LTExLjctMS4wNy0xNC4xN000LjA0IDE1LjMzYTEzIDEzIDAgMCAxLTEuNTQtMy41NCAxMCAxMCAwIDAgMS0uMzQtMy4zNGMuMTUtMS45OC45Ni0zLjUzIDIuMjctNC4zNXMzLjA1LS44NyA0LjktLjEzcS40Mi4xNy44My4zOEExNSAxNSAwIDAgMCA3LjUgNy41NGMtMi4wMyAzLjI2LTIuNjUgNi44OC0xLjk0IDkuNzdhMTMgMTMgMCAwIDEtMS41Mi0xLjk4bTE3LjQ3LTMuNTRhMTMgMTMgMCAwIDEtMS41NSAzLjU0IDEzIDEzIDAgMCAxLTEuNTEgMS45OGMuNjMtMi41OS4yLTUuNzYtMS4zNi04LjczYS40LjQgMCAwIDAtLjU2LS4xNmwtNC44NSAzLjA0YS40LjQgMCAwIDAtLjEzLjU0bC43MSAxLjE0YS40LjQgMCAwIDAgLjU1LjEzbDMuMTUtMS45N3EuMTUuNDQuMjguOTIuNDQgMS42My4zMyAzLjMzYy0uMTUgMS45OS0uOTUgMy41My0yLjI3IDQuMzVhNC40IDQuNCAwIDAgMS0yLjI1LjY1aC0uMWE0LjQgNC40IDAgMCAxLTIuMjUtLjY1Yy0xLjMxLS44Mi0yLjEyLTIuMzYtMi4yNy00LjM1YTEwIDEwIDAgMCAxIC4zNC0zLjMzIDEzIDEzIDAgMCAxIDQuMDUtNi40OCAxMCAxMCAwIDAgMSAyLjg0LTEuNzdjMS44NS0uNzMgMy42LS42OCA0LjkuMTQgMS4zMi44MiAyLjEzIDIuMzYgMi4yOCA0LjM0YTEwIDEwIDAgMCAxLS4zMyAzLjM0Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GodaddyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** GoDaddy, brand colour #1BDBDB. */
export function GodaddyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "GoDaddy", style, ...props }: GodaddyLogoProps) {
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

export default GodaddyLogo;
