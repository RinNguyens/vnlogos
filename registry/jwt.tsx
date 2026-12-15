// JWT logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHRpdGxlPkpXVDwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE0Ny40IDY5IDE0NyAwaC0zOC41bC4zIDY5TDEyOCA5NS42em0tMzguNSAxMTguNHY2OS40aDM4LjV2LTY5LjRMMTI4IDE2MXoiLz48cGF0aCBmaWxsPSIjMDBmMmU2IiBkPSJtMTQ3LjQgMTg3LjQgNDAuNiA1NiAzMS0yMi42LTQwLjUtNTYtMzEuMS0xMHpNMTA4LjkgNjkuMSA2OCAxMyAzNyAzNS43bDQwLjUgNTYgMzEuNCAxMHoiLz48cGF0aCBmaWxsPSIjMDBiOWYxIiBkPSJNNzcuNSA5MS43IDExLjggNzAuNCAwIDEwNi44bDY1LjcgMjEuNkw5Ni44IDExOHptODEuNyA0Ni43IDE5LjMgMjYuNCA2NS43IDIxLjQgMTEuOC0zNi41LTY1LjctMjEuM3oiLz48cGF0aCBmaWxsPSIjZDYzYWZmIiBkPSJtMTkwLjMgMTI4LjQgNjUuNy0yMS42LTExLjgtMzYuNC02NS43IDIxLjMtMTkuMyAyNi40em0tMTI0LjYgMEwwIDE0OS43bDExLjggMzYuNSA2NS43LTIxLjQgMTkuMy0yNi40eiIvPjxwYXRoIGZpbGw9IiNmYjAxNWIiIGQ9Im03Ny41IDE2NC44LTQwLjUgNTYgMzEgMjIuNiA0MC45LTU2di0zMi42em0xMDEtNzMuMSA0MC41LTU2TDE4OCAxM2wtNDAuNiA1NnYzMi42eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHRpdGxlPkpXVDwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTQ3LjQgNjkgMTQ3IDBoLTM4LjVsLjMgNjlMMTI4IDk1LjZ6bS0zOC41IDExOC40djY5LjRoMzguNXYtNjkuNEwxMjggMTYxeiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTE0Ny40IDE4Ny40IDQwLjYgNTYgMzEtMjIuNi00MC41LTU2LTMxLjEtMTB6TTEwOC45IDY5LjEgNjggMTMgMzcgMzUuN2w0MC41IDU2IDMxLjQgMTB6TTc3LjUgOTEuNyAxMS44IDcwLjQgMCAxMDYuOGw2NS43IDIxLjZMOTYuOCAxMTh6bTgxLjcgNDYuNyAxOS4zIDI2LjQgNjUuNyAyMS40IDExLjgtMzYuNS02NS43LTIxLjN6bTMxLjEtMTAgNjUuNy0yMS42LTExLjgtMzYuNC02NS43IDIxLjMtMTkuMyAyNi40em0tMTI0LjYgMEwwIDE0OS43bDExLjggMzYuNSA2NS43LTIxLjQgMTkuMy0yNi40eiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTc3LjUgMTY0LjgtNDAuNSA1NiAzMSAyMi42IDQwLjktNTZ2LTMyLjZ6bTEwMS03My4xIDQwLjUtNTZMMTg4IDEzbC00MC42IDU2djMyLjZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type JwtLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** JWT, brand colour #00F2E6. */
export function JwtLogo({ size = 48, variant = "icon", color = "currentColor", alt = "JWT", style, ...props }: JwtLogoProps) {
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

export default JwtLogo;
