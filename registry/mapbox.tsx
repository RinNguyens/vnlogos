// Mapbox logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NCI+PHBhdGggZmlsbD0iIzQ4NTE2MCIgZD0iTTEyOCAwYzcwLjcgMCAxMjggNTYuNyAxMjggMTI2LjZzLTU3LjMgMTI2LjYtMTI4IDEyNi42UzAgMTk2LjYgMCAxMjYuNiA1Ny4zIDAgMTI4IDBtNTguNyA2OC41Yy0yNS40LTI1LTY1LjgtMjYtOTAtMi00My4xIDQyLjYtMzAuNCAxMTcuNi0zMCAxMjAuNmguMXM3OC4yIDEzLjkgMTIyLTI5LjRhNjIuNyA2Mi43IDAgMCAwLTItODkuMm0tNDQuMSA1LjcgMTIuNSAyNS41IDI1LjggMTIuNC0yNS44IDEyLjQtMTIuNSAyNS41LTEyLjUtMjUuNS0yNS44LTEyLjQgMjUuOC0xMi40eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyOCAwYzcwLjcgMCAxMjggNTYuNyAxMjggMTI2LjZzLTU3LjMgMTI2LjYtMTI4IDEyNi42UzAgMTk2LjYgMCAxMjYuNiA1Ny4zIDAgMTI4IDBtNTguNyA2OC41Yy0yNS40LTI1LTY1LjgtMjYtOTAtMi00My4xIDQyLjYtMzAuNCAxMTcuNi0zMCAxMjAuNmguMXM3OC4yIDEzLjkgMTIyLTI5LjRhNjIuNyA2Mi43IDAgMCAwLTItODkuMm0tNDQuMSA1LjcgMTIuNSAyNS41IDI1LjggMTIuNC0yNS44IDEyLjQtMTIuNSAyNS41LTEyLjUtMjUuNS0yNS44LTEyLjQgMjUuOC0xMi40eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDEgMCAwIDI0IDEyIDEyIDAgMCAwIDAtMjRtNS43IDE0Ljk0Yy00LjEgNC4xLTExLjQ0IDIuOC0xMS40NCAyLjhTNC45NCAxMC40MiA5LjA2IDYuM2MyLjI4LTIuMjggNi4wNi0yLjE4IDguNDUuMnMyLjQ3IDYuMTYuMTkgOC40NG0tNC4zMi03LjktMS4xOCAyLjQtMi40MSAxLjE4IDIuNDEgMS4xOCAxLjE4IDIuNDEgMS4xNy0yLjQxIDIuNDItMS4xOC0yLjQyLTEuMTd6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
