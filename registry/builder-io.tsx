// Builder logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MyI+PHRpdGxlPkJ1aWxkZXI8L3RpdGxlPjxwYXRoIGZpbGw9IiMxOGI0ZjQiIGQ9Ik0yNTYgODIuMzJhODIuMTcgODIuMTcgMCAwIDEtMzAuNTQ4IDY0LjAzMkw1LjgwMiAyMS42MjJhMTIgMTIgMCAwIDEtMi4zMi0xLjcyNkExMS42MyAxMS42MyAwIDAgMSAwIDExLjYxMyAxMS42MSAxMS42MSAwIDAgMSAxMS42MDggMEgxNzMuNzJhODIuMjUgODIuMjUgMCAwIDEgNTguMTgyIDI0LjExMkE4Mi4zMyA4Mi4zMyAwIDAgMSAyNTYgODIuMzIiLz48cGF0aCBmaWxsPSIjZmQ2YjNjIiBkPSJNMjU2IDIxMC4zOGE4Mi4zIDgyLjMgMCAwIDEtNi4yNTYgMzEuNTA4IDgyLjMgODIuMyAwIDAgMS0xNy44MzUgMjYuNzE2IDgyLjMgODIuMyAwIDAgMS01OC4xOSAyNC4xMTdIMTEuNjFhMTEuNiAxMS42IDAgMCAxLTYuNDMyLTIuMDI3IDExLjYgMTEuNiAwIDAgMS00LjIxNi01LjI2IDExLjYgMTEuNiAwIDAgMS0uNTg1LTYuNzIgMTEuNiAxMS42IDAgMCAxIDMuMjQyLTUuOTExIDExLjMgMTEuMyAwIDAgMSAyLjE4NC0xLjcwNGw4Ni40NDQtNDkuMDg1IDEzMy4xODktNzUuNjQ1QTgyLjIzIDgyLjIzIDAgMCAxIDI1NiAyMTAuMzgiLz48cGF0aCBmaWxsPSIjYTk3ZmYyIiBkPSJNMjI1LjQ1MiAxNDYuMzUyIDkyLjI0NiAyMjIuMDE0bC04Ni40NCA0OS4wODVhMTEgMTEgMCAwIDAtMi4yODUgMS42ODdBMTgwLjk0IDE4MC45NCAwIDAgMCA1NC44NyAxNDYuMzUyIDE4MC44NCAxODAuODQgMCAwIDAgMy41MzkgMTkuODk2YTEyIDEyIDAgMCAwIDIuMzI0IDEuNzI2eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MyI+PHRpdGxlPkJ1aWxkZXI8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTI1NiA4Mi4zMmE4Mi4xNyA4Mi4xNyAwIDAgMS0zMC41NDggNjQuMDMyTDUuODAyIDIxLjYyMmExMiAxMiAwIDAgMS0yLjMyLTEuNzI2QTExLjYzIDExLjYzIDAgMCAxIDAgMTEuNjEzIDExLjYxIDExLjYxIDAgMCAxIDExLjYwOCAwSDE3My43MmE4Mi4yNSA4Mi4yNSAwIDAgMSA1OC4xODIgMjQuMTEyQTgyLjMzIDgyLjMzIDAgMCAxIDI1NiA4Mi4zMiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTI1NiAyMTAuMzhhODIuMyA4Mi4zIDAgMCAxLTYuMjU2IDMxLjUwOCA4Mi4zIDgyLjMgMCAwIDEtMTcuODM1IDI2LjcxNiA4Mi4zIDgyLjMgMCAwIDEtNTguMTkgMjQuMTE3SDExLjYxYTExLjYgMTEuNiAwIDAgMS02LjQzMi0yLjAyNyAxMS42IDExLjYgMCAwIDEtNC4yMTYtNS4yNiAxMS42IDExLjYgMCAwIDEtLjU4NS02LjcyIDExLjYgMTEuNiAwIDAgMSAzLjI0Mi01LjkxMSAxMS4zIDExLjMgMCAwIDEgMi4xODQtMS43MDRsODYuNDQ0LTQ5LjA4NSAxMzMuMTg5LTc1LjY0NUE4Mi4yMyA4Mi4yMyAwIDAgMSAyNTYgMjEwLjM4Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjI1LjQ1MiAxNDYuMzUyIDkyLjI0NiAyMjIuMDE0bC04Ni40NCA0OS4wODVhMTEgMTEgMCAwIDAtMi4yODUgMS42ODdBMTgwLjk0IDE4MC45NCAwIDAgMCA1NC44NyAxNDYuMzUyIDE4MC44NCAxODAuODQgMCAwIDAgMy41MzkgMTkuODk2YTEyIDEyIDAgMCAwIDIuMzI0IDEuNzI2eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type BuilderIoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Builder, brand colour #18B4F4. */
export function BuilderIoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Builder", style, ...props }: BuilderIoLogoProps) {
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

export default BuilderIoLogo;
