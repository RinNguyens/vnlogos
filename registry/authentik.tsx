// Authentik logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZDRiMmQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjk2IDkuMDFoLS44NFY3LjQ5MmgtMS4yMzR2My42NjNINS43MjJjLjM0LjUxNy41MzguOTgyLjUzOCAxLjE1MiAwIC40Ni0xLjQ0NSAzLjA1OS0zLjE5NyAzLjA1OUMuOCAxNS40MjctLjc0NSAxMi44LjM3MiAxMC44NTVhMy4wNiAzLjA2IDAgMCAxIDIuNjkxLTEuNjA2YzEuMDQgMCAxLjk3MS45MTUgMi41NTcgMS43NTVWNi41NzdhMy43NzMgMy43NzMgMCAwIDEgMy43Ny0zLjc2OWgxMC44NEMyMi4zMSAyLjgwOCAyNCA0LjUgMjQgNi41Nzd2MTAuODQ1YTMuNzczIDMuNzczIDAgMCAxLTMuNzcgMy43NjloLTEuNlYxNy41aC03LjY0djMuNjkyaC0xLjZhMy43NzMgMy43NzMgMCAwIDEtMy43Ny0zLjc2OXYtMy40MWgxMi4xMTR2LTYuNTJoLTEuNTl2Ljg5M2gtLjg0di0uODkzSDEzLjk2em0tOS45NTYgMS44NDVjLS42NjItLjcwMy0xLjU3OC0uNTQ0LTIuMjA5IDAtMi4xMDUgMi4wNTQgMS4zMzggNS41NTMgMy4zMDIgMS40NDdhNS40IDUuNCAwIDAgMC0xLjA5My0xLjQ0NyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuOTYgOS4wMWgtLjg0VjcuNDloLTEuMjN2My42Nkg1LjcyYy4zNC41Mi41NC45OS41NCAxLjE2IDAgLjQ2LTEuNDQgMy4wNi0zLjIgMy4wNi0yLjI2LjA2LTMuOC0yLjU3LTIuNjktNC41MWEzLjEgMy4xIDAgMCAxIDIuNy0xLjYxYzEuMDMgMCAxLjk2LjkxIDIuNTUgMS43NVY2LjU4QTMuNzcgMy43NyAwIDAgMSA5LjM5IDIuOGgxMC44NEMyMi4zMSAyLjggMjQgNC41IDI0IDYuNTh2MTAuODRhMy43NyAzLjc3IDAgMCAxLTMuNzcgMy43N2gtMS42VjE3LjVoLTcuNjR2My43aC0xLjZhMy43NyAzLjc3IDAgMCAxLTMuNzctMy43OHYtMy40aDEyLjExVjcuNDhoLTEuNTl2LjloLS44NHYtLjloLTEuMzR6TTQgMTAuODZjLS42Ni0uNy0xLjU3LS41NS0yLjIgMC0yLjExIDIuMDUgMS4zMyA1LjU1IDMuMyAxLjQ0QTUgNSAwIDAgMCA0IDEwLjg1Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AuthentikLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Authentik, brand colour #FD4B2D. */
export function AuthentikLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Authentik", style, ...props }: AuthentikLogoProps) {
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

export default AuthentikLogo;
