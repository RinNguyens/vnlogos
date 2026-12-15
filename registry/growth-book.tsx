// GrowthBook logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MiI+PHRpdGxlPkdyb3d0aEJvb2s8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMjlkZDEiIGQ9Ik04My42NiA5Ni45OCAyNTYgMHMtMTYuMjUgMTQuMy0xNS41MyA0NS4yM0MyNDEuMjMgNzguMjEgMjU2IDkwLjQ3IDI1NiA5MC40N2wtMjAuMjUtOS4yM0w3Ny4yIDE0My4zcy0zLjg1LTEwLjc4LTMuOTEtMTguOTFjLS4xNi0yMC4wNiAxMC4zNS0yNy40MiAxMC4zNS0yNy40MiIvPjxwYXRoIGZpbGw9IiMwMDQ3YmQiIGQ9Im00Ni45OSAxNjAuMzcgMTg4LjMtNjguODhzLTE2LjI1IDE0LjMtMTUuNTMgNDUuMjRjLjc2IDMyLjk3IDE1LjUzIDQ1LjIzIDE1LjUzIDQ1LjIzbC0yNi4zLTEwLjEzTDM5Ljk2IDIwNS4xcy0zLjI3LTkuOTQtMy4zNC0xNy4zMUMzNi40NyAxNjcuNzMgNDcgMTYwLjM3IDQ3IDE2MC4zNyIvPjxwYXRoIGZpbGw9IiM0ODE3YTEiIGQ9Im0xMC4zNiAyMTYuMjMgMTk4LjY3LTM1LjY0cy0xNi4yNSAxNC4zLTE1LjUzIDQ1LjIzYy43NiAzMi45NyAxNS41MyA0NS4yMyAxNS41MyA0NS4yM0gxMS44NFMuMTggMjYzLjk3IDAgMjQyLjYxYy0uMTYtMjAuMDUgMTAuMzYtMjYuMzggMTAuMzYtMjYuMzgiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MiI+PHRpdGxlPkdyb3d0aEJvb2s8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMjlkZDEiIGQ9Ik04My42NiA5Ni45OCAyNTYgMHMtMTYuMjUgMTQuMy0xNS41MyA0NS4yM0MyNDEuMjMgNzguMjEgMjU2IDkwLjQ3IDI1NiA5MC40N2wtMjAuMjUtOS4yM0w3Ny4yIDE0My4zcy0zLjg1LTEwLjc4LTMuOTEtMTguOTFjLS4xNi0yMC4wNiAxMC4zNS0yNy40MiAxMC4zNS0yNy40MiIvPjxwYXRoIGZpbGw9IiMwMDUyZGMiIGQ9Im00Ni45OSAxNjAuMzcgMTg4LjMtNjguODhzLTE2LjI1IDE0LjMtMTUuNTMgNDUuMjRjLjc2IDMyLjk3IDE1LjUzIDQ1LjIzIDE1LjUzIDQ1LjIzbC0yNi4zLTEwLjEzTDM5Ljk2IDIwNS4xcy0zLjI3LTkuOTQtMy4zNC0xNy4zMUMzNi40NyAxNjcuNzMgNDcgMTYwLjM3IDQ3IDE2MC4zNyIvPjxwYXRoIGZpbGw9IiM3MDMyZTIiIGQ9Im0xMC4zNiAyMTYuMjMgMTk4LjY3LTM1LjY0cy0xNi4yNSAxNC4zLTE1LjUzIDQ1LjIzYy43NiAzMi45NyAxNS41MyA0NS4yMyAxNS41MyA0NS4yM0gxMS44NFMuMTggMjYzLjk3IDAgMjQyLjYxYy0uMTYtMjAuMDUgMTAuMzYtMjYuMzggMTAuMzYtMjYuMzgiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MiI+PHRpdGxlPkdyb3d0aEJvb2s8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTgzLjY2IDk2Ljk4IDI1NiAwcy0xNi4yNSAxNC4zLTE1LjUzIDQ1LjIzQzI0MS4yMyA3OC4yMSAyNTYgOTAuNDcgMjU2IDkwLjQ3bC0yMC4yNS05LjIzTDc3LjIgMTQzLjNzLTMuODUtMTAuNzgtMy45MS0xOC45MWMtLjE2LTIwLjA2IDEwLjM1LTI3LjQyIDEwLjM1LTI3LjQyIi8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtNDYuOTkgMTYwLjM3IDE4OC4zLTY4Ljg4cy0xNi4yNSAxNC4zLTE1LjUzIDQ1LjI0Yy43NiAzMi45NyAxNS41MyA0NS4yMyAxNS41MyA0NS4yM2wtMjYuMy0xMC4xM0wzOS45NiAyMDUuMXMtMy4yNy05Ljk0LTMuMzQtMTcuMzFDMzYuNDcgMTY3LjczIDQ3IDE2MC4zNyA0NyAxNjAuMzciLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0xMC4zNiAyMTYuMjMgMTk4LjY3LTM1LjY0cy0xNi4yNSAxNC4zLTE1LjUzIDQ1LjIzYy43NiAzMi45NyAxNS41MyA0NS4yMyAxNS41MyA0NS4yM0gxMS44NFMuMTggMjYzLjk3IDAgMjQyLjYxYy0uMTYtMjAuMDUgMTAuMzYtMjYuMzggMTAuMzYtMjYuMzgiLz48L3N2Zz4K\") center / contain no-repeat";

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
