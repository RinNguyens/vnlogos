// GrowthBook logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MiI+PHRpdGxlPkdyb3d0aEJvb2s8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMjlkZDEiIGQ9Ik04My42NTUgOTYuOTc1IDI1NiAwcy0xNi4yNDggMTQuMjkzLTE1LjUzNCA0NS4yMzJDMjQxLjIyOCA3OC4yMDUgMjU2IDkwLjQ2NiAyNTYgOTAuNDY2bC0yMC4yNTItOS4yMjctMTU4LjUzNyA2Mi4wNjNzLTMuODQ5LTEwLjc4NS0zLjkxMi0xOC45MTNjLS4xNjMtMjAuMDU0IDEwLjM1Ni0yNy40MTQgMTAuMzU2LTI3LjQxNCIvPjxwYXRoIGZpbGw9IiMwMDQ3YmQiIGQ9Im00Ni45OSAxNjAuMzcxIDE4OC4zLTY4Ljg3OXMtMTYuMjQ5IDE0LjI5My0xNS41MzQgNDUuMjM0Yy43NjIgMzIuOTcyIDE1LjUzMyA0NS4yMzIgMTUuNTMzIDQ1LjIzMmwtMjYuMzA3LTEwLjEyNy0xNjkuMDEgMzMuMjdzLTMuMjc3LTkuOTQtMy4zMzktMTcuMzE2Yy0uMTYtMjAuMDU1IDEwLjM1OC0yNy40MTQgMTAuMzU4LTI3LjQxNCIvPjxwYXRoIGZpbGw9IiM0ODE3YTEiIGQ9Im0xMC4zNTcgMjE2LjIyOSAxOTguNjc0LTM1LjY0cy0xNi4yNDggMTQuMjkyLTE1LjUzNCA0NS4yMzJjLjc2MiAzMi45NzIgMTUuNTM0IDQ1LjIzMyAxNS41MzQgNDUuMjMzSDExLjg0Uy4xNzUgMjYzLjk2OCAwIDI0Mi42MTRjLS4xNi0yMC4wNTYgMTAuMzU3LTI2LjM4NSAxMC4zNTctMjYuMzg1Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MiI+PHRpdGxlPkdyb3d0aEJvb2s8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMjlkZDEiIGQ9Ik04My42NTUgOTYuOTc1IDI1NiAwcy0xNi4yNDggMTQuMjkzLTE1LjUzNCA0NS4yMzJDMjQxLjIyOCA3OC4yMDUgMjU2IDkwLjQ2NiAyNTYgOTAuNDY2bC0yMC4yNTItOS4yMjctMTU4LjUzNyA2Mi4wNjNzLTMuODQ5LTEwLjc4NS0zLjkxMi0xOC45MTNjLS4xNjMtMjAuMDU0IDEwLjM1Ni0yNy40MTQgMTAuMzU2LTI3LjQxNCIvPjxwYXRoIGZpbGw9IiMwMDUyZGMiIGQ9Im00Ni45OSAxNjAuMzcxIDE4OC4zLTY4Ljg3OXMtMTYuMjQ5IDE0LjI5My0xNS41MzQgNDUuMjM0Yy43NjIgMzIuOTcyIDE1LjUzMyA0NS4yMzIgMTUuNTMzIDQ1LjIzMmwtMjYuMzA3LTEwLjEyNy0xNjkuMDEgMzMuMjdzLTMuMjc3LTkuOTQtMy4zMzktMTcuMzE2Yy0uMTYtMjAuMDU1IDEwLjM1OC0yNy40MTQgMTAuMzU4LTI3LjQxNCIvPjxwYXRoIGZpbGw9IiM3MDMyZTIiIGQ9Im0xMC4zNTcgMjE2LjIyOSAxOTguNjc0LTM1LjY0cy0xNi4yNDggMTQuMjkyLTE1LjUzNCA0NS4yMzJjLjc2MiAzMi45NzIgMTUuNTM0IDQ1LjIzMyAxNS41MzQgNDUuMjMzSDExLjg0Uy4xNzUgMjYzLjk2OCAwIDI0Mi42MTRjLS4xNi0yMC4wNTYgMTAuMzU3LTI2LjM4NSAxMC4zNTctMjYuMzg1Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MiI+PHRpdGxlPkdyb3d0aEJvb2s8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTgzLjY1NSA5Ni45NzUgMjU2IDBzLTE2LjI0OCAxNC4yOTMtMTUuNTM0IDQ1LjIzMkMyNDEuMjI4IDc4LjIwNSAyNTYgOTAuNDY2IDI1NiA5MC40NjZsLTIwLjI1Mi05LjIyNy0xNTguNTM3IDYyLjA2M3MtMy44NDktMTAuNzg1LTMuOTEyLTE4LjkxM2MtLjE2My0yMC4wNTQgMTAuMzU2LTI3LjQxNCAxMC4zNTYtMjcuNDE0Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtNDYuOTkgMTYwLjM3MSAxODguMy02OC44NzlzLTE2LjI0OSAxNC4yOTMtMTUuNTM0IDQ1LjIzNGMuNzYyIDMyLjk3MiAxNS41MzMgNDUuMjMyIDE1LjUzMyA0NS4yMzJsLTI2LjMwNy0xMC4xMjctMTY5LjAxIDMzLjI3cy0zLjI3Ny05Ljk0LTMuMzM5LTE3LjMxNmMtLjE2LTIwLjA1NSAxMC4zNTgtMjcuNDE0IDEwLjM1OC0yNy40MTQiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0xMC4zNTcgMjE2LjIyOSAxOTguNjc0LTM1LjY0cy0xNi4yNDggMTQuMjkyLTE1LjUzNCA0NS4yMzJjLjc2MiAzMi45NzIgMTUuNTM0IDQ1LjIzMyAxNS41MzQgNDUuMjMzSDExLjg0Uy4xNzUgMjYzLjk2OCAwIDI0Mi42MTRjLS4xNi0yMC4wNTYgMTAuMzU3LTI2LjM4NSAxMC4zNTctMjYuMzg1Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GrowthBookLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** GrowthBook, brand colour #029DD1. */
export function GrowthBookLogo({ size = 48, variant = "icon", color = "currentColor", alt = "GrowthBook", style, ...props }: GrowthBookLogoProps) {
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

export default GrowthBookLogo;
