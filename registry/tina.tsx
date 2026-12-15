// Tina logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNlYzQ4MTUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE0LjQ2IDEwLjY2YzEuMTctLjk2IDEuNjgtNi42NiAyLjE5LTguNzEuNS0yLjA1IDIuNi0xLjk1IDIuNi0xLjk1cy0uNTUuOTUtLjMzIDEuNjUgMS43NCAxLjMzIDEuNzQgMS4zM2wtLjMzLjg2cy0uNjgtLjA4LTEuMDkuNzMuMjYgOC44NS4yNiA4Ljg1LTIuNDQgNC44MS0yLjQ0IDYuODUuOTYgMy43My45NiAzLjczaC0xLjM1cy0xLjk4LTIuMzYtMi4zOC0zLjUzLS4yNS0yLjM2LS4yNS0yLjM2LTIuMTUtLjEyLTQuMDYgMC0zLjE4IDEuNzYtMy40IDIuNjhjLS4yNC45Mi0uMzMgMy4yMS0uMzMgMy4yMUg1LjE4Yy0uNjUtMi0xLjE2LTIuNzItLjg4LTMuNzMuNzctMi44LjYyLTQuNC40NC01LjEtLjE4LS43MS0xLjQtMS4zMy0xLjQtMS4zMy42LTEuMjIgMS4yLTEuOCAzLjgyLTEuODZzNi4xMy0uMzUgNy4zLTEuMzJtLTUuMTggOC4yMXMuMTMgMy43IDEuMzkgNS4xM0g5LjRjLTEuNDYtMS4zLTEuNzQtMy44NS0xLjc0LTMuODUuMDgtLjMzLjk3LTEuMDcgMS42LTEuMjgiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTQuNDYgMTAuNjZjMS4xNy0uOTYgMS42OC02LjY2IDIuMTktOC43MS41LTIuMDUgMi42LTEuOTUgMi42LTEuOTVzLS41NS45NS0uMzMgMS42NSAxLjc0IDEuMzMgMS43NCAxLjMzbC0uMzMuODZzLS42OC0uMDgtMS4wOS43My4yNiA4Ljg1LjI2IDguODUtMi40NCA0LjgxLTIuNDQgNi44NS45NiAzLjczLjk2IDMuNzNoLTEuMzVzLTEuOTgtMi4zNi0yLjM4LTMuNTMtLjI1LTIuMzYtLjI1LTIuMzYtMi4xNS0uMTItNC4wNiAwLTMuMTggMS43Ni0zLjQgMi42OGMtLjI0LjkyLS4zMyAzLjIxLS4zMyAzLjIxSDUuMThjLS42NS0yLTEuMTYtMi43Mi0uODgtMy43My43Ny0yLjguNjItNC40LjQ0LTUuMS0uMTgtLjcxLTEuNC0xLjMzLTEuNC0xLjMzLjYtMS4yMiAxLjItMS44IDMuODItMS44NnM2LjEzLS4zNSA3LjMtMS4zMm0tNS4xOCA4LjIxcy4xMyAzLjcgMS4zOSA1LjEzSDkuNGMtMS40Ni0xLjMtMS43NC0zLjg1LTEuNzQtMy44NS4wOC0uMzMuOTctMS4wNyAxLjYtMS4yOCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type TinaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Tina, brand colour #EC4815. */
export function TinaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Tina", style, ...props }: TinaLogoProps) {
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

export default TinaLogo;
