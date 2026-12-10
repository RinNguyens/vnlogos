// Sourcegraph logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MiI+PHBhdGggZmlsbD0iI2Y5NjMxNiIgZD0ibTc0LjIwMyAzMy42MDIgNTYuOTUyIDIwOC4xOTRjMy44MjcgMTMuOTkxIDE4LjI3IDIyLjIzIDMyLjI1NCAxOC40IDEzLjk5My0zLjgzMyAyMi4yMjQtMTguMjggMTguMzk0LTMyLjI3bC01Ni45NjItMjA4LjJjLTMuODMtMTMuOTg3LTE4LjI3LTIyLjIyOC0zMi4yNTQtMTguMzk0Qzc4LjYwNyA1LjE1NyA3MC4zNzMgMTkuNjA5IDc0LjIwMyAzMy42eiIvPjxwYXRoIGZpbGw9IiNiMjAwZjgiIGQ9Ik0xNzkuNjYyIDMyLjgxMyAzNy4wNDYgMTkzLjg1OGMtOS42MjEgMTAuODYtOC42MTYgMjcuNDY0IDIuMjMzIDM3LjA4NyAxMC44NSA5LjYyIDI3LjQzOCA4LjYxNyAzNy4wNTktMi4yMzhMMjE4Ljk1NCA2Ny42NjVjOS42MjEtMTAuODYgOC42MTYtMjcuNDU5LTIuMjMzLTM3LjA4My0xMC44NTQtOS42My0yNy40NDYtOC42MjQtMzcuMDU5IDIuMjN6Ii8+PHBhdGggZmlsbD0iIzAwYjRmMiIgZD0ibTE4LjA2NSAxMjIuMDU0IDIwMy4zODcgNjcuMjkzYzEzLjc2NSA0LjU1MiAyOC42MTUtMi45MiAzMy4xNjctMTYuNjk2IDQuNTYyLTEzLjc3NC0yLjkxMS0yOC42My0xNi42ODEtMzMuMTg5TDM0LjU1NiA3Mi4xNzVDMjAuNzg2IDY3LjYyIDUuOTQyIDc1LjA5MSAxLjM4NyA4OC44NjdjLTQuNTUgMTMuNzc1IDIuOTI0IDI4LjYzNSAxNi42ODIgMzMuMTg3eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtNzQuMjAzIDMzLjYwMiA1Ni45NTIgMjA4LjE5NGMzLjgyNyAxMy45OTEgMTguMjcgMjIuMjMgMzIuMjU0IDE4LjQgMTMuOTkzLTMuODMzIDIyLjIyNC0xOC4yOCAxOC4zOTQtMzIuMjdsLTU2Ljk2Mi0yMDguMmMtMy44My0xMy45ODctMTguMjctMjIuMjI4LTMyLjI1NC0xOC4zOTRDNzguNjA3IDUuMTU3IDcwLjM3MyAxOS42MDkgNzQuMjAzIDMzLjZ6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTc5LjY2MiAzMi44MTMgMzcuMDQ2IDE5My44NThjLTkuNjIxIDEwLjg2LTguNjE2IDI3LjQ2NCAyLjIzMyAzNy4wODcgMTAuODUgOS42MiAyNy40MzggOC42MTcgMzcuMDU5LTIuMjM4TDIxOC45NTQgNjcuNjY1YzkuNjIxLTEwLjg2IDguNjE2LTI3LjQ1OS0yLjIzMy0zNy4wODMtMTAuODU0LTkuNjMtMjcuNDQ2LTguNjI0LTM3LjA1OSAyLjIzeiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTE4LjA2NSAxMjIuMDU0IDIwMy4zODcgNjcuMjkzYzEzLjc2NSA0LjU1MiAyOC42MTUtMi45MiAzMy4xNjctMTYuNjk2IDQuNTYyLTEzLjc3NC0yLjkxMS0yOC42My0xNi42ODEtMzMuMTg5TDM0LjU1NiA3Mi4xNzVDMjAuNzg2IDY3LjYyIDUuOTQyIDc1LjA5MSAxLjM4NyA4OC44NjdjLTQuNTUgMTMuNzc1IDIuOTI0IDI4LjYzNSAxNi42ODIgMzMuMTg3eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SourcegraphLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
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

export default SourcegraphLogo;
