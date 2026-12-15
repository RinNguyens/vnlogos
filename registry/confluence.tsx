// Confluence logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJjb25mbHVlbmNlLWEiIHgxPSI5OS4xNCUiIHgyPSIzMy44NiUiIHkxPSIxMTIuNzElIiB5Mj0iMzcuNzYlIj48c3RvcCBvZmZzZXQ9IjE4JSIgc3RvcC1jb2xvcj0iIzAwNTJjYyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzI2ODRmZiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJjb25mbHVlbmNlLWIiIHgxPSIuOTMlIiB4Mj0iNjYuMTglIiB5MT0iLTEyLjU4JSIgeTI9IjYyLjMxJSI+PHN0b3Agb2Zmc2V0PSIxOCUiIHN0b3AtY29sb3I9IiMwMDUyY2MiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMyNjg0ZmYiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI2NvbmZsdWVuY2UtYSkiIGQ9Ik05LjI2IDE4Ny4zM2MtMi42NCA0LjMtNS42IDkuMy04LjEzIDEzLjI5YTguMTMgOC4xMyAwIDAgMCAyLjczIDExLjA1bDUyLjgyIDMyLjVhOC4xMyA4LjEzIDAgMCAwIDExLjI2LTIuNzZjMi4xLTMuNTMgNC44My04LjEyIDcuOC0xMy4wNCAyMC45Mi0zNC41NCA0MS45Ny0zMC4zMSA3OS45Mi0xMi4ybDUyLjM4IDI0LjkyYTguMTMgOC4xMyAwIDAgMCAxMC45My00LjA3bDI1LjE1LTU2Ljg4YTguMTMgOC4xMyAwIDAgMC00LjA2LTEwLjY1IDYzODYgNjM4NiAwIDAgMS01Mi44My0yNS4xQzExNi4wNCAxMDkuOCA1NS41NCAxMTIuMDMgOS4yNiAxODcuMzIiLz48cGF0aCBmaWxsPSJ1cmwoI2NvbmZsdWVuY2UtYikiIGQ9Ik0yNDYuMTIgNTguMjNjMi42NC00LjMgNS42LTkuMyA4LjEyLTEzLjI4YTguMTMgOC4xMyAwIDAgMC0yLjcyLTExLjA2TDE5OC43IDEuNGE4LjEzIDguMTMgMCAwIDAtMTEuNTggMi42OGMtMi4xMiAzLjUzLTQuODQgOC4xMy03LjggMTMuMDQtMjAuOTMgMzQuNTQtNDEuOTggMzAuMzEtNzkuOTMgMTIuMkw0Ny4xOCA0LjVhOC4xMyA4LjEzIDAgMCAwLTEwLjkzIDQuMDdsLTI1LjE2IDU2LjlhOC4xMyA4LjEzIDAgMCAwIDQuMDcgMTAuNjQgNjQwOSA2NDA5IDAgMCAxIDUyLjgyIDI1LjExYzcxLjM1IDM0LjU0IDEzMS44NSAzMi4yMiAxNzguMTMtNDIuOTkiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJjb25mbHVlbmNlLWEiIHgxPSI5OS4xNCUiIHgyPSIzMy44NiUiIHkxPSIxMTIuNzElIiB5Mj0iMzcuNzYlIj48c3RvcCBvZmZzZXQ9IjE4JSIgc3RvcC1jb2xvcj0iIzAwNThkYiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzI2ODRmZiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJjb25mbHVlbmNlLWIiIHgxPSIuOTMlIiB4Mj0iNjYuMTglIiB5MT0iLTEyLjU4JSIgeTI9IjYyLjMxJSI+PHN0b3Agb2Zmc2V0PSIxOCUiIHN0b3AtY29sb3I9IiMwMDU4ZGIiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMyNjg0ZmYiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI2NvbmZsdWVuY2UtYSkiIGQ9Ik05LjI2IDE4Ny4zM2MtMi42NCA0LjMtNS42IDkuMy04LjEzIDEzLjI5YTguMTMgOC4xMyAwIDAgMCAyLjczIDExLjA1bDUyLjgyIDMyLjVhOC4xMyA4LjEzIDAgMCAwIDExLjI2LTIuNzZjMi4xLTMuNTMgNC44My04LjEyIDcuOC0xMy4wNCAyMC45Mi0zNC41NCA0MS45Ny0zMC4zMSA3OS45Mi0xMi4ybDUyLjM4IDI0LjkyYTguMTMgOC4xMyAwIDAgMCAxMC45My00LjA3bDI1LjE1LTU2Ljg4YTguMTMgOC4xMyAwIDAgMC00LjA2LTEwLjY1IDYzODYgNjM4NiAwIDAgMS01Mi44My0yNS4xQzExNi4wNCAxMDkuOCA1NS41NCAxMTIuMDMgOS4yNiAxODcuMzIiLz48cGF0aCBmaWxsPSJ1cmwoI2NvbmZsdWVuY2UtYikiIGQ9Ik0yNDYuMTIgNTguMjNjMi42NC00LjMgNS42LTkuMyA4LjEyLTEzLjI4YTguMTMgOC4xMyAwIDAgMC0yLjcyLTExLjA2TDE5OC43IDEuNGE4LjEzIDguMTMgMCAwIDAtMTEuNTggMi42OGMtMi4xMiAzLjUzLTQuODQgOC4xMy03LjggMTMuMDQtMjAuOTMgMzQuNTQtNDEuOTggMzAuMzEtNzkuOTMgMTIuMkw0Ny4xOCA0LjVhOC4xMyA4LjEzIDAgMCAwLTEwLjkzIDQuMDdsLTI1LjE2IDU2LjlhOC4xMyA4LjEzIDAgMCAwIDQuMDcgMTAuNjQgNjQwOSA2NDA5IDAgMCAxIDUyLjgyIDI1LjExYzcxLjM1IDM0LjU0IDEzMS44NSAzMi4yMiAxNzguMTMtNDIuOTkiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjg3IDE4LjI2Yy0uMjUuMzgtLjUzLjg3LS43NiAxLjI0YS43Ni43NiAwIDAgMCAuMjUgMS4wNGw0Ljk3IDMuMDZhLjc2Ljc2IDAgMCAwIDEuMDYtLjI2bC43My0xLjIzYzEuOTYtMy4yNCAzLjk0LTIuODUgNy41LTEuMTRsNC45NiAyLjM0YS43Ni43NiAwIDAgMCAxLjAzLS4zOWwyLjM2LTUuMzRhLjc2Ljc2IDAgMCAwLS4zOC0xbC00Ljk2LTIuMzZDMTAuOSAxMC45NyA1LjIzIDExLjE5Ljg3IDE4LjI2TTIzLjEzIDUuNzRsLjc3LTEuMjVhLjc2Ljc2IDAgMCAwLS4yNi0xLjAzTDE4LjY4LjRhLjc2Ljc2IDAgMCAwLTEuMDYuMjZsLS43NCAxLjIzYy0xLjk2IDMuMjUtMy45NCAyLjg1LTcuNSAxLjE1TDQuNDQuNjlhLjc2Ljc2IDAgMCAwLTEuMDMuMzlMMS4wNSA2LjQyYS43Ni43NiAwIDAgMCAuMzggMWw0Ljk2IDIuMzZjNi43IDMuMjUgMTIuNCAzLjAzIDE2Ljc0LTQuMDQiLz48L3N2Zz4K\") center / contain no-repeat";

export type ConfluenceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Confluence, brand colour #172B4D. */
export function ConfluenceLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Confluence", style, ...props }: ConfluenceLogoProps) {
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

export default ConfluenceLogo;
