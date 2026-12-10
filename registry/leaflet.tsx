// Leaflet logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxOTk5MDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE3LjY5IDBjLS4zNTUuNTc0LTguNDMyIDQuNzQtMTAuODU2IDguNjQ5LTIuNDI0IDMuOTEtMy4xMTYgNi45ODgtMi4yMzcgOS44ODJzMi41NTkgMi43NjMgMy41MTYgMy43MTdjLjk1OC45NTQgMi4yNTcgMi4xMTMgNC4zMzIgMS42NDUgMi43MTctLjYxMyA1LjMzNS0yLjQyNiA2LjYzOC03LjUwOHMuNDQ4LTkuNTMzLS4xMDMtMTEuOTlBMzUgMzUgMCAwIDAgMTcuNjkgMG0tLjEzOC44NTgtOS4yMiAyMS41ODUtLjU3NC0uNTc3WiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuNjkgMGMtLjM1NS41NzQtOC40MzIgNC43NC0xMC44NTYgOC42NDktMi40MjQgMy45MS0zLjExNiA2Ljk4OC0yLjIzNyA5Ljg4MnMyLjU1OSAyLjc2MyAzLjUxNiAzLjcxN2MuOTU4Ljk1NCAyLjI1NyAyLjExMyA0LjMzMiAxLjY0NSAyLjcxNy0uNjEzIDUuMzM1LTIuNDI2IDYuNjM4LTcuNTA4cy40NDgtOS41MzMtLjEwMy0xMS45OUEzNSAzNSAwIDAgMCAxNy42OSAwbS0uMTM4Ljg1OC05LjIyIDIxLjU4NS0uNTc0LS41NzdaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type LeafletLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Leaflet, brand colour #199900. */
export function LeafletLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Leaflet", style, ...props }: LeafletLogoProps) {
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

export default LeafletLogo;
