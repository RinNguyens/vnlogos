// Apidog logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFwaWRvZzwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJhcGlkb2ctYSIgeDE9IjAlIiB4Mj0iMTAwJSIgeTE9IjM2LjMlIiB5Mj0iNjQuNjElIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjM2JmIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjNzNmIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImFwaWRvZy1iIiB4MT0iMTAyLjg0JSIgeDI9Ii01LjY2JSIgeTE9IjcwLjc4JSIgeTI9IjI4Ljk2JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzk5YzJmZiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZmZiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJhcGlkb2ctYyIgeDE9IjQ5Ljk0JSIgeDI9IjIzLjY3JSIgeTE9IjY5LjIyJSIgeTI9IjMyLjg2JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzk5YzJmZiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjYXBpZG9nLWEpIiBkPSJtMTk4LjQgMTgwLjM3LTQuNC00LjM5LS44Mi0uNzVhOTMuNyA5My43IDAgMCAwLTY1LjMxLTI2LjUgOTMuNyA5My43IDAgMCAwLTY1LjMxIDI2LjVsLS41Ny41Ni00LjMzIDQuMzktOS4yOSA5LjI2YTI4LjIgMjguMiAwIDAgMS0yMC4wOCA4LjM4IDI4LjMgMjguMyAwIDAgMS0yMC04LjI2QTI4LjIgMjguMiAwIDAgMSAwIDE2OS42YzAtNy40OSAyLjk4LTE0LjY3IDguMjktMTkuOTZsMjAtMTkuOTYtMTkuNzUtMTkuNjZBMjguMiAyOC4yIDAgMCAxIDAgODkuODJhMjguMiAyOC4yIDAgMCAxIDguMjktMTkuOTYgMjguMzMgMjguMzMgMCAwIDEgNDAuMDIgMGwxNC41IDE0LjQ2YTkzLjggOTMuOCAwIDAgMCA2NS4zMSAyNi40OCA5My43IDkzLjcgMCAwIDAgNjUuMzEtMjYuNDggMyAzIDAgMCAxIC42My0uNjNsOC4yMi04LjI2IDUuNDYtNS4zOGEyOCAyOCAwIDAgMSAxOS45NS04LjI2IDI4LjMgMjguMyAwIDAgMSAyMCA4LjI3IDI4LjIgMjguMiAwIDAgMSA2LjEyIDMwLjg2IDI4IDI4IDAgMCAxLTYuMyA5LjE4bC0xOS44MiAxOS43NyAxOS44MyAxOS43OGEyOCAyOCAwIDAgMSA4LjQ3IDIwLjE0IDI4LjIgMjguMiAwIDAgMS04LjI5IDE5Ljk1IDI4LjI3IDI4LjI3IDAgMCAxLTM5Ljk2IDBsLTkuNDEtOS4zN3oiLz48cGF0aCBmaWxsPSJ1cmwoI2FwaWRvZy1iKSIgZD0iTTE3OC43MSAyLjE0YTI4IDI4IDAgMCAxIDkuMTkgNi4xMiAyOC4yIDI4LjIgMCAwIDEtLjA3IDM5Ljg2bC0yMCAxOS45Ni0uNS40NGE1Ni41NCA1Ni41NCAwIDAgMS03OC45MyAwbC0uNS0uNDQtMjAuMDItMTkuOTZBMjguMiAyOC4yIDAgMCAxIDY4IDguMzJhMjguMjcgMjguMjcgMCAwIDEgMzkuOS0uMDZsMjAuMDIgMTkuOTYgMTkuOTUtMTkuOTZBMjguMyAyOC4zIDAgMCAxIDE2Ny44OCAwYTI4IDI4IDAgMCAxIDEwLjg0IDIuMTR6Ii8+PHBhdGggZmlsbD0idXJsKCNhcGlkb2ctYykiIGQ9Ik03Ny4xMiAyNTMuODZhMjggMjggMCAwIDEtOS4xOS02LjEyIDI4LjIgMjguMiAwIDAgMSAuMDctMzkuODZsMjAtMTkuOTYuNS0uNDRhNTYuNTUgNTYuNTUgMCAwIDEgNzguOTMgMGwuNS40NCAyMC4wMiAxOS45NmEyOC4yIDI4LjIgMCAwIDEtLjEzIDM5LjggMjguMjcgMjguMjcgMCAwIDEtMzkuOS4wNmwtMjAuMDItMTkuOTYtMTkuOTUgMTkuOTZhMjguMyAyOC4zIDAgMCAxLTIwIDguMjYgMjggMjggMCAwIDEtMTAuODMtMi4xNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFwaWRvZzwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTk4LjQgMTgwLjQgMTk0IDE3NmwtLjgtLjhhOTQgOTQgMCAwIDAtNjUuMy0yNi41IDk0IDk0IDAgMCAwLTY1LjMgMjYuNWwtLjYuNi00LjMgNC40LTkuMyA5LjJhMjggMjggMCAwIDEtMjAuMSA4LjQgMjggMjggMCAwIDEtMjAtOC4yIDI4IDI4IDAgMCAxLTguMy0yMGMwLTcuNSAzLTE0LjcgOC4zLTIwbDIwLTIwTDguNSAxMTBBMjggMjggMCAwIDEgMCA4OS44YTI4IDI4IDAgMCAxIDguMy0yMGMxMS0xMSAyOS0xMSA0MCAwbDE0LjUgMTQuNWE5NCA5NCAwIDAgMCA2NS4zIDI2LjVjMjQuNCAwIDQ3LjktOS41IDY1LjMtMjYuNWwuNy0uNiA4LjItOC4zIDUuNC01LjRhMjggMjggMCAwIDEgMjAtOC4yIDI4IDI4IDAgMCAxIDIwIDguMyAyOCAyOCAwIDAgMSA2LjEgMzAuOCAyOCAyOCAwIDAgMS02LjMgOS4ybC0xOS44IDE5LjggMTkuOCAxOS43YTI4IDI4IDAgMCAxIDguNSAyMC4yIDI4IDI4IDAgMCAxLTguMyAyMGMtMTEgMTEtMjkgMTEtNDAgMHoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xNzguNyAyLjFhMjggMjggMCAwIDEgOS4yIDYuMiAyOCAyOCAwIDAgMSAwIDM5LjhsLTIwIDIwLS42LjRhNTYuNSA1Ni41IDAgMCAxLTc4LjkgMGwtLjUtLjQtMjAtMjBhMjguMiAyOC4yIDAgMCAxIDQwLTM5LjhsMjAgMjAgMjAtMjBhMjggMjggMCAwIDEgMjAtOC4zIDI4IDI4IDAgMCAxIDEwLjggMi4xTTc3LjEgMjU0YTI4IDI4IDAgMCAxLTkuMi02LjJBMjggMjggMCAwIDEgNjggMjA4bDIwLTIwIC41LS40YzIyLTIxLjQgNTctMjEuNCA3OSAwbC40LjQgMjAgMjBhMjguMiAyOC4yIDAgMCAxLTQwIDM5LjhsLTIwLTIwLTIwIDIwYTI4IDI4IDAgMCAxLTIwIDguMyAyOCAyOCAwIDAgMS0xMC44LTIuMSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ApidogLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Apidog, brand colour #99C2FF. */
export function ApidogLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Apidog", style, ...props }: ApidogLogoProps) {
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

export default ApidogLogo;
