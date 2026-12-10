// Medusa logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NyI+PHRpdGxlPk1lZHVzYTwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJtZWR1c2EtYSIgeDE9Ii02Ni42OTclIiB4Mj0iMTA4LjYzJSIgeTE9IjgxLjg3JSIgeTI9IjM0LjQxOSUiPjxzdG9wIG9mZnNldD0iMjYuNTYzJSIgc3RvcC1jb2xvcj0iIzU5MmVlMSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2I4MzZkOSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjbWVkdXNhLWEpIiBkPSJNMjIzLjUxNyA0NC44MjMgMTYxLjE3NCA4Ljg1YTY1LjU3IDY1LjU3IDAgMCAwLTY1Ljc5MiAwbC02Mi42MyAzNS45NzNDMTIuNjQyIDU2LjYyMyAwIDc4LjQ5NSAwIDEwMS44MDZ2NzIuMjM1YzAgMjMuNiAxMi42NDEgNDUuMTgzIDMyLjc1MiA1Ni45ODJsNjIuMzQzIDM2LjI2M2E2NS41NyA2NS41NyAwIDAgMCA2NS43OTEgMGw2Mi4zNDMtMzYuMjYzYzIwLjM5OS0xMS43OTkgMzIuNzUyLTMzLjM4MyAzMi43NTItNTYuOTgydi03Mi4yMzVjLjU3NS0yMy4zMTEtMTIuMDY2LTQ1LjE4My0zMi40NjQtNTYuOTgzbS05NS4zODMgMTU3LjQyMmMtMzUuMzM3IDAtNjQuMDY3LTI4Ljc4LTY0LjA2Ny02NC4xNzcgMC0zNS4zOTkgMjguNzMtNjQuMTc4IDY0LjA2Ny02NC4xNzggMzUuMzM4IDAgNjQuMzU1IDI4Ljc3OSA2NC4zNTUgNjQuMTc4cy0yOC43MyA2NC4xNzctNjQuMzU1IDY0LjE3NyIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NyI+PHRpdGxlPk1lZHVzYTwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJtZWR1c2EtYSIgeDE9Ii02Ni42OTclIiB4Mj0iMTA4LjYzJSIgeTE9IjgxLjg3JSIgeTI9IjM0LjQxOSUiPjxzdG9wIG9mZnNldD0iMjYuNTYzJSIgc3RvcC1jb2xvcj0iIzY0M2JlMyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2I4MzZkOSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjbWVkdXNhLWEpIiBkPSJNMjIzLjUxNyA0NC44MjMgMTYxLjE3NCA4Ljg1YTY1LjU3IDY1LjU3IDAgMCAwLTY1Ljc5MiAwbC02Mi42MyAzNS45NzNDMTIuNjQyIDU2LjYyMyAwIDc4LjQ5NSAwIDEwMS44MDZ2NzIuMjM1YzAgMjMuNiAxMi42NDEgNDUuMTgzIDMyLjc1MiA1Ni45ODJsNjIuMzQzIDM2LjI2M2E2NS41NyA2NS41NyAwIDAgMCA2NS43OTEgMGw2Mi4zNDMtMzYuMjYzYzIwLjM5OS0xMS43OTkgMzIuNzUyLTMzLjM4MyAzMi43NTItNTYuOTgydi03Mi4yMzVjLjU3NS0yMy4zMTEtMTIuMDY2LTQ1LjE4My0zMi40NjQtNTYuOTgzbS05NS4zODMgMTU3LjQyMmMtMzUuMzM3IDAtNjQuMDY3LTI4Ljc4LTY0LjA2Ny02NC4xNzcgMC0zNS4zOTkgMjguNzMtNjQuMTc4IDY0LjA2Ny02NC4xNzggMzUuMzM4IDAgNjQuMzU1IDI4Ljc3OSA2NC4zNTUgNjQuMTc4cy0yOC43MyA2NC4xNzctNjQuMzU1IDY0LjE3NyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuMzI1IDMuODk2IDE0Ljg5MS43NjlhNS43MyA1LjczIDAgMCAwLTUuNzM0IDBMMy42OTggMy44OTZBNS43OCA1Ljc4IDAgMCAwIC44NDQgOC44NDh2Ni4yNzlhNS43NSA1Ljc1IDAgMCAwIDIuODU0IDQuOTUybDUuNDM0IDMuMTUyYTUuNzMgNS43MyAwIDAgMCA1LjczNCAwbDUuNDM0LTMuMTUyYTUuNjkgNS42OSAwIDAgMCAyLjg1NS00Ljk1MlY4Ljg0OGMuMDUtMi4wMjYtMS4wNTItMy45MjctMi44My00Ljk1Mm0tOC4zMTMgMTMuNjgyQTUuNTg2IDUuNTg2IDAgMCAxIDYuNDI4IDEyYTUuNTg2IDUuNTg2IDAgMCAxIDUuNTg0LTUuNTc4YzMuMDggMCA1LjYwOSAyLjUwMSA1LjYwOSA1LjU3OHMtMi41MDQgNS41NzgtNS42MSA1LjU3OCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MedusaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Medusa, brand colour #000000. */
export function MedusaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Medusa", style, ...props }: MedusaLogoProps) {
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

export default MedusaLogo;
