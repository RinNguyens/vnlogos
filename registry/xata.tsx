// Xata logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MCI+PHRpdGxlPnhhdGE8L3RpdGxlPjxwYXRoIGZpbGw9IiMwNmQ2YTAiIGQ9Ik0yMTYuNTE0IDI1OS4zMTdjMTcuOTU3LTE3LjkxNiAyOS45NzItNDAuMzE3IDMzLjQtNjIuMjc0IDMuNDMtMjEuOTU5LTIuMDA3LTQxLjY3Ni0xNS4xMTUtNTQuODE0bC02Ny43MDggNjcuNTV6Ii8+PHBhdGggZmlsbD0iI2ZmYmUwYiIgZD0iTTM5LjQ4NyAyNTkuNzA0QzIxLjUzIDI0MS43ODggOS41MTUgMjE5LjM4OCA2LjA4NiAxOTcuNDI5czIuMDA4LTQxLjY3NSAxNS4xMTYtNTQuODE0bDY3LjcwOCA2Ny41NXoiLz48cGF0aCBmaWxsPSIjZmYwMDc1IiBkPSJNMCA2OC4wNDlhOTUuNjQgOTUuNjQgMCAwIDAgMjguMDkyIDY3LjU5NmwuMDAxLS4wMDIgNjcuNyA2Ny41NDFhOTUuNjQzIDk1LjY0MyAwIDAgMC0uMTU5LTEzNS4yNThsLS4wMDEuMDAyLTY3LjctNjcuNTRBOTUuNjQgOTUuNjQgMCAwIDAgMCA2OC4wNDgiLz48cGF0aCBmaWxsPSIjMDA3NmZmIiBkPSJNMjU2IDY3LjY2MWE5NS42NCA5NS42NCAwIDAgMS0yOC4wOTIgNjcuNTk3bC0uMDAyLS4wMDMtNjcuNjk5IDY3LjU0MWE5NS42NDUgOTUuNjQ1IDAgMCAxIC4xNTgtMTM1LjI1N2wuMDAyLjAwMUwyMjguMDY3IDBBOTUuNjQgOTUuNjQgMCAwIDEgMjU2IDY3LjY2MSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MCI+PHRpdGxlPnhhdGE8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTIxNi41MTQgMjU5LjMxN2MxNy45NTctMTcuOTE2IDI5Ljk3Mi00MC4zMTcgMzMuNC02Mi4yNzQgMy40My0yMS45NTktMi4wMDctNDEuNjc2LTE1LjExNS01NC44MTRsLTY3LjcwOCA2Ny41NXoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0zOS40ODcgMjU5LjcwNEMyMS41MyAyNDEuNzg4IDkuNTE1IDIxOS4zODggNi4wODYgMTk3LjQyOXMyLjAwOC00MS42NzUgMTUuMTE2LTU0LjgxNGw2Ny43MDggNjcuNTV6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMCA2OC4wNDlhOTUuNjQgOTUuNjQgMCAwIDAgMjguMDkyIDY3LjU5NmwuMDAxLS4wMDIgNjcuNyA2Ny41NDFhOTUuNjQzIDk1LjY0MyAwIDAgMC0uMTU5LTEzNS4yNThsLS4wMDEuMDAyLTY3LjctNjcuNTRBOTUuNjQgOTUuNjQgMCAwIDAgMCA2OC4wNDgiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0yNTYgNjcuNjYxYTk1LjY0IDk1LjY0IDAgMCAxLTI4LjA5MiA2Ny41OTdsLS4wMDItLjAwMy02Ny42OTkgNjcuNTQxYTk1LjY0NSA5NS42NDUgMCAwIDEgLjE1OC0xMzUuMjU3bC4wMDIuMDAxTDIyOC4wNjcgMEE5NS42NCA5NS42NCAwIDAgMSAyNTYgNjcuNjYxIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type XataLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Xata, brand colour #06D6A0. */
export function XataLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Xata", style, ...props }: XataLogoProps) {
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

export default XataLogo;
