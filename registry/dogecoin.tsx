// Dogecoin logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNjMmE2MzMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjI4OCA3LjkwOGgtMS43MTV2My4zOGgyLjY5N3YxLjQxNWgtMi42OTd2My4zOGgxLjc5OWMuNDYyIDAgMy43OTQuMDUyIDMuNzg5LTMuOTMzcy0zLjIzMi00LjI0Mi0zLjg3My00LjI0Mk0xMiAwQzUuMzczIDAgMCA1LjM3MyAwIDEyczUuMzczIDEyIDEyIDEyIDEyLTUuMzczIDEyLTEyUzE4LjYyNyAwIDEyIDBtLjQ3MiAxOC40ODFIOC4xMjZ2LTUuNzc4SDYuNTk0di0xLjQxNWgxLjUzMlY1LjUxMWgzLjczYy44ODIgMCA2LjcyNy0uMTgzIDYuNzI3IDYuNTk0LS4wMDEgNi44ODgtNi4xMTEgNi4zNzYtNi4xMTEgNi4zNzYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMjg4IDcuOTA4aC0xLjcxNXYzLjM4aDIuNjk3djEuNDE1aC0yLjY5N3YzLjM4aDEuNzk5Yy40NjIgMCAzLjc5NC4wNTIgMy43ODktMy45MzNzLTMuMjMyLTQuMjQyLTMuODczLTQuMjQyTTEyIDBDNS4zNzMgMCAwIDUuMzczIDAgMTJzNS4zNzMgMTIgMTIgMTIgMTItNS4zNzMgMTItMTJTMTguNjI3IDAgMTIgMG0uNDcyIDE4LjQ4MUg4LjEyNnYtNS43NzhINi41OTR2LTEuNDE1aDEuNTMyVjUuNTExaDMuNzNjLjg4MiAwIDYuNzI3LS4xODMgNi43MjcgNi41OTQtLjAwMSA2Ljg4OC02LjExMSA2LjM3Ni02LjExMSA2LjM3NiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type DogecoinLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Dogecoin, brand colour #C2A633. */
export function DogecoinLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Dogecoin", style, ...props }: DogecoinLogoProps) {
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

export default DogecoinLogo;
