// Sublime Text logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMzMiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzdWJsaW1ldGV4dC1hIiB4MT0iNTUuMTE3JSIgeDI9IjYzLjY4JSIgeTE9IjU4LjY4JSIgeTI9IjM5LjU5NyUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmZjk3MDAiLz48c3RvcCBvZmZzZXQ9IjUzJSIgc3RvcC1jb2xvcj0iI2Y0OGUwMCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2QwNmYwMCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjc3VibGltZXRleHQtYSkiIGQ9Ik0yNTUuMjg4IDE2Ni43OTVjMC0zLjg4Ny0yLjg3Mi02LjEyOC02LjM5Ny01LjAxNUw2LjM5NyAyMzguNjc1QzIuODY1IDIzOS43OTYgMCAyNDMuODYgMCAyNDcuNzR2NzguNTljMCAzLjg4NyAyLjg2NSA2LjEzNSA2LjM5NyA1LjAxNWwyNDIuNDk0LTc2Ljg4OGMzLjUyNS0xLjEyIDYuMzk3LTUuMTg1IDYuMzk3LTkuMDcxeiIvPjxwYXRoIGZpbGw9IiNmZjk4MDAiIGQ9Ik0wIDE2NC4yOTFjMCAzLjg4NyAyLjg2NSA3Ljk1IDYuMzk3IDkuMDcxbDI0Mi41MyA3Ni45MDJjMy41MzEgMS4xMiA2LjM5Ny0xLjEyNyA2LjM5Ny01LjAwN1YxNjYuNjZjMC0zLjg4LTIuODY2LTcuOTQ0LTYuMzk3LTkuMDY0TDYuMzk3IDgwLjY5NEMyLjg2NSA3OS41NzQgMCA4MS44MTQgMCA4NS43eiIvPjxwYXRoIGZpbGw9IiNmZjk4MDAiIGQ9Ik0yNTUuMjg4IDUuMzAyYzAtMy44ODYtMi44NzItNi4xMzUtNi4zOTctNS4wMTRMNi4zOTcgNzcuMTc2QzIuODY1IDc4LjI5NiAwIDgyLjM2IDAgODYuMjQ3djc4LjU5YzAgMy44ODcgMi44NjUgNi4xMjggNi4zOTcgNS4wMTRsMjQyLjQ5NC03Ni44OTVjMy41MjUtMS4xMiA2LjM5Ny01LjE4NCA2LjM5Ny05LjA2NHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuOTUzLjAwNGEuNC40IDAgMCAwLS4xOC4wMTdMMy4yMjUgNS41ODVjLS4xNzUuMDU1LS4zMjMuMjE0LS40MDIuMzk4YS40LjQgMCAwIDAtLjA2LjIydjUuNzI2YS40LjQgMCAwIDAgLjA2LjIyYy4wNzkuMTgzLjIyNy4zNDEuNDAyLjM5N2w3LjQ1NCAyLjM2NC03LjQ1NCAyLjM2M2MtLjI1NS4wOC0uNDYzLjM3NC0uNDYzLjY1NXY1LjY4OGMwIC4yODIuMjA4LjQ0NC40NjMuMzYzbDE3LjU1LTUuNTY1Yy4yMzctLjA3NS40MjYtLjMzNi40NTItLjYuMDAzLS4wMjIuMDEzLS4wNC4wMTMtLjA2NVYxMi4wNmMwLS4yODEtLjIwOC0uNTc1LS40NjMtLjY1NkwxMy40IDkuMDY1bDcuMzc1LTIuMzM5Yy4yNTUtLjA4LjQ2Mi0uMzc1LjQ2Mi0uNjU2Vi4zODRjMC0uMjExLS4xMTctLjM1NS0uMjgzLS4zOHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type SublimetextLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Sublime Text, brand colour #FF9800. */
export function SublimetextLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Sublime Text", style, ...props }: SublimetextLogoProps) {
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

export default SublimetextLogo;
