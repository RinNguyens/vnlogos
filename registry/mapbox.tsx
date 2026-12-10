// Mapbox logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NCI+PHBhdGggZmlsbD0iIzQ4NTE2MCIgZD0iTTEyOCAwYzcwLjY5NSAwIDEyOCA1Ni42ODggMTI4IDEyNi42MjNzLTU3LjMwNSAxMjYuNjIzLTEyOCAxMjYuNjIzUzAgMTk2LjU1OCAwIDEyNi42MjMgNTcuMzA1IDAgMTI4IDBtNTguNzQ1IDY4LjUxYy0yNS40ODUtMjUuMDY4LTY1LjgtMjYuMDY1LTkwLjEzMy0xLjk5NC00My4wMzYgNDIuNTc0LTMwLjM0NiAxMTcuNTY3LTI5LjgyIDEyMC41NWwuMDE2LjA5MXM3OC4xODIgMTMuODE2IDEyMS45NTItMjkuNDg0YzI0LjMzMy0yNC4wNyAyMy40Ny02NC4wOTQtMi4wMTUtODkuMTYzbS00NC4wNTkgNS42OTggMTIuNTI3IDI1LjQ5NSAyNS43NzIgMTIuMzkyLTI1Ljc3MiAxMi4zOTItMTIuNTI3IDI1LjQ5NS0xMi41MjYtMjUuNDk1LTI1Ljc3My0xMi4zOTIgMjUuNzczLTEyLjM5MnoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NCI+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTEyOCAwYzcwLjY5NSAwIDEyOCA1Ni42ODggMTI4IDEyNi42MjNzLTU3LjMwNSAxMjYuNjIzLTEyOCAxMjYuNjIzUzAgMTk2LjU1OCAwIDEyNi42MjMgNTcuMzA1IDAgMTI4IDBtNTguNzQ1IDY4LjUxYy0yNS40ODUtMjUuMDY4LTY1LjgtMjYuMDY1LTkwLjEzMy0xLjk5NC00My4wMzYgNDIuNTc0LTMwLjM0NiAxMTcuNTY3LTI5LjgyIDEyMC41NWwuMDE2LjA5MXM3OC4xODIgMTMuODE2IDEyMS45NTItMjkuNDg0YzI0LjMzMy0yNC4wNyAyMy40Ny02NC4wOTQtMi4wMTUtODkuMTYzbS00NC4wNTkgNS42OTggMTIuNTI3IDI1LjQ5NSAyNS43NzIgMTIuMzkyLTI1Ljc3MiAxMi4zOTItMTIuNTI3IDI1LjQ5NS0xMi41MjYtMjUuNDk1LTI1Ljc3My0xMi4zOTIgMjUuNzczLTEyLjM5MnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjM3MiAwIDAgNS4zNzIgMCAxMnM1LjM3MiAxMiAxMiAxMiAxMi01LjM3MiAxMi0xMlMxOC42MjggMCAxMiAwbTUuNjk2IDE0Ljk0M2MtNC4xMDMgNC4xMDMtMTEuNDMzIDIuNzk0LTExLjQzMyAyLjc5NFM0Ljk0IDEwLjQyMSA5LjA1NyA2LjMwNGMyLjI4MS0yLjI4MSA2LjA2MS0yLjE4NyA4LjQ1LjE4OXMyLjQ3MSA2LjE2OC4xODkgOC40NW0tNC4zMTktNy45MS0xLjE3NCAyLjQxNi0yLjQxNiAxLjE3NCAyLjQxNiAxLjE3NCAxLjE3NCAyLjQxNiAxLjE3NC0yLjQxNiAyLjQxNi0xLjE3NC0yLjQxNi0xLjE3NHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type MapboxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mapbox, brand colour #000000. */
export function MapboxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mapbox", style, ...props }: MapboxLogoProps) {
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

export default MapboxLogo;
