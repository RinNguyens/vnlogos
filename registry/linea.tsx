// Linea logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjNjFkZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMTkwMDY2IiBkPSJNMTYyLjEgNjMuMUMxNDcgNjYgMTQxLjggODUuOCAxNTMuNyA5NmMzLjcgMyA3IDQuMiAxMiA0LjJhMTYgMTYgMCAwIDAgMTIuOC01LjNjMTMtMTMgMS42LTM1LTE2LjQtMzEuN20tODcgMTguN2MtLjUuNC0uNSA5NS43IDAgOTYuMS40LjUgODkuNy41IDkwLjEgMHMuNC0xNy43IDAtMTguMWMtLjItLjItOC4zLS4zLTM0LjctLjNzLTM0LjUgMC0zNC43LS4zLS4zLTkuMi0uMy0zOC43IDAtMzguNS0uMy0zOC43Yy0uNC0uNC0xOS43LS40LTIwLjIgMCIvPjwvc3ZnPgo=";

export type LineaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Linea, brand colour #61DFFF. */
export function LineaLogo({ size = 48, alt = "Linea", style, ...props }: LineaLogoProps) {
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

export default LineaLogo;
