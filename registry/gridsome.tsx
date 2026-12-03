// Gridsome logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJncmlkc29tZS1hIiB4MT0iMjAuOTM4JSIgeDI9IjY3LjMzMSUiIHkxPSIxMzUuNzc1JSIgeTI9IjE0MS43NjUlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMWE3ZDc1Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMWE4ODY0Ii8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImdyaWRzb21lLWIiIHgxPSI1Ljg3OSUiIHgyPSItMTcuMzA2JSIgeTE9IjExLjExNyUiIHkyPSI3Mi4yNzElIj48c3RvcCBvZmZzZXQ9IjEuMjkzJSIgc3RvcC1jb2xvcj0iIzE2OGE4MSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzMxYTk3ZiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJncmlkc29tZS1jIiB4MT0iLTE0NC4zMDElIiB4Mj0iLTcwLjM1NyUiIHkxPSI1My40MzMlIiB5Mj0iMTE3LjYzNCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyN2E1OWIiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM2NGQ4YTIiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iZ3JpZHNvbWUtZCIgeDE9Ii0xNDMuNDE5JSIgeDI9Ii00LjY5MyUiIHkxPSI2MC40NzElIiB5Mj0iMTgwLjkxNyUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyN2E1OWIiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM2NGQ4YTIiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iZ3JpZHNvbWUtZSIgeDE9IjIwOC44NDUlIiB4Mj0iODYuMTExJSIgeTE9Ii0xNDEuOTIxJSIgeTI9Ii0xODMuNzExJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzI3YTU5YiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzY0ZDhhMiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjZ3JpZHNvbWUtYSkiIGQ9Ik0yMzEuMzg1IDEwNS43NTRjMTIuMzA4LS41OTIgMjMuMjA0IDguOTU3IDI0LjI2NyAyMS4yNzcgNC42MDQgNTkuNTk3LTQ4Ljk1NyAxMjYuMjQ4LTEyNS44MTggMTI4LjM4Mi0xMi4zMTkuMzQzLTIyLjU4LTkuMzkzLTIyLjkyMi0yMS43NDUtLjM0LTEyLjM1MyA5LjM2Ny0yMi42NDMgMjEuNjg2LTIyLjk4NiA1MC45OS0xLjQxNiA4My4yOTQtNDUuNDU5IDgxLjU3LTgxLjUwOC0uNTktMTIuMzQyIDguOTA4LTIyLjgyOCAyMS4yMTctMjMuNDIiLz48cGF0aCBmaWxsPSJ1cmwoI2dyaWRzb21lLWIpIiBkPSJNMjIuNTUxIDEwNC40ODVjMTIuMzIzIDAgMjIuMzEyIDEwLjAxOCAyMi4zMTIgMjIuMzc1IDAgNTEuNTc1IDQxLjQ3IDg0Ljk1MyA4Mi44OSA4My45MzEgMTIuMzItLjMwNCAyMi41NTEgOS40NjQgMjIuODU0IDIxLjgxNi4zMDQgMTIuMzU0LTkuNDM3IDIyLjYxNS0yMS43NTYgMjIuOTJDNjQuMDggMjU3LjEyMy4wMTcgMjA1LjI2Ni4wMTcgMTI2Ljg2YzAtMTIuMzU3IDEwLjIxMS0yMi4zNzUgMjIuNTM0LTIyLjM3NSIvPjxwYXRoIGZpbGw9InVybCgjZ3JpZHNvbWUtYykiIGQ9Ik0xNzUuNjQ2IDEyOC41OTRjMC0xMi42NSAxMC4zMi0yMi45MDYgMjMuMDQ5LTIyLjkwNmgzMy41ODljMTIuNzMgMCAyMy4zNjggMTAuMjU2IDIzLjM2OCAyMi45MDYgMCAxMi42NTItMTAuNjM4IDIyLjkwNy0yMy4zNjggMjIuOTA3aC0zMy41OWMtMTIuNzI4IDAtMjMuMDQ4LTEwLjI1NS0yMy4wNDgtMjIuOTA3Ii8+PHBhdGggZmlsbD0idXJsKCNncmlkc29tZS1kKSIgZD0iTTEwNS4xNjggMTI4LjYyOGMwLTEyLjY3IDEwLjI1My0yMi45NCAyMi44ODctMjIuOTRzMjIuODg5IDEwLjI3IDIyLjg4OSAyMi45NGMwIDEyLjY2OS0xMC4yNTQgMjIuOTQtMjIuODg5IDIyLjk0cy0yMi44ODctMTAuMjcxLTIyLjg4Ny0yMi45NCIvPjxwYXRoIGZpbGw9InVybCgjZ3JpZHNvbWUtZSkiIGQ9Ik0xNTAuMzEgMjEuNDQ2Yy41MTEgMTIuMzQ2LTkuMDU2IDIyLjc3LTIxLjM2OCAyMy4yODMtNTMuMTQ5IDIuMjE0LTg1LjU5NiA0My45ODctODQuMDE3IDgzLjY1Mi40OTIgMTIuMzQ2LTguODkxIDIyLjc1Ni0yMS4yMDQgMjMuMjQ5Uy41OCAxNDIuMTU4LjA4OSAxMjkuODFDLTIuNDg1IDY1LjE3NCA1MS4zMzUgMS4yNzUgMTI3LjA5LjAyYzEyLjMxMi0uNTEzIDIyLjcwOCA5LjA4IDIzLjIxOCAyMS40MjYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTIuMDI2LjAxNy0uMTA4LjAwMUM0LjkwNS4xMzUtLjEwMiA1Ljk3NS4wMDIgMTEuOTU2LjAyNSAxOS4yODYgNi4wMiAyNC4xMyAxMi4wODMgMjMuOThjNy4yMDgtLjIgMTIuMzIzLTYuNDYxIDExLjg5Mi0xMi4wNWEyLjE5NyAyLjE5NyAwIDAgMC0yLjE5Mi0yLjAwMWgtMy4xNWEyLjE1NSAyLjE1NSAwIDAgMC0yLjE2MSAyLjE0N2MwIDEuMTg3Ljk2NyAyLjE0OCAyLjE2IDIuMTQ4aC43ODhjLS44NyAyLjc5MS0zLjYyIDUuNDU1LTcuNDQgNS41Ni0zLjgwMy4wOTUtNy42MS0yLjkwNC03Ljc2OC03LjU2OWEyIDIgMCAwIDAgMC0uMTU5Yy0uMTQ4LTMuNzIgMi44OTUtNy42MzcgNy44OC03Ljg0NWEyLjA5NiAyLjA5NiAwIDAgMCAyLjAwMy0yLjE4MyAyLjA5NSAyLjA5NSAwIDAgMC0yLjA3LTIuMDExem0tLjAxOCA5LjkxMWEyLjE1IDIuMTUgMCAwIDAtMi4xNDYgMi4xNTEgMi4xNSAyLjE1IDAgMCAwIDIuMTQ2IDIuMTUyIDIuMTUgMi4xNSAwIDAgMCAyLjE0Ny0yLjE1MiAyLjE1IDIuMTUgMCAwIDAtMi4xNDctMi4xNVoiLz48L3N2Zz4K\") center / contain no-repeat";

export type GridsomeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Gridsome, brand colour #00A672. */
export function GridsomeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Gridsome", style, ...props }: GridsomeLogoProps) {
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

export default GridsomeLogo;
