// Dgraph logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwNSI+PHRpdGxlPkRncmFwaDwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJkZ3JhcGgtYSIgeDE9IjAlIiB4Mj0iMTAwJSIgeTE9IjUwJSIgeTI9IjUwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmMTgwMCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZmMDA5YiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjZGdyYXBoLWEpIiBkPSJNMjA2LjcyMSA1NC44MWEzNi45NCAzNi45NCAwIDAgMCA0LjU1LTE3Ljc1OEMyMTEuMjM5IDE2LjYwMiAxOTQuNjcuMDMzIDE3NC4yMiAwYy0xNy4wMjkuMDItMzEuODU5IDExLjYyOC0zNS45NyAyOC4xNTNsLTEwLjI0NC0uNDA0QzU3LjMxOSAyNy43Ni4wMTcgODUuMDU3IDAgMTU1Ljc0NGExMjcuNiAxMjcuNiAwIDAgMCAzNi4zODUgODkuMzc0IDM2Ljc2IDM2Ljc2IDAgMCAwLTcuNDUzIDIyLjI0OGMuMDM0IDIwLjQ1IDE2LjYwMyAzNy4wMTkgMzcuMDUzIDM3LjA1MiAxNS42NTQgMCAyOS4xNTQtOS44MjkgMzQuNTM0LTIzLjY2M2ExMjguNSAxMjguNSAwIDAgMCAyNy40NzYgMi45NzNjNzAuNjktLjAxMSAxMjcuOTk0LTU3LjMxNCAxMjguMDA1LTEyOC4wMDVBMTI3LjYyIDEyNy42MiAwIDAgMCAyMDYuNzIgNTQuODN6bS0zMi41MTIgNC45ODZjLTEuOTM3IDAtMy44NjctLjI0NC01Ljc0NC0uNzI5bC0xNS4zNyA0NC41OTcgMjIuNDUtMy42Ni0zMS42MjMgNTEuNTMzIDI2LjMxMy02LjM5MUw4MS42MyAyNTAuNzljOC40MjMgOC4wNzcgOS4zNyAyMS4yMTUgMi4xOTQgMzAuNDE3LTcuMTc2IDkuMjAxLTIwLjE1IDExLjQ4Mi0zMC4wMzQgNS4yOC05Ljg1NS02LjI4MS0xMy4zNDgtMTkuMDA4LTguMDgtMjkuNDQgNS4yNjYtMTAuNDMzIDE3LjU4LTE1LjE3OSAyOC40ODctMTAuOThsMjUuMTEtNTQuNzc5LTI0LjUwMyA2LjYzNCAzOS44NDMtNTcuMDM1LTI0LjQ5MiA1LjkyNiA2OS40NDMtOTIuNDU5QTIyLjc1MyAyMi43NTMgMCAwIDEgMTc0LjIgMTQuMTg3YzEyLjU2MyAwIDIyLjc0OCAxMC4xOCAyMi43NTMgMjIuNzQzIDAgMTIuNTYyLTEwLjE4IDIyLjc0OC0yMi43NDMgMjIuNzUzeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguMjIgNC4zMTljLjIyNi0uNDE0LjM0OS0uODkyLjM0OS0xLjQwM0EyLjkxNyAyLjkxNyAwIDAgMCAxNS42NTMgMGMtMS4zNyAwLTIuNTIyLjk0NC0yLjgzOCAyLjIxOC0uMjcyLS4wMTMtLjU0NC0uMDMzLS44MTUtLjAzMy01LjU4IDAtMTAuMSA0LjUxMy0xMC4xIDEwLjEgMCAyLjc0IDEuMSA1LjIzIDIuODcxIDcuMDQ3YTIuOSAyLjkgMCAwIDAtLjU4OCAxLjc1MkEyLjkxNyAyLjkxNyAwIDAgMCA3LjEgMjRjMS4yNDEgMCAyLjI5NS0uNzgyIDIuNzI4LTEuODY5YTEwLjA5MiAxMC4wOTIgMCAwIDAgMTIuMjcyLTkuODYgOS45OCA5Ljk4IDAgMCAwLTMuODgtNy45NTJtLTIuNTU0LjM4MWMtLjE2MiAwLS4zMDQtLjAxMy0uNDQ2LS4wNjRsLTEuMjEgMy41MjMgMS43NzItLjI4NC0yLjQ4OSA0LjA2NyAyLjA3NS0uNTExLTcuMDAyIDguMzRjLjM1LjMxNy41NTYuNzgzLjU1NiAxLjMwN2ExLjc4IDEuNzggMCAwIDEtMS43ODQgMS43ODRjLS45OSAwLTEuNzg1LS43OTUtMS43ODUtMS43ODRzLjc5Ni0xLjc4NSAxLjc4NS0xLjc4NXEuMzQuMDAxLjY1My4xM2wxLjk3OC00LjMyNi0xLjkzMy41MjQgMy4xNDItNC41LTEuOTMzLjQ2NUwxNC41MjEgNC4zYy0uNC0uMzM3LS42NC0uODI4LS42NC0xLjM3MSAwLS45OS43OTYtMS43ODUgMS43ODUtMS43ODVzMS43ODQuNzk2IDEuNzg0IDEuNzg1Yy4wMDcuOTctLjc5NSAxLjc3MS0xLjc4NCAxLjc3MSIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
