// Sourcegraph logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MiI+PHBhdGggZmlsbD0iI2Y5NjMxNiIgZD0ibTc0LjIwMyAzMy42MDIgNTYuOTUyIDIwOC4xOTRjMy44MjcgMTMuOTkxIDE4LjI3IDIyLjIzIDMyLjI1NCAxOC40IDEzLjk5My0zLjgzMyAyMi4yMjQtMTguMjggMTguMzk0LTMyLjI3bC01Ni45NjItMjA4LjJjLTMuODMtMTMuOTg3LTE4LjI3LTIyLjIyOC0zMi4yNTQtMTguMzk0Qzc4LjYwNyA1LjE1NyA3MC4zNzMgMTkuNjA5IDc0LjIwMyAzMy42eiIvPjxwYXRoIGZpbGw9IiNiMjAwZjgiIGQ9Ik0xNzkuNjYyIDMyLjgxMyAzNy4wNDYgMTkzLjg1OGMtOS42MjEgMTAuODYtOC42MTYgMjcuNDY0IDIuMjMzIDM3LjA4NyAxMC44NSA5LjYyIDI3LjQzOCA4LjYxNyAzNy4wNTktMi4yMzhMMjE4Ljk1NCA2Ny42NjVjOS42MjEtMTAuODYgOC42MTYtMjcuNDU5LTIuMjMzLTM3LjA4My0xMC44NTQtOS42My0yNy40NDYtOC42MjQtMzcuMDU5IDIuMjN6Ii8+PHBhdGggZmlsbD0iIzAwYjRmMiIgZD0ibTE4LjA2NSAxMjIuMDU0IDIwMy4zODcgNjcuMjkzYzEzLjc2NSA0LjU1MiAyOC42MTUtMi45MiAzMy4xNjctMTYuNjk2IDQuNTYyLTEzLjc3NC0yLjkxMS0yOC42My0xNi42ODEtMzMuMTg5TDM0LjU1NiA3Mi4xNzVDMjAuNzg2IDY3LjYyIDUuOTQyIDc1LjA5MSAxLjM4NyA4OC44NjdjLTQuNTUgMTMuNzc1IDIuOTI0IDI4LjYzNSAxNi42ODIgMzMuMTg3eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHdpZHRoPSI1MC43MSIgaGVpZ2h0PSI1MS45IiB2aWV3Qm94PSIxLjI5IDEuOCA1MC43MSA1MS45Ij48cGF0aCBkPSJNMzkuMyAxMC4yYy43LS42IDEuNS0xIDIuNC0xLjFhNS4wOCA1LjA4IDAgMCAxIDQuMiA4LjlsLTcuNiA2LjUtNS42LTItMi4xLS43LTMuNS0xLjIgMi44LTIuNCAxLjctMS40ek0xMy45IDQ1LjNjLS43LjYtMS41IDEtMi40IDEuMWE1LjA4IDUuMDggMCAwIDEtNC4yLTguOWw3LjYtNi41IDUuNiAyIDIuMS43TDI2IDM1bC0yLjggMi40LTEuNyAxLjR6bTMuOC0zNy40QTUuMTMgNS4xMyAwIDEgMSAyNy44IDZsMS44IDkuOC00LjUgMy44LTUuNi0yem0xNy44IDM5LjZhNS4xMyA1LjEzIDAgMSAxLTEwLjEgMS45bC0xLjgtOS44IDQuNS0zLjggNS42IDJ6bTE1LjgtMTFjLS42IDEuOC0yLjIgMy0zLjkgMy4zLS45LjItMS44LjEtMi42LS4ybC05LjQtMy4zLTIuMS0uNy0zLjUtMS4yLTIuMS0uNy01LjYtMi0yLjEtLjktMy41LTEuMi0yLjEtLjdMNSAyNS41YTUuMDkgNS4wOSAwIDEgMSAzLjQtOS42bDkuNCAzLjMgMi4xLjcgMy41IDEuMiAyLjEuNyA1LjYgMiAyLjEuNyAzLjUgMS4yIDIuMS43IDkuNCAzLjNjMi43IDEuMiA0LjEgNC4xIDMuMSA2LjgiIHN0eWxlPSJmaWxsOiNmZmYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtNzQuMiAzMy42IDU2Ljk2IDIwOC4yYTI2LjI1IDI2LjI1IDAgMSAwIDUwLjY0LTEzLjg3bC01Ni45Ni0yMDguMkEyNi4yNSAyNi4yNSAwIDEgMCA3NC4yIDMzLjYiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xNzkuNjYgMzIuODEgMzcuMDUgMTkzLjg2YTI2LjMgMjYuMyAwIDAgMCAyLjIzIDM3LjA4IDI2LjI1IDI2LjI1IDAgMCAwIDM3LjA2LTIuMjNMMjE4Ljk1IDY3LjY3YTI2LjMgMjYuMyAwIDAgMC0yLjIzLTM3LjA5IDI2LjI0IDI2LjI0IDAgMCAwLTM3LjA2IDIuMjMiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0xOC4wNyAxMjIuMDUgMjAzLjM4IDY3LjNhMjYuMjYgMjYuMjYgMCAwIDAgMTYuNDktNDkuODhMMzQuNTYgNzIuMTZhMjYuMjggMjYuMjggMCAwIDAtMTYuNDkgNDkuODh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type SourcegraphLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Sourcegraph, brand colour #F96316. */
export function SourcegraphLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Sourcegraph", style, ...props }: SourcegraphLogoProps) {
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

export default SourcegraphLogo;
