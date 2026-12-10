// Render logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE4LjI2My4wMDdjLTMuMTIxLS4xNDctNS43NDQgMi4xMDktNi4xOTIgNS4wODItLjAxOC4xMzgtLjA0NS4yNzItLjA2Ny40MDUtLjY5NiAzLjcwMy0zLjkzNiA2LjUwNy03LjgyNyA2LjUwN2E3LjkgNy45IDAgMCAxLTMuODI1LS45NzkuMjAyLjIwMiAwIDAgMC0uMzAyLjE3OFYyNEgxMnYtOC45OTljMC0xLjY1NiAxLjMzOC0zIDIuOTg3LTNoMi45ODhjMy4zODIgMCA2LjEwMy0yLjgxNyA1Ljk3LTYuMjQ0LS4xMi0zLjA4NC0yLjYxLTUuNjAzLTUuNjgyLTUuNzUiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE4LjI2My4wMDdjLTMuMTIxLS4xNDctNS43NDQgMi4xMDktNi4xOTIgNS4wODItLjAxOC4xMzgtLjA0NS4yNzItLjA2Ny40MDUtLjY5NiAzLjcwMy0zLjkzNiA2LjUwNy03LjgyNyA2LjUwN2E3LjkgNy45IDAgMCAxLTMuODI1LS45NzkuMjAyLjIwMiAwIDAgMC0uMzAyLjE3OFYyNEgxMnYtOC45OTljMC0xLjY1NiAxLjMzOC0zIDIuOTg3LTNoMi45ODhjMy4zODIgMCA2LjEwMy0yLjgxNyA1Ljk3LTYuMjQ0LS4xMi0zLjA4NC0yLjYxLTUuNjAzLTUuNjgyLTUuNzUiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguMjYzLjAwN2MtMy4xMjEtLjE0Ny01Ljc0NCAyLjEwOS02LjE5MiA1LjA4Mi0uMDE4LjEzOC0uMDQ1LjI3Mi0uMDY3LjQwNS0uNjk2IDMuNzAzLTMuOTM2IDYuNTA3LTcuODI3IDYuNTA3YTcuOSA3LjkgMCAwIDEtMy44MjUtLjk3OS4yMDIuMjAyIDAgMCAwLS4zMDIuMTc4VjI0SDEydi04Ljk5OWMwLTEuNjU2IDEuMzM4LTMgMi45ODctM2gyLjk4OGMzLjM4MiAwIDYuMTAzLTIuODE3IDUuOTctNi4yNDQtLjEyLTMuMDg0LTIuNjEtNS42MDMtNS42ODItNS43NSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type RenderLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Render, brand colour #000000. */
export function RenderLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Render", style, ...props }: RenderLogoProps) {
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

export default RenderLogo;
