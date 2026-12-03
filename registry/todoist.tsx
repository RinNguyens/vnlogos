// Todoist logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2U0NDMzMiIgZD0iTTIyNC4wMDIgMEgzMS45OThDMTQuMzU4LjA0LjA2MSAxNC4zMzcgMCAzMnYxOTJjMCAxNy42IDE0LjM5NyAzMiAzMS45OTggMzJoMTkyLjAwNGMxNy42IDAgMzEuOTk4LTE0LjQgMzEuOTk4LTMyVjMyYzAtMTcuNi0xNC4zOTctMzItMzEuOTk4LTMyIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTU0LjEzMyAxMjAuODAyYzQuNDYzLTIuNjA2IDEwMC4zNDMtNTguMzI1IDEwMi41MzUtNTkuNjE2IDIuMTkyLTEuMjc1IDIuMzExLTUuMTk2LS4xNi02LjYxNS0yLjQ1NC0xLjQxLTcuMTE3LTQuMDg5LTguODQ2LTUuMTE3YTguMDMgOC4wMyAwIDAgMC03LjkwNy4wOTZjLTEuMjI3LjcxNy04My4xNTEgNDguMjk5LTg1Ljg4NSA0OS44Ni0zLjI5MiAxLjg4Mi03LjMzMyAxLjkxNC0xMC42IDBMMCA3NC4wMTl2MjEuNTgzYzEwLjUyIDYuMiAzNi43MTggMjEuNTk5IDQzLjA2MiAyNS4yMjUgMy43ODYgMi4xNTIgNy40MTMgMi4xMDUgMTEuMDc5LS4wMjQiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNTQuMTMzIDE2MS42MWM0LjQ2My0yLjYwNyAxMDAuMzQzLTU4LjMyNiAxMDIuNTM1LTU5LjYxNyAyLjE5Mi0xLjI3NSAyLjMxMS01LjE5Ni0uMTYtNi42MTUtMi40NTQtMS40MS03LjExNy00LjA4OS04Ljg0Ni01LjExN2E4LjAzIDguMDMgMCAwIDAtNy45MDcuMDk2Yy0xLjIyNy43MTctODMuMTUxIDQ4LjI5OC04NS44ODUgNDkuODYtMy4yOTIgMS44ODItNy4zMzMgMS45MTMtMTAuNiAwTDAgMTE0LjgyNnYyMS41ODNjMTAuNTIgNi4yIDM2LjcxOCAyMS41OTkgNDMuMDYyIDI1LjIyNSAzLjc4NiAyLjE1MiA3LjQxMyAyLjEwNCAxMS4wNzktLjAyNCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik01NC4xMzMgMjA0Ljk2N2M0LjQ2My0yLjYwNyAxMDAuMzQzLTU4LjMyNiAxMDIuNTM1LTU5LjYxNyAyLjE5Mi0xLjI3NSAyLjMxMS01LjE5Ni0uMTYtNi42MTUtMi40NTQtMS40MS03LjExNy00LjA4OC04Ljg0Ni01LjExN2E4LjAzIDguMDMgMCAwIDAtNy45MDcuMDk2Yy0xLjIyNy43MTctODMuMTUxIDQ4LjI5OS04NS44ODUgNDkuODYtMy4yOTIgMS44ODItNy4zMzMgMS45MTQtMTAuNiAwTDAgMTU4LjE4M3YyMS41ODNjMTAuNTIgNi4yIDM2LjcxOCAyMS42IDQzLjA2MiAyNS4yMjUgMy43ODYgMi4xNTIgNy40MTMgMi4xMDUgMTEuMDc5LS4wMjMiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEgMEgzQzEuMzUgMCAwIDEuMzUgMCAzdjMuODU4czMuODU0IDIuMjQgNC4wOTggMi4zOGMuMzEuMTguNjk0LjE3NyAxLjAwNCAwIC4yNi0uMTQ3IDguMDItNC42MDggOC4xMzYtNC42NzVhLjc3Ljc3IDAgMCAxIC43NDgtLjAxYy4xNjQuMDk3LjYwNi4zNDguODQuNDguMjMyLjEzNC4yMjEuNTAyLjAxMy42MjJsLTkuNzEyIDUuNTljLS4zNDYuMi0uNjkuMjA0LTEuMDQ4LjAwMkMzLjQ3OCAxMC45MDcuOTk4IDkuNDYzIDAgOC44ODJ2Mi4wMmw0LjA5OCAyLjM4Yy4zMS4xOC42OTQuMTc3IDEuMDA0IDAgLjI2LS4xNDcgOC4wMi00LjYwOSA4LjEzNi00LjY3NmEuNzcuNzcgMCAwIDEgLjc0OC0uMDA4Yy4xNjQuMDk2LjYwNi4zNDcuODQuNDguMjMyLjEzMy4yMjEuNS4wMTMuNjItLjIwOC4xMjEtOS4yODggNS4zNDYtOS43MTIgNS41OS0uMzQ2LjItLjY5LjIwNS0xLjA0OC4wMDJDMy40NzggMTQuOTUxLjk5OCAxMy41MDYgMCAxMi45MjZ2Mi4wMmw0LjA5OCAyLjM4Yy4zMS4xOC42OTQuMTc3IDEuMDA0IDAgLjI2LS4xNDcgOC4wMi00LjYwOSA4LjEzNi00LjY3NmEuNzcuNzcgMCAwIDEgLjc0OC0uMDA5Yy4xNjQuMDk3LjYwNi4zNDguODQuNDguMjMyLjEzMy4yMjEuNTAyLjAxMy42MjJsLTkuNzEyIDUuNTljLS4zNDYuMTk5LS42OS4yMDQtMS4wNDguMDAxQzMuNDc4IDE4Ljk5NC45OTggMTcuNTUgMCAxNi45N1YyMWMwIDEuNjUgMS4zNSAzIDMgM2gxOGMxLjY1IDAgMy0xLjM1IDMtM1YzYzAtMS42NS0xLjM1LTMtMy0zIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type TodoistLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Todoist, brand colour #E44332. */
export function TodoistLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Todoist", style, ...props }: TodoistLogoProps) {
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

export default TodoistLogo;
