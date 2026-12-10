// JWT logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHRpdGxlPkpXVDwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE0Ny4zODYgNjkuMDcxIDE0Ny4xMyAwaC0zOC41MTVsLjI1NyA2OS4wNzEgMTkuMjU3IDI2LjQ0OHpNMTA4Ljg3IDE4Ny40NDJ2NjkuMzI4aDM4LjUxNnYtNjkuMzI4bC0xOS4yNTgtMjYuNDQ3eiIvPjxwYXRoIGZpbGw9IiMwMGYyZTYiIGQ9Im0xNDcuMzg2IDE4Ny40NDIgNDAuNTcgNTUuOTc2IDMxLjA3LTIyLjU5Ni00MC41Ny01NS45NzUtMzEuMDctMTAuMDE1ek0xMDguODcgNjkuMDcxIDY4LjA0NSAxMy4wOTVsLTMxLjA3IDIyLjU5NiA0MC41NyA1NS45NzYgMzEuMzI3IDEwLjAxNHoiLz48cGF0aCBmaWxsPSIjMDBiOWYxIiBkPSJNNzcuNTQ1IDkxLjY2NyAxMS44MSA3MC4zNTUgMCAxMDYuODE2bDY1LjczMyAyMS41NyAzMS4wNy0xMC4yNzJ6bTgxLjY1MyA0Ni43MzMgMTkuMjU3IDI2LjQ0NyA2NS43MzQgMjEuMzExTDI1NiAxNDkuNjk4bC02NS43MzMtMjEuMzEzeiIvPjxwYXRoIGZpbGw9IiNkNjNhZmYiIGQ9Ik0xOTAuMjY3IDEyOC4zODUgMjU2IDEwNi44MTZsLTExLjgxMS0zNi40Ni02NS43MzQgMjEuMzExLTE5LjI1NyAyNi40NDd6bS0xMjQuNTM0IDBMMCAxNDkuNjk3bDExLjgxMSAzNi40NjEgNjUuNzM0LTIxLjMxMSAxOS4yNTctMjYuNDQ4eiIvPjxwYXRoIGZpbGw9IiNmYjAxNWIiIGQ9Im03Ny41NDUgMTY0Ljg0Ny00MC41NyA1NS45NzUgMzEuMDcgMjIuNTk2IDQwLjgyNi01NS45NzZ2LTMyLjYxem0xMDAuOTEtNzMuMTggNDAuNTctNTUuOTc2LTMxLjA3LTIyLjU5Ni00MC41NjkgNTUuOTc2djMyLjYxeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHRpdGxlPkpXVDwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTQ3LjM4NiA2OS4wNzEgMTQ3LjEzIDBoLTM4LjUxNWwuMjU3IDY5LjA3MSAxOS4yNTcgMjYuNDQ4ek0xMDguODcgMTg3LjQ0MnY2OS4zMjhoMzguNTE2di02OS4zMjhsLTE5LjI1OC0yNi40NDd6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTQ3LjM4NiAxODcuNDQyIDQwLjU3IDU1Ljk3NiAzMS4wNy0yMi41OTYtNDAuNTctNTUuOTc1LTMxLjA3LTEwLjAxNXpNMTA4Ljg3IDY5LjA3MSA2OC4wNDUgMTMuMDk1bC0zMS4wNyAyMi41OTYgNDAuNTcgNTUuOTc2IDMxLjMyNyAxMC4wMTR6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNzcuNTQ1IDkxLjY2NyAxMS44MSA3MC4zNTUgMCAxMDYuODE2bDY1LjczMyAyMS41NyAzMS4wNy0xMC4yNzJ6bTgxLjY1MyA0Ni43MzMgMTkuMjU3IDI2LjQ0NyA2NS43MzQgMjEuMzExTDI1NiAxNDkuNjk4bC02NS43MzMtMjEuMzEzeiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTE5MC4yNjcgMTI4LjM4NSAyNTYgMTA2LjgxNmwtMTEuODExLTM2LjQ2LTY1LjczNCAyMS4zMTEtMTkuMjU3IDI2LjQ0N3ptLTEyNC41MzQgMEwwIDE0OS42OTdsMTEuODExIDM2LjQ2MSA2NS43MzQtMjEuMzExIDE5LjI1Ny0yNi40NDh6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtNzcuNTQ1IDE2NC44NDctNDAuNTcgNTUuOTc1IDMxLjA3IDIyLjU5NiA0MC44MjYtNTUuOTc2di0zMi42MXptMTAwLjkxLTczLjE4IDQwLjU3LTU1Ljk3Ni0zMS4wNy0yMi41OTYtNDAuNTY5IDU1Ljk3NnYzMi42MXoiLz48L3N2Zz4K\") center / contain no-repeat";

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
