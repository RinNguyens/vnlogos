// Fortran logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkZvcnRyYW48L3RpdGxlPjxwYXRoIGZpbGw9IiM3MzRmOTYiIGQ9Ik00OCAwaDE2MGMyNi41MSAwIDQ4IDIxLjQ5IDQ4IDQ4djE2MGMwIDI2LjUxLTIxLjQ5IDQ4LTQ4IDQ4SDQ4Yy0yNi41MSAwLTQ4LTIxLjQ5LTQ4LTQ4VjQ4QzAgMjEuNDkgMjEuNDkgMCA0OCAwIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTM0Ljg5MiAyMTYuOTUxYzAtMTAuMTc5LjA4LTExLjA4Ni45Ny0xMS4xMDUuNTM0LS4wMSA1Ljc5Ny0uMjQ2IDExLjY5Ny0uNTIzIDkuNTAxLS40NDYgMTEuMDE4LS42NSAxMy4yNzItMS43OCAxLjc4Mi0uODk1IDIuODg2LTEuOTQzIDMuNjgzLTMuNDk1IDEuMTI5LTIuMjAxIDEuMTM3LTIuNzEgMS4xMzctNzIuMzI1IDAtNjUuNDE2LS4wNjQtNzAuMjI1LS45NTktNzEuODYtMS4yMTEtMi4yMTQtMy4zMTItMy44NzctNS44OTQtNC42NjYtMS4xMDgtLjMzOC02Ljk0LS43NDgtMTIuOTYtLjkxbC0xMC45NDYtLjI5NVYyNy45NjVoMTg2LjIxNnY4Mi41NzhsLTkuODM3LS4wNTZjLTUuNDExLS4wMy0xMC40NjEtLjIyOS0xMS4yMjMtLjQ0LTEuMzYzLS4zOC0xLjM5Ny0uNTI5LTIuMDUtOC45NTEtLjgzOC0xMC44MS0xLjUyMy0xNS41OTctMy4yNjEtMjIuNzg4LTMuNzU3LTE1LjU0NS0xMS42ODYtMjQuMDAzLTI0LjYzMi0yNi4yNzUtNS40MzItLjk1My0yOS4xMy0xLjg3NC00OC42MTctMS44OWwtMTMuNDQtLjAxdjYyLjA4OWw3LjA2Ny0uMzVjOC4wNzgtLjQgMTQuNDMtMS4zNzYgMTcuNDk1LTIuNjg4IDMuMjY1LTEuMzk2IDYuNzEyLTQuOTI0IDguMzI2LTguNTIgMS42ODYtMy43NTggMi43OS04LjY5NSAzLjY3NS0xNi40NDcuMzQ4LTMuMDQ4Ljc0OC02LjEwMy44ODktNi43ODkuMjU1LTEuMjQyLjMwMi0xLjI0NyAxMS4wNTMtMS4yNDdoMTAuNzk2djk5LjIwNGgtMjIuMDA1bC0uMzctNS43MjJjLS42Ny0xMC4zNjItMi42ODgtMjAuMTc1LTUuMTEyLTI0Ljg2My0zLjMxNC02LjQwOS05LjgzNi05LjI5LTIyLjk0Ni0xMC4xMzUtMi44OTYtLjE4Ny02LjA5My0uNDY4LTcuMTA0LS42MjVsLTEuODM4LS4yODUuMjE1IDMxLjIwN2MuMjI2IDMyLjkxNC4zMjQgMzQuMiAyLjgyMiAzNi45NTggMi41NjggMi44MzYgNC4wNjUgMy4wMzEgMzAuMTUyIDMuOTIzLjUzLjAxNy42OTIgMi42MjMuNjkyIDExLjEwOHYxMS4wODRIMzQuODkyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTkuNTM2IDBINC40NjRBNC40NjMgNC40NjMgMCAwIDAgMCA0LjQ2NHYxNS4wNzNBNC40NjMgNC40NjMgMCAwIDAgNC40NjQgMjRoMTUuMDczQTQuNDYzIDQuNDYzIDAgMCAwIDI0IDE5LjUzNlY0LjQ2NEE0LjQ2MyA0LjQ2MyAwIDAgMCAxOS41MzYgMG0xLjE5MyA2LjQ5M3YzLjg3MWwtLjkyMi0uMDA1Yy0uNTA3LS4wMDMtLjk4MS0uMDIxLTEuMDUyLS4wNDEtLjEyOC0uMDM2LS4xMzEtLjA1LS4xOTItLjgzOS0uMDc5LTEuMDEzLS4xNDMtMS40NjItLjMwNi0yLjEzNi0uMzUyLTEuNDU3LTEuMDk2LTIuMjUtMi4zMDktMi40NjMtLjUwOS0uMDg5LTIuNzMxLS4xNzYtNC41NTgtLjE3N0wxMC4xMyA0Ljd2NS44MmwuNjYyLS4wMzNjLjc1Ny0uMDM4IDEuMzUzLS4xMjkgMS42NC0uMjUyLjMwNi0uMTMxLjYyOS0uNDYyLjc4MS0uNzk5LjE1OC0uMzUyLjI2Mi0uODE1LjM0NS0xLjU0Mi4wMzMtLjI4Ni4wNy0uNTcyLjA4My0uNjM2LjAyNC0uMTE2LjAyOC0uMTE3IDEuMDM2LS4xMTdoMS4wMTJ2OS4zaC0yLjA2MmwtLjAzNS0uNTM2Yy0uMDYzLS45NzEtLjI1Mi0xLjg5MS0uNDc5LTIuMzMxLS4zMTEtLjYwMS0uOTIyLS44NzEtMi4xNTEtLjk1YTExIDExIDAgMCAxLS42NjYtLjA1OWwtLjE3Mi0uMDI3LjAyIDIuOTI2Yy4wMjEgMy4wODYuMDMgMy4yMDYuMjY1IDMuNDY1LjI0MS4yNjYuMzgxLjI4NCAyLjgyNy4zNjguMDUuMDAyLjA2NS4yNDYuMDY1IDEuMDQxdjEuMDM5SDMuMjcxdi0xLjAzOWMwLS45NTQuMDA3LTEuMDM5LjA5MS0xLjA0MS4wNS0uMDAxLjU0My0uMDIzIDEuMDk3LS4wNDkuODkxLS4wNDIgMS4wMzMtLjA2MSAxLjI0NC0uMTY3YS43LjcgMCAwIDAgLjM0NS0uMzI4Yy4xMDYtLjIwNi4xMDctLjI1NC4xMDctNi43OCAwLTYuMTMzLS4wMDYtNi41ODQtLjA5LTYuNzM3YS45NC45NCAwIDAgMC0uNTUzLS40MzZjLS4xMDQtLjAzMi0uNjUtLjA3LTEuMjE1LS4wODZsLTEuMDI2LS4wMjdWMi42MjJoMTcuNDU4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type FortranLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Fortran, brand colour #734F96. */
export function FortranLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Fortran", style, ...props }: FortranLogoProps) {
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

export default FortranLogo;
