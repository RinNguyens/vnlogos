// Trello logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJ0cmVsbG8tYSIgeDE9IjUwJSIgeDI9IjUwJSIgeTE9IjAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzAwOTFlNiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzAwNzliZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSIyNTYiIGhlaWdodD0iMjU2IiBmaWxsPSJ1cmwoI3RyZWxsby1hKSIgcng9IjI1Ii8+PHJlY3Qgd2lkdGg9Ijc4LjA4IiBoZWlnaHQ9IjExMiIgeD0iMTQ0LjY0IiB5PSIzMy4yOCIgZmlsbD0iI2ZmZiIgcng9IjEyIi8+PHJlY3Qgd2lkdGg9Ijc4LjA4IiBoZWlnaHQ9IjE3NiIgeD0iMzMuMjgiIHk9IjMzLjI4IiBmaWxsPSIjZmZmIiByeD0iMTIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuMTQ3IDBIMi44NTNBMi44NiAyLjg2IDAgMCAwIDAgMi44NTN2MTguMjk0QTIuODYgMi44NiAwIDAgMCAyLjg1MyAyNGgxOC4yOTRBMi44NiAyLjg2IDAgMCAwIDI0IDIxLjE0N1YyLjg1M0EyLjg2IDIuODYgMCAwIDAgMjEuMTQ3IDBNMTAuMzQgMTcuMjg3YS45NTMuOTUzIDAgMCAxLS45NTMuOTUzaC00YS45NTQuOTU0IDAgMCAxLS45NTQtLjk1M1Y1LjM4YS45NTMuOTUzIDAgMCAxIC45NTQtLjk1M2g0YS45NTQuOTU0IDAgMCAxIC45NTMuOTUzem05LjIzMy01LjQ2N2EuOTQ0Ljk0NCAwIDAgMS0uOTUzLjk0N2gtNGEuOTQ3Ljk0NyAwIDAgMS0uOTUzLS45NDdWNS4zOGEuOTUzLjk1MyAwIDAgMSAuOTUzLS45NTNoNGEuOTU0Ljk1NCAwIDAgMSAuOTUzLjk1M3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type TrelloLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Trello, brand colour #0052CC. */
export function TrelloLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Trello", style, ...props }: TrelloLogoProps) {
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

export default TrelloLogo;
