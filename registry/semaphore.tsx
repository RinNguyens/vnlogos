// Semaphore logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2MCI+PHBhdGggZmlsbD0iI2YwNjMzMiIgZD0ibTI2LjUgNjYuNiA0NC40IDQ1YzEyLjggMTMgMzMuNyAxMyA0Ni41IDBsMzUtMzUuN2ExMyAxMyAwIDAgMSAxOC40IDBsMTcuNCAxNy43LTQ0LjIgNDUuMWE2OS41IDY5LjUgMCAwIDEtOTkuNy0uMUwwIDkzLjZ6Ii8+PHBhdGggZmlsbD0iIzAyOWQ3NCIgZD0iTTIxMS43IDIxIDI1NiA2NmwtMjYuNiAyNy4yTDE4NSA0OGEzMi40IDMyLjQgMCAwIDAtNDYuNSAwbC0zNSAzNS43YTEzIDEzIDAgMCAxLTE4LjUgMEw2Ny43IDY2IDExMiAyMWMyNy41LTI4IDcyLjItMjggOTkuNyAwIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2MCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMjYuNSA2Ni42IDQ0LjQgNDVjMTIuOCAxMyAzMy43IDEzIDQ2LjUgMGwzNS0zNS43YTEzIDEzIDAgMCAxIDE4LjQgMGwxNy40IDE3LjctNDQuMiA0NS4xYTY5LjUgNjkuNSAwIDAgMS05OS43LS4xTDAgOTMuNnoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0yMTEuNyAyMSAyNTYgNjZsLTI2LjYgMjcuMkwxODUgNDhhMzIuNCAzMi40IDAgMCAwLTQ2LjUgMGwtMzUgMzUuN2ExMyAxMyAwIDAgMS0xOC41IDBMNjcuNyA2NiAxMTIgMjFjMjcuNS0yOCA3Mi4yLTI4IDk5LjcgMCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SemaphoreLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Semaphore, brand colour #F06332. */
export function SemaphoreLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Semaphore", style, ...props }: SemaphoreLogoProps) {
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

export default SemaphoreLogo;
