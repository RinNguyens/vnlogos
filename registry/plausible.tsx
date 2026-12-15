// Plausible Analytics logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM1ODUwZWMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjE4NC4wMDJjLS42MzgtLjAxLTEuMjg5LjAyMi0xLjcyNS4xLTEuODU4LjMyMi0zLjQyNCAxLjExLTQuNzIgMi4zNzZDNC40MDUgMy43ODEgMy41ODEgNS4zIDMuMTgxIDcuMTkzbC0uMTM5LjY0NEwzLjAwOCAyNGMuMjkxLjAwOC41OTEtLjA0Ljg0Mi0uMDYgMi4zNDgtLjI4NyA0LjM0NC0xLjcwOSA1LjQzMS0zLjg2Ni4yNzUtLjU1LjQ3Mi0xLjE4Mi42MS0xLjk3LjExMy0uNjcuMTItLjg5Mi4xMDEtNC4zODFsLS4wMTctMy42NzQuMTQyLS4zNTdjLjE5Ny0uNDkuNzQzLTEuMDM1IDEuMjMyLTEuMjMzbC4zNTgtLjE0MiAzLjM0Ni0uMDA2YzEuODQgMCAzLjQ1NC0uMDI1IDMuNTgtLjA0OS41ODUtLjExMyAxLjIxMS0uNjAzIDEuNDYyLTEuMTQ2LjA3Mi0uMTUuMTY4LS40NDIuMjEtLjYzOS4wNjUtLjMyOS4wNi0uNDE5LS4wMzYtLjc4OS0uMjk4LTEuMS0xLjM1LTIuNjIzLTIuNDI1LTMuNTE0QzE2LjYyNCAxLjE2MyAxNS4yOC40OSAxMy44MjguMTQ4Yy0uMzgyLS4wODYtMS4wMDctLjEzNy0xLjY0NC0uMTQ2bTguNTM2IDYuOGMtLjA1LjE4LS4wOTguMzY3LS4xNzIuNTIyYTIuNTkgMi41OSAwIDAgMS0xLjgyMiAxLjQzYy0zLjY3My4wNTYtMi41MzkuMDU1LTMuNjczLjA1NmwtMy4yNDguMDA2LS4yNy4xMDdjLS4zMTMuMTI2LS44MjcuNjQtLjk1My45NTNsLS4xMDcuMjY4LjAxNyAzLjU3NmMuMDE1IDIuODg5LjAwNyAzLjU4Mi0uMDYgNC4xMjVhOSA5IDAgMCAwIDEuNTY4LjEzOSA4Ljk5IDguOTkgMCAwIDAgOC45OTItOC45OTIgOSA5IDAgMCAwLS4yNzItMi4xOSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMTggMGE4LjcgOC43IDAgMCAwLTYuNDQgMi40OCA5IDkgMCAwIDAtMi41NiA0LjcxbC0uMTQuNjVMMy4wMSAyNHEuNDUtLjAyLjg0LS4wNmE3IDcgMCAwIDAgNi4wNC01Ljg0Yy4xMS0uNjcuMTItLjg5LjEtNC4zOGwtLjAxLTMuNjcuMTQtLjM2Yy4yLS40OS43NC0xLjAzIDEuMjMtMS4yM2wuMzYtLjE0aDMuMzRjMS44NCAwIDMuNDYtLjAzIDMuNTgtLjA2YTIuMiAyLjIgMCAwIDAgMS42OC0xLjc4Yy4wNi0uMzMuMDYtLjQyLS4wNC0uOGE4IDggMCAwIDAtMi40My0zLjVBMTAgMTAgMCAwIDAgMTMuODMuMTRjLS4zOC0uMDktMS0uMTQtMS42NS0uMTVtOC41NCA2LjhxLS4wNy4yOC0uMTcuNTJhMi42IDIuNiAwIDAgMS0xLjgyIDEuNDNjLTMuNjguMDYtMi41NC4wNi0zLjY4LjA2SDExLjhsLS4yNy4xMWMtLjMuMTMtLjgyLjY0LS45NS45NmwtLjEuMjYuMDEgMy41OGMuMDIgMi44OSAwIDMuNTgtLjA2IDQuMTJhOSA5IDAgMCAwIDEuNTcuMTRBOSA5IDAgMCAwIDIxIDlhOSA5IDAgMCAwLS4yOC0yLjE5Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
