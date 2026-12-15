// Windsurf logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwYjEwMGYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIzLjU1IDUuMDdhMi4yIDIuMiAwIDAgMC0yLjE4IDIuMTd2NC44N2ExLjc3IDEuNzcgMCAwIDEtMS43NiAxLjc2IDEuOCAxLjggMCAwIDEtMS40Ny0uNzZMMTMuMTcgNmEyLjIgMi4yIDAgMCAwLTEuODEtLjk1QTIuMiAyLjIgMCAwIDAgOS4yIDcuMjF2NC45YTEuNzcgMS43NyAwIDAgMS0zLjIzLjk5TC40MSA1LjE2YS4yMi4yMiAwIDAgMC0uNDEuMTN2NC4yNHEwIC4zNC4xOS42bDUuNDcgNy44MmMuMzMuNDYuOC44IDEuMzUuOTNhMi4xNiAyLjE2IDAgMCAwIDIuNjUtMi4xVjExLjljMC0uOTcuNzktMS43NiAxLjc2LTEuNzZhMS44IDEuOCAwIDAgMSAxLjQ3Ljc3bDQuOTcgNy4xYTIuMTcgMi4xNyAwIDAgMCAzLjk2LTEuMjJ2LTQuOWExLjc2IDEuNzYgMCAwIDEgMS43Ni0xLjc1aC4yQS4yLjIgMCAwIDAgMjQgOS45VjUuMjlhLjIuMiAwIDAgMC0uMjItLjIyWiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIzLjU1IDUuMDdhMi4yIDIuMiAwIDAgMC0yLjE4IDIuMTd2NC44N2ExLjc3IDEuNzcgMCAwIDEtMS43NiAxLjc2IDEuOCAxLjggMCAwIDEtMS40Ny0uNzZMMTMuMTcgNmEyLjIgMi4yIDAgMCAwLTEuODEtLjk1QTIuMiAyLjIgMCAwIDAgOS4yIDcuMjF2NC45YTEuNzcgMS43NyAwIDAgMS0zLjIzLjk5TC40MSA1LjE2YS4yMi4yMiAwIDAgMC0uNDEuMTN2NC4yNHEwIC4zNC4xOS42bDUuNDcgNy44MmMuMzMuNDYuOC44IDEuMzUuOTNhMi4xNiAyLjE2IDAgMCAwIDIuNjUtMi4xVjExLjljMC0uOTcuNzktMS43NiAxLjc2LTEuNzZhMS44IDEuOCAwIDAgMSAxLjQ3Ljc3bDQuOTcgNy4xYTIuMTcgMi4xNyAwIDAgMCAzLjk2LTEuMjJ2LTQuOWExLjc2IDEuNzYgMCAwIDEgMS43Ni0xLjc1aC4yQS4yLjIgMCAwIDAgMjQgOS45VjUuMjlhLjIuMiAwIDAgMC0uMjItLjIyWiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuNTUgNS4wN2EyLjIgMi4yIDAgMCAwLTIuMTggMi4xN3Y0Ljg3YTEuNzcgMS43NyAwIDAgMS0xLjc2IDEuNzYgMS44IDEuOCAwIDAgMS0xLjQ3LS43NkwxMy4xNyA2YTIuMiAyLjIgMCAwIDAtMS44MS0uOTVBMi4yIDIuMiAwIDAgMCA5LjIgNy4yMXY0LjlhMS43NyAxLjc3IDAgMCAxLTMuMjMuOTlMLjQxIDUuMTZhLjIyLjIyIDAgMCAwLS40MS4xM3Y0LjI0cTAgLjM0LjE5LjZsNS40NyA3LjgyYy4zMy40Ni44LjggMS4zNS45M2EyLjE2IDIuMTYgMCAwIDAgMi42NS0yLjFWMTEuOWMwLS45Ny43OS0xLjc2IDEuNzYtMS43NmExLjggMS44IDAgMCAxIDEuNDcuNzdsNC45NyA3LjFhMi4xNyAyLjE3IDAgMCAwIDMuOTYtMS4yMnYtNC45YTEuNzYgMS43NiAwIDAgMSAxLjc2LTEuNzVoLjJBLjIuMiAwIDAgMCAyNCA5LjlWNS4yOWEuMi4yIDAgMCAwLS4yMi0uMjJaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type WindsurfLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Windsurf, brand colour #0B100F. */
export function WindsurfLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Windsurf", style, ...props }: WindsurfLogoProps) {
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

export default WindsurfLogo;
