// Chocolatey logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsPSIjOTI0NzE2IiBkPSJNMTExLjQ0NSAxMTYuNDkySDIzLjAxNlYxMC43aDg4LjQyOXYyMy44MjN6Ii8+PHBhdGggZmlsbD0iIzc5MzgxMiIgZD0iTTExMS40NDUgMTAuN3YxMDUuNzkyaC03LjY3MlYxNy4xNjF6Ii8+PHBhdGggZmlsbD0iIzlmNTMyNiIgZD0iTTEwMi41NjIgMTcuMTYxSDE0LjEzM1YxMC43aDk2LjEwMXoiLz48cGF0aCBmaWxsPSIjODBiNWUzIiBkPSJNMTExLjQ0NSAxMTYuNDkySDE0Ljk0VjEwLjdoMTkuMzgybDE2LjU1NSAxMi45MjFsMTYuMTUxLTYuNDYxbDEwLjA5NSAxMi41MTdsMTguOTc4LTMuMjNsNy42NzIgMjMuNDJsNy42NzIgMjkuODhsMTEuNzEgMTIuMTE0bC02LjA1NyAxMC4wOTVMMTI4IDEyMS4zMzh6bS05Ni41MDUgMFYxMC43TDAgNi42NjJsNy42NzIgMTYuOTU5TDAgMzYuOTQ2bDcuNjcyIDEzLjMyNUwwIDYzLjU5Nmw3LjY3MiAxMi45MjFMMCA4OS44NDJsNy42NzIgMTMuMzI1TDAgMTIxLjMzN3oiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNDEuOTk0IDE3LjE2MUgyMS44MDVMMTQuMTMzIDEwLjdoMTkuMzgyeiIgb3BhY2l0eT0iLjIiLz48cGF0aCBmaWxsPSIjOTI0NzE2IiBkPSJNNzMuODkzIDYxLjk4MWMtMi44MjYgMi40MjMtMTAuMDk1IDcuNjcyLTE3Ljc2NyA5LjI4N2MtOS4yODcgMi4wMTktMTQuNTM2LTUuNjUzLTEyLjUxNy0xMi45MjFjMi4wMTktOC40NzkgMTEuMzA2LTE0Ljk0IDE5LjM4Mi0xMi4xMTRjMy42MzQgMS4yMTEgMi40MjMgNi4wNTcgMS4yMTEgOC40NzljLTMuMjMgNi4wNTcgMS4yMTEgNi44NjQgMy4yMyA0Ljg0NWM2LjA1Ny02LjQ2MSA5LjY5MS0xNy4zNjMtLjgwOC0yMS40MDFjLTE2LjE1MS02LjA1Ny0yOS40NzYgOC44ODMtMzMuOTE4IDIwLjk5N2MtNi44NjQgMTkuMzgyIDkuNjkxIDM2LjM0MSAyOC42NjkgMjMuNDJjNC44NDUtMy4yMyAxMC40OTgtOC44ODMgMTQuMTMyLTEzLjcyOWMzLjIzLTQuODQ1IDEuMjExLTkuMjg3LTEuNjE1LTYuODY0em0xMi4wNzktNC4yMzRjLTEuNzM1LTEuNzM0LTEuMDk2LTUuMTg2IDEuNDI2LTcuNzA5czUuOTc0LTMuMTYzIDcuNzA5LTEuNDI5czEuMDk2IDUuMTg2LTEuNDI2IDcuNzA5cy01Ljk3NCAzLjE2My03LjcwOSAxLjQyOW0tMi4yMzYgMTcuMjQ0Yy0xLjczNS0xLjczNC0xLjA5Ni01LjE4NiAxLjQyNi03LjcwOXM1Ljk3NC0zLjE2MyA3LjcwOS0xLjQyOXMxLjA5NiA1LjE4Ni0xLjQyNiA3LjcwOXMtNS45NzQgMy4xNjMtNy43MDkgMS40MjkiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMjMuMDE2IDEwOS42MjhsLTguMDc2IDYuODY0VjEwLjdsOC4wNzYgNi40NjF6IiBvcGFjaXR5PSIuMiIvPjxwYXRoIGZpbGw9IiMzNDI1NjUiIGQ9Ik0xMTEuNDQ1IDExNi40OTJIMTQuOTRsOC4wNzYtNi44NjRoODAuNzU3eiIgb3BhY2l0eT0iLjIiLz48cGF0aCBmaWxsPSIjMzQyNTY1IiBkPSJtMTExLjQ0NSAxMTYuNDkybC03LjY3Mi02Ljg2NHYtNTkuNzZsNy42NzIgMjkuODh6IiBvcGFjaXR5PSIuMiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMCAxLjI1IDEuNDQgMy4xOEwwIDYuOTNsMS40NCAyLjVMMCAxMS45M2wxLjQ0IDIuNDJMMCAxNi44NWwxLjQ0IDIuNUwwIDIyLjc0bDIuOC0uOTFoMTguMWwzLjEuOTEtMi4wNC0zLjYzIDEuMTMtMS45LTIuMi0yLjI3VjIuMDFIMi44em0xOS42OSAxLjk3djcuMDNsLS4yMy0uOS0xLjQ0LTQuNC0zLjU2LjYxLTEuODktMi4zNHptLTExLjcgMGg0LjU3bC0zLjAyIDEuMnptMi44NiAzLjY4YTQgNCAwIDAgMSAxLjY0LjI1YzEuOTcuNzYgMS4yOSAyLjguMTUgNC4wMi0uMzguMzctMS4yLjIyLS42LS45MS4yMy0uNDYuNDUtMS4zNi0uMjMtMS42LTEuNTEtLjUyLTMuMjUuNy0zLjYzIDIuMjgtLjM4IDEuMzYuNiAyLjggMi4zNCAyLjQyYTguNCA4LjQgMCAwIDAgMy4zNC0xLjc0Yy41My0uNDUuOS4zOC4zIDEuMjktLjY4LjktMS43NCAxLjk3LTIuNjUgMi41Ny0zLjU2IDIuNDMtNi42Ny0uNzYtNS4zOC00LjM5LjY4LTEuODQgMi40Ni00LjA0IDQuNzItNC4xOW02LjUzIDIuMDNhLjcuNyAwIDAgMSAuNDUuMThjLjMzLjMzLjIuOTgtLjI2IDEuNDUtLjQ4LjQ3LTEuMTMuNi0xLjQ1LjI3cy0uMi0uOTcuMjctMS40NWMuMjktLjI5LjY2LS40Ni45OS0uNDVtLS40MiAzLjI0YS43LjcgMCAwIDEgLjQ1LjE4Yy4zMy4zMi4yMS45Ny0uMjYgMS40NC0uNDguNDgtMS4xMi42LTEuNDUuMjdzLS4yLS45Ny4yNy0xLjQ0Yy4yOS0uMy42Ni0uNDcuOTktLjQ1Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ChocolateyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Chocolatey, brand colour #80B5E3. */
export function ChocolateyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Chocolatey", style, ...props }: ChocolateyLogoProps) {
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

export default ChocolateyLogo;
