// Decap CMS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZjAwODIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE4Ljk0NyAxMy4xNzdjMCAzLjI2My0yIDUuNjQ5LTQuNzM2IDUuNjQ5aC0yLjc3M3YtNS42NUg2LjI4MnYxMC4zODdoNy45M2M1LjQwMyAwIDkuNzg4LTQuNjY4IDkuNzg4LTEwLjM4NmgtNS4wNTJaTTcuODk0LjQ3NiAwIDEuMjEybC45NDggMTAuMzUyIDUuMTU3LS40NTYtLjUyNi01LjYxNSAyLjczNy0uMjQ1YzIuNzM3LS4yNDYgNC45MSAxLjkzIDUuMjI3IDUuMTkzbDUuMDUyLS40NThjLS40OS01Ljc1Mi01LjI5Ny05Ljk5OC0xMC43LTkuNTA3WiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguOTQ3IDEzLjE3N2MwIDMuMjYzLTIgNS42NDktNC43MzYgNS42NDloLTIuNzczdi01LjY1SDYuMjgydjEwLjM4N2g3LjkzYzUuNDAzIDAgOS43ODgtNC42NjggOS43ODgtMTAuMzg2aC01LjA1MlpNNy44OTQuNDc2IDAgMS4yMTJsLjk0OCAxMC4zNTIgNS4xNTctLjQ1Ni0uNTI2LTUuNjE1IDIuNzM3LS4yNDVjMi43MzctLjI0NiA0LjkxIDEuOTMgNS4yMjcgNS4xOTNsNS4wNTItLjQ1OGMtLjQ5LTUuNzUyLTUuMjk3LTkuOTk4LTEwLjctOS41MDdaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type DecapCmsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Decap CMS, brand colour #FF0082. */
export function DecapCmsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Decap CMS", style, ...props }: DecapCmsLogoProps) {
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

export default DecapCmsLogo;
