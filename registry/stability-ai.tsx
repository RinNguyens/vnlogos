// Stability AI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxMyI+PHRpdGxlPlN0YWJpbGl0eSBBSTwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzdGFiaWxpdHktYWktYSIgeDE9IjUwJSIgeDI9IjUwJSIgeTE9IjAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzlkMzlmZiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2EzODBmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjc3RhYmlsaXR5LWFpLWEpIiBkPSJNNzIuNDE4IDIxMi40NWM0OS40NzggMCA4MS42NTgtMjYuMjA1IDgxLjY1OC02NS42MjYgMC0zMC41NzItMTkuNTcyLTQ5Ljk5OC01NC41NjktNTguMDQzbC0yMi40NjktNi43NGMtMTkuNzEtNC40MjQtMzEuMjE1LTkuNzM4LTI4LjUwNS0yMy4zMTIgMi4yNTUtMTEuMjkyIDkuMDAyLTE3LjY2NyAyNC42OS0xNy42NjcgNDkuODcyIDAgNjguMzUgMTcuNjY3IDY4LjM1IDE3LjY2N1YxNi4yMzdTMTIzLjU4MyAwIDczLjIyMyAwQzI1Ljc1NyAwIDAgMjQuNDI0IDAgNjIuMjM2YzAgMzAuNTcxIDE3Ljg1IDQ4LjM1IDU0LjA1MiA1Ni43OThxMy44MDIuOTUgMy44ODUuOTc2IDguMjYgMi41NTYgMjIuMjkzIDYuNzU1YzE4LjUwNCA0LjQyNSAyMy4yNjIgOS4xMjEgMjMuMjYyIDIzLjIgMCAxMi44NzItMTMuMzc0IDIwLjE5LTMxLjA3NCAyMC4xOUMyMS40MzIgMTcwLjE1NCAwIDE0NC4zNiAwIDE0NC4zNnY0Ny4wNzhzMTMuNDAyIDIxLjAxIDcyLjQxOCAyMS4wMSIvPjxwYXRoIGZpbGw9IiNlODAwMDAiIGQ9Ik0yMjUuNDQyIDIwOS4yNjZjMTcuNTE1IDAgMzAuNTU4LTEyLjY3IDMwLjU1OC0yOS44MTIgMC0xNy41MTUtMTIuNjctMjkuODEzLTMwLjU1OC0yOS44MTMtMTcuNTE1IDAtMzAuMTg1IDEyLjI5OC0zMC4xODUgMjkuODEzczEyLjY3IDI5LjgxMiAzMC4xODUgMjkuODEyIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxMyI+PHRpdGxlPlN0YWJpbGl0eSBBSTwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNzIuNDE4IDIxMi40NWM0OS40NzggMCA4MS42NTgtMjYuMjA1IDgxLjY1OC02NS42MjYgMC0zMC41NzItMTkuNTcyLTQ5Ljk5OC01NC41NjktNTguMDQzbC0yMi40NjktNi43NGMtMTkuNzEtNC40MjQtMzEuMjE1LTkuNzM4LTI4LjUwNS0yMy4zMTIgMi4yNTUtMTEuMjkyIDkuMDAyLTE3LjY2NyAyNC42OS0xNy42NjcgNDkuODcyIDAgNjguMzUgMTcuNjY3IDY4LjM1IDE3LjY2N1YxNi4yMzdTMTIzLjU4MyAwIDczLjIyMyAwQzI1Ljc1NyAwIDAgMjQuNDI0IDAgNjIuMjM2YzAgMzAuNTcxIDE3Ljg1IDQ4LjM1IDU0LjA1MiA1Ni43OThxMy44MDIuOTUgMy44ODUuOTc2IDguMjYgMi41NTYgMjIuMjkzIDYuNzU1YzE4LjUwNCA0LjQyNSAyMy4yNjIgOS4xMjEgMjMuMjYyIDIzLjIgMCAxMi44NzItMTMuMzc0IDIwLjE5LTMxLjA3NCAyMC4xOUMyMS40MzIgMTcwLjE1NCAwIDE0NC4zNiAwIDE0NC4zNnY0Ny4wNzhzMTMuNDAyIDIxLjAxIDcyLjQxOCAyMS4wMW0xNTMuMDI0LTMuMTgyYzE3LjUxNSAwIDMwLjU1OC0xMi42NyAzMC41NTgtMjkuODEyIDAtMTcuNTE1LTEyLjY3LTI5LjgxMy0zMC41NTgtMjkuODEzLTE3LjUxNSAwLTMwLjE4NSAxMi4yOTgtMzAuMTg1IDI5LjgxM3MxMi42NyAyOS44MTIgMzAuMTg1IDI5LjgxMiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type StabilityAiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Stability AI, brand colour #9D39FF. */
export function StabilityAiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Stability AI", style, ...props }: StabilityAiLogoProps) {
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

export default StabilityAiLogo;
