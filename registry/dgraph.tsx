// Dgraph logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwNSI+PHRpdGxlPkRncmFwaDwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJkZ3JhcGgtYSIgeDE9IjAlIiB4Mj0iMTAwJSIgeTE9IjUwJSIgeTI9IjUwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmMTgwMCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZmMDA5YiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjZGdyYXBoLWEpIiBkPSJNMjA2LjcyIDU0LjgxYTM3IDM3IDAgMCAwIDQuNTUtMTcuNzZBMzcuMSAzNy4xIDAgMCAwIDE3NC4yMiAwYTM3LjEgMzcuMSAwIDAgMC0zNS45NyAyOC4xNWwtMTAuMjQtLjRDNTcuMyAyNy43NiAwIDg1LjA1IDAgMTU1Ljc1YTEyNy42IDEyNy42IDAgMCAwIDM2LjM5IDg5LjM3IDM2LjggMzYuOCAwIDAgMC03LjQ2IDIyLjI1IDM3LjEgMzcuMSAwIDAgMCAzNy4wNSAzNy4wNSAzNy4xNSAzNy4xNSAwIDAgMCAzNC41NC0yMy42NyAxMjkgMTI5IDAgMCAwIDI3LjQ4IDIuOThjNzAuNjktLjAxIDEyNy45OS01Ny4zMiAxMjgtMTI4YTEyNy42IDEyNy42IDAgMCAwLTQ5LjI4LTEwMC45em0tMzIuNTEgNC45OXEtMi45MiAwLTUuNzUtLjczbC0xNS4zNyA0NC42IDIyLjQ1LTMuNjctMzEuNjIgNTEuNTQgMjYuMzItNi40TDgxLjYyIDI1MC44YTIyLjc1IDIyLjc1IDAgMCAxLTI3Ljg0IDM1LjcgMjIuNzUgMjIuNzUgMCAwIDEgMjAuNC00MC40Mkw5OS4zIDE5MS4zbC0yNC41IDYuNjMgMzkuODQtNTcuMDMtMjQuNSA1LjkyIDY5LjQ1LTkyLjQ2YTIyLjc1IDIyLjc1IDAgMCAxIDE0LjYtNDAuMTYgMjIuNzUgMjIuNzUgMCAwIDEgLjAxIDQ1LjV6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguMjIgNC4zMnEuMzUtLjY0LjM1LTEuNEEyLjkgMi45IDAgMCAwIDE1LjY1IDBhMi45IDIuOSAwIDAgMC0yLjgzIDIuMjJxLS40Mi0uMDQtLjgyLS4wNGExMC4xIDEwLjEgMCAwIDAtNy4yMyAxNy4xNSAzIDMgMCAwIDAtLjU5IDEuNzVBMi45IDIuOSAwIDAgMCA3LjEgMjRjMS4yNCAwIDIuMy0uNzggMi43My0xLjg3YTEwLjEgMTAuMSAwIDAgMCAxMi4yNy05Ljg2IDEwIDEwIDAgMCAwLTMuODgtNy45NW0tMi41NS4zOHEtLjI0IDAtLjQ1LS4wNmwtMS4yMSAzLjUyIDEuNzctLjI4LTIuNDkgNC4wNiAyLjA4LS41LTcgOC4zM2MuMzUuMzIuNTUuNzguNTUgMS4zYTEuOCAxLjggMCAwIDEtMS43OCAxLjhjLTEgMC0xLjc5LS44LTEuNzktMS44cy44LTEuNzggMS43OS0xLjc4cS4zNCAwIC42NS4xM2wxLjk4LTQuMzItMS45My41MiAzLjE0LTQuNS0xLjkzLjQ3IDUuNDctNy4yOWExLjc4IDEuNzggMCAwIDEgMS4xNS0zLjE2IDEuNzggMS43OCAwIDEgMSAwIDMuNTYiLz48L3N2Zz4K\") center / contain no-repeat";

export type DgraphLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Dgraph, brand colour #E50695. */
export function DgraphLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Dgraph", style, ...props }: DgraphLogoProps) {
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

export default DgraphLogo;
