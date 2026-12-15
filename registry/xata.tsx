// Xata logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MCI+PHRpdGxlPnhhdGE8L3RpdGxlPjxwYXRoIGZpbGw9IiMwNmQ2YTAiIGQ9Ik0yMTYuNSAyNTkuM2MxOC0xNy45IDMwLTQwLjMgMzMuNC02Mi4zcy0yLTQxLjYtMTUuMS01NC44bC02Ny43IDY3LjZ6Ii8+PHBhdGggZmlsbD0iI2ZmYmUwYiIgZD0iTTM5LjUgMjU5LjdjLTE4LTE4LTMwLTQwLjMtMzMuNC02Mi4zczItNDEuNiAxNS4xLTU0LjhsNjcuNyA2Ny42eiIvPjxwYXRoIGZpbGw9IiNmZjAwNzUiIGQ9Ik0wIDY4YTk2IDk2IDAgMCAwIDI4IDY3LjZsNjcuOCA2Ny42YTk1LjYgOTUuNiAwIDAgMC0uMi0xMzUuM0wyOCAuNEE5NiA5NiAwIDAgMCAwIDY4Ii8+PHBhdGggZmlsbD0iIzAwNzZmZiIgZD0iTTI1NiA2Ny43YTk2IDk2IDAgMCAxLTI4IDY3LjZsLTY3LjggNjcuNWE5NS42IDk1LjYgMCAwIDEgLjItMTM1LjNMMjI4IDBhOTYgOTYgMCAwIDEgMjggNjcuNyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MCI+PHRpdGxlPnhhdGE8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTIxNi41IDI1OS4zYzE4LTE3LjkgMzAtNDAuMyAzMy40LTYyLjNzLTItNDEuNi0xNS4xLTU0LjhsLTY3LjcgNjcuNnptLTE3NyAuNGMtMTgtMTgtMzAtNDAuMy0zMy40LTYyLjNzMi00MS42IDE1LjEtNTQuOGw2Ny43IDY3LjZ6TTAgNjhhOTYgOTYgMCAwIDAgMjggNjcuNmw2Ny44IDY3LjZhOTUuNiA5NS42IDAgMCAwLS4yLTEzNS4zTDI4IC40QTk2IDk2IDAgMCAwIDAgNjgiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0yNTYgNjcuN2E5NiA5NiAwIDAgMS0yOCA2Ny42bC02Ny44IDY3LjVhOTUuNiA5NS42IDAgMCAxIC4yLTEzNS4zTDIyOCAwYTk2IDk2IDAgMCAxIDI4IDY3LjciLz48L3N2Zz4K\") center / contain no-repeat";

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
