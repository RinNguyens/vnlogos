// Plausible Analytics logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM1ODUwZWMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjE4NC4wMDJjLS42MzgtLjAxLTEuMjg5LjAyMi0xLjcyNS4xLTEuODU4LjMyMi0zLjQyNCAxLjExLTQuNzIgMi4zNzZDNC40MDUgMy43ODEgMy41ODEgNS4zIDMuMTgxIDcuMTkzbC0uMTM5LjY0NEwzLjAwOCAyNGMuMjkxLjAwOC41OTEtLjA0Ljg0Mi0uMDYgMi4zNDgtLjI4NyA0LjM0NC0xLjcwOSA1LjQzMS0zLjg2Ni4yNzUtLjU1LjQ3Mi0xLjE4Mi42MS0xLjk3LjExMy0uNjcuMTItLjg5Mi4xMDEtNC4zODFsLS4wMTctMy42NzQuMTQyLS4zNTdjLjE5Ny0uNDkuNzQzLTEuMDM1IDEuMjMyLTEuMjMzbC4zNTgtLjE0MiAzLjM0Ni0uMDA2YzEuODQgMCAzLjQ1NC0uMDI1IDMuNTgtLjA0OS41ODUtLjExMyAxLjIxMS0uNjAzIDEuNDYyLTEuMTQ2LjA3Mi0uMTUuMTY4LS40NDIuMjEtLjYzOS4wNjUtLjMyOS4wNi0uNDE5LS4wMzYtLjc4OS0uMjk4LTEuMS0xLjM1LTIuNjIzLTIuNDI1LTMuNTE0QzE2LjYyNCAxLjE2MyAxNS4yOC40OSAxMy44MjguMTQ4Yy0uMzgyLS4wODYtMS4wMDctLjEzNy0xLjY0NC0uMTQ2bTguNTM2IDYuOGMtLjA1LjE4LS4wOTguMzY3LS4xNzIuNTIyYTIuNTkgMi41OSAwIDAgMS0xLjgyMiAxLjQzYy0zLjY3My4wNTYtMi41MzkuMDU1LTMuNjczLjA1NmwtMy4yNDguMDA2LS4yNy4xMDdjLS4zMTMuMTI2LS44MjcuNjQtLjk1My45NTNsLS4xMDcuMjY4LjAxNyAzLjU3NmMuMDE1IDIuODg5LjAwNyAzLjU4Mi0uMDYgNC4xMjVhOSA5IDAgMCAwIDEuNTY4LjEzOSA4Ljk5IDguOTkgMCAwIDAgOC45OTItOC45OTIgOSA5IDAgMCAwLS4yNzItMi4xOSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMTg0LjAwMmMtLjYzOC0uMDEtMS4yODkuMDIyLTEuNzI1LjEtMS44NTguMzIyLTMuNDI0IDEuMTEtNC43MiAyLjM3NkM0LjQwNSAzLjc4MSAzLjU4MSA1LjMgMy4xODEgNy4xOTNsLS4xMzkuNjQ0TDMuMDA4IDI0Yy4yOTEuMDA4LjU5MS0uMDQuODQyLS4wNiAyLjM0OC0uMjg3IDQuMzQ0LTEuNzA5IDUuNDMxLTMuODY2LjI3NS0uNTUuNDcyLTEuMTgyLjYxLTEuOTcuMTEzLS42Ny4xMi0uODkyLjEwMS00LjM4MWwtLjAxNy0zLjY3NC4xNDItLjM1N2MuMTk3LS40OS43NDMtMS4wMzUgMS4yMzItMS4yMzNsLjM1OC0uMTQyIDMuMzQ2LS4wMDZjMS44NCAwIDMuNDU0LS4wMjUgMy41OC0uMDQ5LjU4NS0uMTEzIDEuMjExLS42MDMgMS40NjItMS4xNDYuMDcyLS4xNS4xNjgtLjQ0Mi4yMS0uNjM5LjA2NS0uMzI5LjA2LS40MTktLjAzNi0uNzg5LS4yOTgtMS4xLTEuMzUtMi42MjMtMi40MjUtMy41MTRDMTYuNjI0IDEuMTYzIDE1LjI4LjQ5IDEzLjgyOC4xNDhjLS4zODItLjA4Ni0xLjAwNy0uMTM3LTEuNjQ0LS4xNDZtOC41MzYgNi44Yy0uMDUuMTgtLjA5OC4zNjctLjE3Mi41MjJhMi41OSAyLjU5IDAgMCAxLTEuODIyIDEuNDNjLTMuNjczLjA1Ni0yLjUzOS4wNTUtMy42NzMuMDU2bC0zLjI0OC4wMDYtLjI3LjEwN2MtLjMxMy4xMjYtLjgyNy42NC0uOTUzLjk1M2wtLjEwNy4yNjguMDE3IDMuNTc2Yy4wMTUgMi44ODkuMDA3IDMuNTgyLS4wNiA0LjEyNWE5IDkgMCAwIDAgMS41NjguMTM5IDguOTkgOC45OSAwIDAgMCA4Ljk5Mi04Ljk5MiA5IDkgMCAwIDAtLjI3Mi0yLjE5Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type PlausibleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Plausible Analytics, brand colour #5850EC. */
export function PlausibleLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Plausible Analytics", style, ...props }: PlausibleLogoProps) {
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

export default PlausibleLogo;
