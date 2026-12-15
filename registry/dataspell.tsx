// DataSpell logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkRhdGFTcGVsbDwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJkYXRhc3BlbGwtYSIgeDE9IjExMS45JSIgeDI9IjExLjklIiB5MT0iNTAlIiB5Mj0iNTAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMjFkNzg5Ii8+PHN0b3Agb2Zmc2V0PSI5MS43JSIgc3RvcC1jb2xvcj0iI2ZjZjg0YSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJkYXRhc3BlbGwtYiIgeDE9IjUwJSIgeDI9IjUwJSIgeTE9IjkuMiUiIHkyPSIxNTcuMyUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyMWQ3ODkiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMwODdjZmEiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iZGF0YXNwZWxsLWMiIHgxPSIxNDglIiB4Mj0iLTElIiB5MT0iMTI0LjglIiB5Mj0iMTQuOSUiPjxzdG9wIG9mZnNldD0iMTAuNSUiIHN0b3AtY29sb3I9IiMyMWQ3ODkiLz48c3RvcCBvZmZzZXQ9Ijk2LjclIiBzdG9wLWNvbG9yPSIjMDg3Y2ZhIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImRhdGFzcGVsbC1kIiB4MT0iODQuNSUiIHgyPSIzOS41JSIgeTE9Ii03LjclIiB5Mj0iNzAuNCUiPjxzdG9wIG9mZnNldD0iMjMuNSUiIHN0b3AtY29sb3I9IiMyMWQ3ODkiLz48c3RvcCBvZmZzZXQ9Ijc0JSIgc3RvcC1jb2xvcj0iIzA4N2NmYSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJkYXRhc3BlbGwtZSIgeDE9IjQ5LjklIiB4Mj0iNDkuOSUiIHkxPSItMjQuMyUiIHkyPSI2NS40JSI+PHN0b3Agb2Zmc2V0PSI4LjQlIiBzdG9wLWNvbG9yPSIjODc4NTg1Ii8+PHN0b3Agb2Zmc2V0PSI1My44JSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjZGF0YXNwZWxsLWEpIiBkPSJtMTY0LjUgMCA1LjEgMTA0TDQwIDE1NS4yIDAgNTEuN3oiLz48cGF0aCBmaWxsPSIjMjFkNzg5IiBkPSJtMjU2IDYwLjgtMTEyIDQ4LjVMMTY0LjUgMHoiLz48cGF0aCBmaWxsPSJ1cmwoI2RhdGFzcGVsbC1iKSIgZD0ibTEzNy4zIDg0LjggMTE4LjctMjR2MTEyLjNsLTgxLjYgMzAuNi0zMy4zLTMwLjR6Ii8+PHBhdGggZmlsbD0idXJsKCNkYXRhc3BlbGwtYykiIGQ9Im04OCA1MiA4MS45IDEyLjdMMjU2IDE3MmwtODIuNyAzMi0zMS45LTMxLjd6Ii8+PHBhdGggZmlsbD0idXJsKCNkYXRhc3BlbGwtZCkiIGQ9Im01Mi44IDAgMTE2LjggNjQuNUwxMjkuMyAyNTZoLTY4TDIuNCAxOTUuMnoiLz48cGF0aCBmaWxsPSJ1cmwoI2RhdGFzcGVsbC1lKSIgZD0iTTIwNiA1MEg1MHYxNTZoMTU2eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMjUuNCAxNzkuMWgtNTh2OS42aDU4ek02OCA3MGgyMi44YzE4LjUgMCAzMSAxMi41IDMxIDI4LjhzLTEyLjUgMjkuMy0zMSAyOS4zbC0yMi44LjR6bTEzIDEydjM1aDkuOGMxMC4zIDAgMTcuNy03IDE3LjctMTcuM1MxMDEuNSA4MiA5MC44IDgyem00NyAzNy43IDcuNS05LjFxNy44IDYuOCAxNy41IDdjNS4yIDAgOC41LTIgOC41LTUuNXYtLjJjMC0zLjQtMi01LTExLjctNy42LTEyLTIuOC0xOS41LTYuMi0xOS41LTE3Ljl2LS4zYzAtMTAuNiA4LjYtMTcuNiAyMC42LTE3LjZxMTIuOCAwIDIxLjggNy41bC02LjcgOS42cS03LjgtNS41LTE1LjQtNS43Yy03LjYtLjItNy41IDIuMy03LjUgNS4ydi4zYzAgMy45IDIuNiA1LjIgMTIuNyA3LjggMTIgMyAxOC43IDcuMiAxOC43IDE3LjZ2LjNjMCAxMS43LTguOCAxOC4yLTIxLjUgMTguMi04LjktLjMtMTgtMy40LTI1LTkuNiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkRhdGFTcGVsbDwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTY0LjUgMCA1LjEgMTA0TDQwIDE1NS4yIDAgNTEuN3oiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0yNTYgNjAuOC0xMTIgNDguNUwxNjQuNSAweiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTEzNy4zIDg0LjggMTE4LjctMjR2MTEyLjNsLTgxLjYgMzAuNi0zMy4zLTMwLjR6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtODggNTIgODEuOSAxMi43TDI1NiAxNzJsLTgyLjcgMzItMzEuOS0zMS43eiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTUyLjggMCAxMTYuOCA2NC41TDEyOS4zIDI1NmgtNjhMMi40IDE5NS4yeiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTIwNiA1MEg1MHYxNTZoMTU2eiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTEyNS40IDE3OS4xaC01OHY5LjZoNTh6TTY4IDcwaDIyLjhjMTguNSAwIDMxIDEyLjUgMzEgMjguOHMtMTIuNSAyOS4zLTMxIDI5LjNsLTIyLjguNHptMTMgMTJ2MzVoOS44YzEwLjMgMCAxNy43LTcgMTcuNy0xNy4zUzEwMS41IDgyIDkwLjggODJ6bTQ3IDM3LjcgNy41LTkuMXE3LjggNi44IDE3LjUgN2M1LjIgMCA4LjUtMiA4LjUtNS41di0uMmMwLTMuNC0yLTUtMTEuNy03LjYtMTItMi44LTE5LjUtNi4yLTE5LjUtMTcuOXYtLjNjMC0xMC42IDguNi0xNy42IDIwLjYtMTcuNnExMi44IDAgMjEuOCA3LjVsLTYuNyA5LjZxLTcuOC01LjUtMTUuNC01LjdjLTcuNi0uMi03LjUgMi4zLTcuNSA1LjJ2LjNjMCAzLjkgMi42IDUuMiAxMi43IDcuOCAxMiAzIDE4LjcgNy4yIDE4LjcgMTcuNnYuM2MwIDExLjctOC44IDE4LjItMjEuNSAxOC4yLTguOS0uMy0xOC0zLjQtMjUtOS42Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type DataspellLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** DataSpell, brand colour #21D789. */
export function DataspellLogo({ size = 48, variant = "icon", color = "currentColor", alt = "DataSpell", style, ...props }: DataspellLogoProps) {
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

export default DataspellLogo;
