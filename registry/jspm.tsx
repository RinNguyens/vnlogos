// JSPM logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5OCI+PHBhdGggZmlsbD0iI2ZlZWE1ZiIgZD0ibTIxMC43NCA3NC44NjUtODIuODU3IDQ3Ljg3N0w0NC45NiA3NC44OGw4Mi45MTUtNDcuODg2eiIvPjxwYXRoIGZpbGw9IiNlMGNjNDEiIGQ9Im0xMDQuMjUgMjU4LjI0LTgyLjI0LTQ3LjQ2NXYtOTUuNjUzbDgyLjI0IDQ3LjQ0N3oiLz48cGF0aCBmaWxsPSIjZWZkYjUwIiBkPSJtMTUwLjA1IDE2MS42NDkgODQuODU0LTQ4Ljk4OHY5OS4xODZsLTg0Ljg1MyA0OC45NzF6Ii8+PHBhdGggZmlsbD0iI2MzYzJjMiIgZD0ibTUwLjQzNSA3NC44NzkgNzcuNDQ2IDQ0LjcgNzcuMzg0LTQ0LjcxNC03Ny4zOTMtNDQuNzA4ek0xMjcuNjU4IDBsMTI4LjMzIDc0LjY5OS02MS4yMzkgNDguMDQzLTY3Ljc2NCAyNS45MDQtNjMuNTY1LTIwLjc2MkwwIDc0LjY5eiIvPjxwYXRoIGZpbGw9IiNiM2IzYjMiIGQ9Im0xNTQuMjQgMjUzLjUwNSA3Ni40NzYtNDQuMTM3di04OS4zOTRsLTc2LjQ3NyA0NC4xNTJ6bS0yNy4zMTEtMTA0Ljg1OSAxMjkuMDU5LTczLjc3OHYxNDkuMzM3bC0xMjkuMDYgNzMuNzA3LTYuNTQ2LTczLjcwN3oiLz48cGF0aCBmaWxsPSIjYTVhNWE0IiBkPSJtMTAxLjU1OSAxNjQuMTQ3LTc2Ljg1Ny00NC4zNDJ2ODkuMzkzbDc2Ljg1NyA0NC4zNTh6TTAgNzQuODY3bDEyNi45ODUgNzMuNzgtLjA1NiAxNDkuMjY0TDAgMjI0Ljc3eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5OCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMjEwLjc0IDc0Ljg2NS04Mi44NTcgNDcuODc3TDQ0Ljk2IDc0Ljg4bDgyLjkxNS00Ny44ODZ6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTA0LjI1IDI1OC4yNC04Mi4yNC00Ny40NjV2LTk1LjY1M2w4Mi4yNCA0Ny40NDd6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTUwLjA1IDE2MS42NDkgODQuODU0LTQ4Ljk4OHY5OS4xODZsLTg0Ljg1MyA0OC45NzF6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtNTAuNDM1IDc0Ljg3OSA3Ny40NDYgNDQuNyA3Ny4zODQtNDQuNzE0LTc3LjM5My00NC43MDh6TTEyNy42NTggMGwxMjguMzMgNzQuNjk5LTYxLjIzOSA0OC4wNDMtNjcuNzY0IDI1LjkwNC02My41NjUtMjAuNzYyTDAgNzQuNjl6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTU0LjI0IDI1My41MDUgNzYuNDc2LTQ0LjEzN3YtODkuMzk0bC03Ni40NzcgNDQuMTUyem0tMjcuMzExLTEwNC44NTkgMTI5LjA1OS03My43Nzh2MTQ5LjMzN2wtMTI5LjA2IDczLjcwNy02LjU0Ni03My43MDd6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTAxLjU1OSAxNjQuMTQ3LTc2Ljg1Ny00NC4zNDJ2ODkuMzkzbDc2Ljg1NyA0NC4zNTh6TTAgNzQuODY3bDEyNi45ODUgNzMuNzgtLjA1NiAxNDkuMjY0TDAgMjI0Ljc3eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type JspmLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** JSPM, brand colour #FEEA5F. */
export function JspmLogo({ size = 48, variant = "icon", color = "currentColor", alt = "JSPM", style, ...props }: JspmLogoProps) {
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

export default JspmLogo;
