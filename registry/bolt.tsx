// Bolt logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyNiI+PHRpdGxlPkJvbHQ8L3RpdGxlPjxwYXRoIGQ9Im0xNDYuOTEzIDAtMjEuOTAyIDk4Ljc4YzE3LjY5LTE5LjMzNSAzNC4xMTctMjYuNDgxIDU1LjE3NS0yNi40ODEgNDUuNDkgMCA3NS44MTQgMjkuODQ0IDc1LjgxNCA4NC40ODkgMCA1Ni4zMjUtMzQuOTU4IDEyOC42MjUtMTA3LjQwMiAxMjguNjI1LTIzLjE2NiAwLTQ1LjkxLTguNDA3LTU4Ljk2Ni0yNi40ODFsLTQuNjA2IDIxLjMxNkwwIDMyNS4zMjhsOS4xNzktNDUuMDhMNzEuMDk5IDB6bS0yLjk0OCAxMzkuMTM0Yy0xMS43OTQgMC0yMS45MDIgNS4wNDMtMzAuNzQ3IDEzLjg3MmwtMTEuNzkzIDUxLjdjOC4wMDIgOC44MjggMjAuMjE3IDEzLjg3MyAzMy42OTUgMTMuODczIDI0LjAwOCAwIDQyLjU0LTE5Ljc1NyA0Mi41NC00NS44MTcgMC0yMC4xNzctMTUuNTg0LTMzLjYyOC0zMy42OTUtMzMuNjI4Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyNiI+PHRpdGxlPkJvbHQ8L3RpdGxlPjxwYXRoIGQ9Im0xNDYuOTEzIDAtMjEuOTAyIDk4Ljc4YzE3LjY5LTE5LjMzNSAzNC4xMTctMjYuNDgxIDU1LjE3NS0yNi40ODEgNDUuNDkgMCA3NS44MTQgMjkuODQ0IDc1LjgxNCA4NC40ODkgMCA1Ni4zMjUtMzQuOTU4IDEyOC42MjUtMTA3LjQwMiAxMjguNjI1LTIzLjE2NiAwLTQ1LjkxLTguNDA3LTU4Ljk2Ni0yNi40ODFsLTQuNjA2IDIxLjMxNkwwIDMyNS4zMjhsOS4xNzktNDUuMDhMNzEuMDk5IDB6bS0yLjk0OCAxMzkuMTM0Yy0xMS43OTQgMC0yMS45MDIgNS4wNDMtMzAuNzQ3IDEzLjg3MmwtMTEuNzkzIDUxLjdjOC4wMDIgOC44MjggMjAuMjE3IDEzLjg3MyAzMy42OTUgMTMuODczIDI0LjAwOCAwIDQyLjU0LTE5Ljc1NyA0Mi41NC00NS44MTcgMC0yMC4xNzctMTUuNTg0LTMzLjYyOC0zMy42OTUtMzMuNjI4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyBmaWxsPSJjdXJyZW50Q29sb3IiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMzI2Ij48dGl0bGU+Qm9sdDwvdGl0bGU+PHBhdGggZD0ibTE0Ni45MTMgMC0yMS45MDIgOTguNzhjMTcuNjktMTkuMzM1IDM0LjExNy0yNi40ODEgNTUuMTc1LTI2LjQ4MSA0NS40OSAwIDc1LjgxNCAyOS44NDQgNzUuODE0IDg0LjQ4OSAwIDU2LjMyNS0zNC45NTggMTI4LjYyNS0xMDcuNDAyIDEyOC42MjUtMjMuMTY2IDAtNDUuOTEtOC40MDctNTguOTY2LTI2LjQ4MWwtNC42MDYgMjEuMzE2TDAgMzI1LjMyOGw5LjE3OS00NS4wOEw3MS4wOTkgMHptLTIuOTQ4IDEzOS4xMzRjLTExLjc5NCAwLTIxLjkwMiA1LjA0My0zMC43NDcgMTMuODcybC0xMS43OTMgNTEuN2M4LjAwMiA4LjgyOCAyMC4yMTcgMTMuODczIDMzLjY5NSAxMy44NzMgMjQuMDA4IDAgNDIuNTQtMTkuNzU3IDQyLjU0LTQ1LjgxNyAwLTIwLjE3Ny0xNS41ODQtMzMuNjI4LTMzLjY5NS0zMy42MjgiLz48L3N2Zz4K\") center / contain no-repeat";

export type BoltLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bolt. */
export function BoltLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bolt", style, ...props }: BoltLogoProps) {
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

export default BoltLogo;
