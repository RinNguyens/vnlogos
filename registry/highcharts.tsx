// Highcharts logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0MyI+PHBhdGggZmlsbD0iIzc4NzU4YyIgZD0ibTE3OC42IDExOS43LTEuOC0zLjEtNjAuMy0xOS43LTEuNyAyLTIuNi42LTUzLjYgMTI1LjIuNyAzLjhMMTg4LjQgMTc0bDEuMS0yLjItOS01MHoiLz48cGF0aCBmaWxsPSIjYTNlZGJhIiBkPSJtNTkuMyAyMjguNSA1NS41LTEyOS42TC44IDYxLjd6Ii8+PHBhdGggZmlsbD0iIzgwODdlOCIgZD0ibTE1Ny4xLjMtNDIuMyA5OC42IDYzLjggMjAuOC4zLS44TDE1Ny41IDEuMnoiLz48cGF0aCBmaWxsPSIjMzA0MjZiIiBkPSJtMTc4LjYgMTE5LjcgOS44IDU0LjMgNC41LS4xIDYxLjEtMjYuNSAyLjctMi4zLTMuMi0yLjctNzEuOS0yNC4yeiIvPjxwYXRoIGZpbGw9IiM2Njk5YTEiIGQ9Im0xODguNCAxNzQgMTIuNSA2OS40IDU1LjgtOTguM3pNMTU3LjEuM2wyMS41IDExOS40IDc4LjEgMjUuNHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0MyI+PHBhdGggZmlsbD0iIzc4NzU4YyIgZD0ibTE3OC42IDExOS43LTEuOC0zLjEtNjAuMy0xOS43LTEuNyAyLTIuNi42LTUzLjYgMTI1LjIuNyAzLjhMMTg4LjQgMTc0bDEuMS0yLjItOS01MHoiLz48cGF0aCBmaWxsPSIjYTNlZGJhIiBkPSJtNTkuMyAyMjguNSA1NS41LTEyOS42TC44IDYxLjd6Ii8+PHBhdGggZmlsbD0iIzgwODdlOCIgZD0ibTE1Ny4xLjMtNDIuMyA5OC42IDYzLjggMjAuOC4zLS44TDE1Ny41IDEuMnoiLz48cGF0aCBmaWxsPSIjNDM1Yzk1IiBkPSJtMTc4LjYgMTE5LjcgOS44IDU0LjMgNC41LS4xIDYxLjEtMjYuNSAyLjctMi4zLTMuMi0yLjctNzEuOS0yNC4yeiIvPjxwYXRoIGZpbGw9IiM2Njk5YTEiIGQ9Im0xODguNCAxNzQgMTIuNSA2OS40IDU1LjgtOTguM3pNMTU3LjEuM2wyMS41IDExOS40IDc4LjEgMjUuNHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0MyI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTc4LjYgMTE5LjctMS44LTMuMS02MC4zLTE5LjctMS43IDItMi42LjYtNTMuNiAxMjUuMi43IDMuOEwxODguNCAxNzRsMS4xLTIuMi05LTUweiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTU5LjMgMjI4LjUgNTUuNS0xMjkuNkwuOCA2MS43eiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTE1Ny4xLjMtNDIuMyA5OC42IDYzLjggMjAuOC4zLS44TDE1Ny41IDEuMnoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0xNzguNiAxMTkuNyA5LjggNTQuMyA0LjUtLjEgNjEuMS0yNi41IDIuNy0yLjMtMy4yLTIuNy03MS45LTI0LjJ6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTg4LjQgMTc0IDEyLjUgNjkuNCA1NS44LTk4LjN6TTE1Ny4xLjNsMjEuNSAxMTkuNCA3OC4xIDI1LjR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type HighchartsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Highcharts, brand colour #78758C. */
export function HighchartsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Highcharts", style, ...props }: HighchartsLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default HighchartsLogo;
