// Authentik logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZDRiMmQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjk2IDkuMDFoLS44NFY3LjQ5MmgtMS4yMzR2My42NjNINS43MjJjLjM0LjUxNy41MzguOTgyLjUzOCAxLjE1MiAwIC40Ni0xLjQ0NSAzLjA1OS0zLjE5NyAzLjA1OUMuOCAxNS40MjctLjc0NSAxMi44LjM3MiAxMC44NTVhMy4wNiAzLjA2IDAgMCAxIDIuNjkxLTEuNjA2YzEuMDQgMCAxLjk3MS45MTUgMi41NTcgMS43NTVWNi41NzdhMy43NzMgMy43NzMgMCAwIDEgMy43Ny0zLjc2OWgxMC44NEMyMi4zMSAyLjgwOCAyNCA0LjUgMjQgNi41Nzd2MTAuODQ1YTMuNzczIDMuNzczIDAgMCAxLTMuNzcgMy43NjloLTEuNlYxNy41aC03LjY0djMuNjkyaC0xLjZhMy43NzMgMy43NzMgMCAwIDEtMy43Ny0zLjc2OXYtMy40MWgxMi4xMTR2LTYuNTJoLTEuNTl2Ljg5M2gtLjg0di0uODkzSDEzLjk2em0tOS45NTYgMS44NDVjLS42NjItLjcwMy0xLjU3OC0uNTQ0LTIuMjA5IDAtMi4xMDUgMi4wNTQgMS4zMzggNS41NTMgMy4zMDIgMS40NDdhNS40IDUuNCAwIDAgMC0xLjA5My0xLjQ0NyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuOTYgOS4wMWgtLjg0VjcuNDkyaC0xLjIzNHYzLjY2M0g1LjcyMmMuMzQuNTE3LjUzOC45ODIuNTM4IDEuMTUyIDAgLjQ2LTEuNDQ1IDMuMDU5LTMuMTk3IDMuMDU5Qy44IDE1LjQyNy0uNzQ1IDEyLjguMzcyIDEwLjg1NWEzLjA2IDMuMDYgMCAwIDEgMi42OTEtMS42MDZjMS4wNCAwIDEuOTcxLjkxNSAyLjU1NyAxLjc1NVY2LjU3N2EzLjc3MyAzLjc3MyAwIDAgMSAzLjc3LTMuNzY5aDEwLjg0QzIyLjMxIDIuODA4IDI0IDQuNSAyNCA2LjU3N3YxMC44NDVhMy43NzMgMy43NzMgMCAwIDEtMy43NyAzLjc2OWgtMS42VjE3LjVoLTcuNjR2My42OTJoLTEuNmEzLjc3MyAzLjc3MyAwIDAgMS0zLjc3LTMuNzY5di0zLjQxaDEyLjExNHYtNi41MmgtMS41OXYuODkzaC0uODR2LS44OTNIMTMuOTZ6bS05Ljk1NiAxLjg0NWMtLjY2Mi0uNzAzLTEuNTc4LS41NDQtMi4yMDkgMC0yLjEwNSAyLjA1NCAxLjMzOCA1LjU1MyAzLjMwMiAxLjQ0N2E1LjQgNS40IDAgMCAwLTEuMDkzLTEuNDQ3Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
