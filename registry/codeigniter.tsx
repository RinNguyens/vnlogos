// CodeIgniter logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxNiI+PHRpdGxlPkNvZGVJZ25pdGVyPC90aXRsZT48cGF0aCBmaWxsPSIjZGQ0ODE0IiBkPSJNODEuODMgMzE1LjFhNjAuMyA2MC4zIDAgMCAxLTM1Ljc2LTUwLjIyIDcxIDcxIDAgMCAxIDMyLjE4LTU1Ljc2IDI1LjcgMjUuNyAwIDAgMCAxLjk3IDIzLjI0IDIxLjMgMjEuMyAwIDAgMCAyMS43NCA4LjQ4IDIyLjMgMjIuMyAwIDAgMCAxNS40NC0yNy40NyAyMi42IDIyLjYgMCAwIDAtNi43Ny0xMC43NUE0OS40IDQ5LjQgMCAwIDEgOTIuOSAxNTcuNWE0NiA0NiAwIDAgMSAxNC4zOS0yMy40NGMtNS4zMiAxNC4xOCA5LjY4IDI4LjE4IDE5Ljc1IDM1LjA2YTUyMyA1MjMgMCAwIDEgNTEuNTMgMzUuMjggNjkuNCA2OS40IDAgMCAxIDI2LjI4IDU5LjEgNjUuNSA2NS41IDAgMCAxLTQ0LjQ2IDUxLjYyYzQ2LjYyLTEwLjM3IDk0LjctNDcuNDEgOTUuNjEtOTkuOTQtLjkyLTQyLjA0LTI2LTc5Ljc1LTY0LjM1LTk2LjkzaC0xLjdhMTYgMTYgMCAwIDEgMS4xNyA2LjUgMjUgMjUgMCAwIDAgMC00LjMzIDIxIDIxIDAgMCAxIDAgNS4xMyAyMi4zMiAyMi4zMiAwIDAgMS0zOS4wOCA4LjYzYy0xNS4zNy0xOS43IDAtNDIuMTIgMi41Ny02My43OUE4MSA4MSAwIDAgMCAxMjEuMDcgMGMxMS4yNCAxOC43NC0zLjczIDQzLjM0LTE0LjYyIDU3LjM0LTEwLjkgMTQtMjYuNjYgMjQuNDMtMzkuNSAzNi42NGEzMjIgMzIyIDAgMCAwLTM3LjkyIDQyLjE2QTEyOC40IDEyOC40IDAgMCAwIDIuNzYgMjQzLjkxYTEwMi41IDEwMi41IDAgMCAwIDc5IDcxLjMyaC4yeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNDcgMGMuODggMS40Mi0uMjggMy4zLTEuMjEgNC4zNi0uOSAxLjAyLTIgMS44Ny0yLjk5IDIuOC0xLjA2IDEtMi4wOSAyLjA0LTIuOTYgMy4yMS0xLjc2IDIuMzQtMi44MyA1LjI4LTIuMDQgOC4yUzUuNTggMjMuMzQgOC40NCAyNGMtMS40NC0uNjItMi43OS0yLjItMi44LTMuODIgMC0xLjc3IDEuMTItMy4yNiAyLjUxLTQuMjUtLjE3LjY0LS4yNiAxLjIxLjE2IDEuNzhhMS43IDEuNyAwIDAgMCAxLjcuNjRjMS40OC0uMzMgMS41NS0xLjk2LjY3LTIuOTItLjg4LS45NC0xLjcyLTItMS4zOS0zLjM3LjE3LS42OS41OS0xLjMzIDEuMTItMS43OS0uNCAxLjA4Ljc2IDIuMTQgMS41MyAyLjY3IDEuMzMuOTIgMi43OSAxLjYxIDQuMDEgMi42OSAxLjMgMS4xMyAyLjI0IDIuNjYgMi4wNSA0LjQzLS4yIDEuOTMtMS43NCAzLjI2LTMuNDUgMy45NCAzLjYyLS44IDcuMzYtMy42MSA3LjQ0LTcuNjMuMS0zLjAzLTEuOS01LjcxLTUuMTYtNy4zOC4yLjQ4LjA4LjctLjA2LjkyLS41NS45NS0yLjA4IDEuMTYtMi44My4xOS0xLjItMS41NS4wMi0zLjIyLjItNC44Ni4yMS0yLjA1LTEuMDgtNC4wNS0yLjY3LTUuMjQiLz48L3N2Zz4K\") center / contain no-repeat";

export type CodeigniterLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** CodeIgniter, brand colour #EF4223. */
export function CodeigniterLogo({ size = 48, variant = "icon", color = "currentColor", alt = "CodeIgniter", style, ...props }: CodeigniterLogoProps) {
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

export default CodeigniterLogo;
