// Chroma logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0xLjA5IDEuMzQgNTQuNjcgMzcuMzEiPjx0aXRsZT5DaHJvbWE8L3RpdGxlPjxtYXNrIGlkPSJjaHJvbWEtYSIgd2lkdGg9IjUzIiBoZWlnaHQ9IjM2IiB4PSIwIiB5PSIyIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiBzdHlsZT0ibWFzay10eXBlOmx1bWluYW5jZSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTUyLjUgMi41SDB2MzVoNTIuNXoiLz48L21hc2s+PGcgbWFzaz0idXJsKCNjaHJvbWEtYSkiPjxwYXRoIGZpbGw9IiMzMjdlZmYiIGQ9Ik0xNy41IDIuNWExNy41IDE3LjUgMCAxIDAgMCAzNSAxNy41IDE3LjUgMCAwIDAgMC0zNSIvPjxwYXRoIGZpbGw9IiNmZmRlMmQiIGQ9Ik0zNSAyLjVhMTcuNSAxNy41IDAgMSAwIDAgMzUgMTcuNSAxNy41IDAgMCAwIDAtMzUiLz48cGF0aCBmaWxsPSIjZmY2NDQ2IiBkPSJNMTcuNSAyMEExNy41IDE3LjUgMCAwIDEgMzUgMi41VjIwek0zNSAyMGExNy41IDE3LjUgMCAwIDEtMTcuNSAxNy41VjIweiIvPjwvZz48L3N2Zz4K";

export type ChromaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Chroma, brand colour #FFDE2D. */
export function ChromaLogo({ size = 48, alt = "Chroma", style, ...props }: ChromaLogoProps) {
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

export default ChromaLogo;
