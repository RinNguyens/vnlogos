// Gridsome logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJncmlkc29tZS1hIiB4MT0iMjAuOTQlIiB4Mj0iNjcuMzMlIiB5MT0iMTM1Ljc4JSIgeTI9IjE0MS43NiUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMxYTdkNzUiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMxYTg4NjQiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iZ3JpZHNvbWUtYiIgeDE9IjUuODglIiB4Mj0iLTE3LjMxJSIgeTE9IjExLjEyJSIgeTI9IjcyLjI3JSI+PHN0b3Agb2Zmc2V0PSIxLjI5JSIgc3RvcC1jb2xvcj0iIzE2OGE4MSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzMxYTk3ZiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJncmlkc29tZS1jIiB4MT0iLTE0NC4zJSIgeDI9Ii03MC4zNiUiIHkxPSI1My40MyUiIHkyPSIxMTcuNjMlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMjdhNTliIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjNjRkOGEyIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImdyaWRzb21lLWQiIHgxPSItMTQzLjQyJSIgeDI9Ii00LjY5JSIgeTE9IjYwLjQ3JSIgeTI9IjE4MC45MiUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyN2E1OWIiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM2NGQ4YTIiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iZ3JpZHNvbWUtZSIgeDE9IjIwOC44NCUiIHgyPSI4Ni4xMSUiIHkxPSItMTQxLjkyJSIgeTI9Ii0xODMuNzElIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMjdhNTliIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjNjRkOGEyIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNncmlkc29tZS1hKSIgZD0iTTIzMS4zOSAxMDUuNzVjMTIuMy0uNTkgMjMuMiA4Ljk2IDI0LjI2IDIxLjI4IDQuNiA1OS42LTQ4Ljk2IDEyNi4yNS0xMjUuODIgMTI4LjM4YTIyLjM0IDIyLjM0IDAgMCAxLTIyLjkyLTIxLjc0IDIyLjM1IDIyLjM1IDAgMCAxIDIxLjY5LTIyLjk5YzUwLjk5LTEuNDEgODMuMy00NS40NiA4MS41Ny04MS41YTIyLjM1IDIyLjM1IDAgMCAxIDIxLjIyLTIzLjQzIi8+PHBhdGggZmlsbD0idXJsKCNncmlkc29tZS1iKSIgZD0iTTIyLjU1IDEwNC40OWEyMi4zNCAyMi4zNCAwIDAgMSAyMi4zMSAyMi4zN2MwIDUxLjU4IDQxLjQ3IDg0Ljk1IDgyLjkgODMuOTNhMjIuMzQgMjIuMzQgMCAwIDEgMjIuODUgMjEuODIgMjIuMzUgMjIuMzUgMCAwIDEtMjEuNzYgMjIuOTJDNjQuMDggMjU3LjEzLjAyIDIwNS4yNy4wMiAxMjYuODZjMC0xMi4zNiAxMC4yLTIyLjM3IDIyLjUzLTIyLjM3Ii8+PHBhdGggZmlsbD0idXJsKCNncmlkc29tZS1jKSIgZD0iTTE3NS42NSAxMjguNmEyMyAyMyAwIDAgMSAyMy4wNC0yMi45MWgzMy42YzEyLjcyIDAgMjMuMzYgMTAuMjUgMjMuMzYgMjIuOSAwIDEyLjY2LTEwLjY0IDIyLjkxLTIzLjM3IDIyLjkxSDE5OC43YTIzIDIzIDAgMCAxLTIzLjA0LTIyLjkiLz48cGF0aCBmaWxsPSJ1cmwoI2dyaWRzb21lLWQpIiBkPSJNMTA1LjE3IDEyOC42M2MwLTEyLjY3IDEwLjI1LTIyLjk0IDIyLjg5LTIyLjk0czIyLjg4IDEwLjI3IDIyLjg4IDIyLjk0LTEwLjI1IDIyLjk0LTIyLjg4IDIyLjk0LTIyLjktMTAuMjctMjIuOS0yMi45NCIvPjxwYXRoIGZpbGw9InVybCgjZ3JpZHNvbWUtZSkiIGQ9Ik0xNTAuMzEgMjEuNDVhMjIuMzUgMjIuMzUgMCAwIDEtMjEuMzcgMjMuMjhjLTUzLjE1IDIuMjEtODUuNiA0My45OS04NC4wMSA4My42NS40OSAxMi4zNS04LjkgMjIuNzYtMjEuMiAyMy4yNVMuNTcgMTQyLjE2LjA4IDEyOS44MUMtMi40OCA2NS4xNyA1MS4zNCAxLjI4IDEyNy4wOS4wMmEyMi4zNCAyMi4zNCAwIDAgMSAyMy4yMiAyMS40MyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDMuMDJoLS4xMUM0LjkuMTQtLjEgNS45OCAwIDExLjk2YTExLjkgMTEuOSAwIDAgMCAxMi4wOCAxMi4wMmM3LjIxLS4yIDEyLjMzLTYuNDYgMTEuOS0xMi4wNWEyLjIgMi4yIDAgMCAwLTIuMi0yaC0zLjE1YTIuMTUgMi4xNSAwIDAgMC0yLjE2IDIuMTVjMCAxLjE4Ljk3IDIuMTQgMi4xNiAyLjE0aC43OWE4LjA1IDguMDUgMCAwIDEtNy40NCA1LjU2IDcuNyA3LjcgMCAwIDEtNy43Ny03LjU3di0uMTVjLS4xNS0zLjcyIDIuOS03LjY0IDcuODgtNy44NWEyLjEgMi4xIDAgMCAwIDItMi4xOEEyLjEgMi4xIDAgMCAwIDEyLjA0LjAyTTEyIDkuOTJhMi4xNSAyLjE1IDAgMCAwLTIuMTUgMi4xNkEyLjE1IDIuMTUgMCAwIDAgMTIgMTQuMjNhMi4xNSAyLjE1IDAgMCAwIDIuMTQtMi4xNUEyLjE1IDIuMTUgMCAwIDAgMTIgOS45MyIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
