// Flutter logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NCI+PHRpdGxlPkZsdXR0ZXI8L3RpdGxlPjxkZWZzPjxyYWRpYWxHcmFkaWVudCBpZD0iZmx1dHRlci1iIiBjeD0iMi44JSIgY3k9IjYuOCUiIHI9IjE1MS41JSIgZng9IjIuOCUiIGZ5PSI2LjglIiBncmFkaWVudFRyYW5zZm9ybT0ic2NhbGUoMSAuODA3NykiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmZmYiIHN0b3Atb3BhY2l0eT0iLjEiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmZmYiIHN0b3Atb3BhY2l0eT0iMCIvPjwvcmFkaWFsR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJmbHV0dGVyLWEiIHgxPSIxOS43JSIgeDI9IjY5LjklIiB5MT0iODEuNSUiIHkyPSI0Ny42JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzFhMjM3ZSIgc3RvcC1vcGFjaXR5PSIuNCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzFhMjM3ZSIgc3RvcC1vcGFjaXR5PSIwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0iIzU0YzVmOCIgZD0iTTIyOC45IDEzMC44aC04Ny4yTDY1LjQgMjA3bDQzLjYgNDMuNnpNNDMuNiAxODUuMyAwIDE0MS43IDE0MS43IDBoODcuMnoiLz48cGF0aCBmaWxsPSIjMDE1NzliIiBkPSJtMTA5IDI1MC43IDMyLjcgMzIuN2g4Ny4yTDE1Mi42IDIwN3oiLz48cGF0aCBmaWxsPSJ1cmwoI2ZsdXR0ZXItYSkiIGQ9Im0xMDkgMjUwLjcgNjQuNi0yMi40LTIxLTIxLjJ6Ii8+PHBhdGggZmlsbD0iIzI5YjZmNiIgZD0iTTEwOSAxNjMuNSA2NS40IDIwN2w0My42IDQzLjUgNDMuNi00My41eiIvPjxwYXRoIGZpbGw9InVybCgjZmx1dHRlci1iKSIgZD0iTTIyOC45IDEzMC44IDE1Mi42IDIwN2w3Ni4zIDc2LjNoLTg3LjJMMTA5IDI1MC43IDY1LjQgMjA3bDc2LjMtNzYuM3pNMTQxLjcgMCAwIDE0MS43bDQzLjYgNDMuNkwyMjguOSAweiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NCI+PHRpdGxlPkZsdXR0ZXI8L3RpdGxlPjxkZWZzPjxyYWRpYWxHcmFkaWVudCBpZD0iZmx1dHRlci1iIiBjeD0iMi44JSIgY3k9IjYuOCUiIHI9IjE1MS41JSIgZng9IjIuOCUiIGZ5PSI2LjglIiBncmFkaWVudFRyYW5zZm9ybT0ic2NhbGUoMSAuODA3NykiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmZmYiIHN0b3Atb3BhY2l0eT0iLjEiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmZmYiIHN0b3Atb3BhY2l0eT0iMCIvPjwvcmFkaWFsR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJmbHV0dGVyLWEiIHgxPSIxOS43JSIgeDI9IjY5LjklIiB5MT0iODEuNSUiIHkyPSI0Ny42JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzQ4NTVkOSIgc3RvcC1vcGFjaXR5PSIuNCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzQ4NTVkOSIgc3RvcC1vcGFjaXR5PSIwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0iIzU0YzVmOCIgZD0iTTIyOC45IDEzMC44aC04Ny4yTDY1LjQgMjA3bDQzLjYgNDMuNnpNNDMuNiAxODUuMyAwIDE0MS43IDE0MS43IDBoODcuMnoiLz48cGF0aCBmaWxsPSIjMDE2MGFhIiBkPSJtMTA5IDI1MC43IDMyLjcgMzIuN2g4Ny4yTDE1Mi42IDIwN3oiLz48cGF0aCBmaWxsPSJ1cmwoI2ZsdXR0ZXItYSkiIGQ9Im0xMDkgMjUwLjcgNjQuNi0yMi40LTIxLTIxLjJ6Ii8+PHBhdGggZmlsbD0iIzI5YjZmNiIgZD0iTTEwOSAxNjMuNSA2NS40IDIwN2w0My42IDQzLjUgNDMuNi00My41eiIvPjxwYXRoIGZpbGw9InVybCgjZmx1dHRlci1iKSIgZD0iTTIyOC45IDEzMC44IDE1Mi42IDIwN2w3Ni4zIDc2LjNoLTg3LjJMMTA5IDI1MC43IDY1LjQgMjA3bDc2LjMtNzYuM3pNMTQxLjcgMCAwIDE0MS43bDQzLjYgNDMuNkwyMjguOSAweiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTQuMzE0IDAgMi4zIDEyIDYgMTUuNyAyMS42ODQuMDEzaC03LjM1N3ptLjAxNCAxMS4wNzJMNy44NTcgMTcuNTNsNi40NyA2LjQ3SDIxLjdsLTYuNDYtNi40NjggNi40Ni02LjQ2aC03LjM3eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type FlutterLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Flutter, brand colour #02569B. */
export function FlutterLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Flutter", style, ...props }: FlutterLogoProps) {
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

export default FlutterLogo;
