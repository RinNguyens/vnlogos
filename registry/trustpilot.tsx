// Trustpilot logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMGI2N2EiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTE3LjIyNyAxNi42NyAyLjE5IDYuNzQyLTcuNDEzLTUuMzg4ek0yNCA5LjMxaC05LjE2NUwxMi4wMDUuNTg5bC0yLjg0IDguNzIzTDAgOS4zbDcuNDIyIDUuMzk3LTIuODQgOC43MTQgNy40MjItNS4zODggNC41ODMtMy4zMjZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTcuMjI3IDE2LjY3IDIuMTkgNi43NDItNy40MTMtNS4zODh6TTI0IDkuMzFoLTkuMTY1TDEyLjAwNS41ODlsLTIuODQgOC43MjNMMCA5LjNsNy40MjIgNS4zOTctMi44NCA4LjcxNCA3LjQyMi01LjM4OCA0LjU4My0zLjMyNnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type TrustpilotLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Trustpilot, brand colour #00B67A. */
export function TrustpilotLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Trustpilot", style, ...props }: TrustpilotLogoProps) {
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

export default TrustpilotLogo;
