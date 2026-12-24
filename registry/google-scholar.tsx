// Google Scholar logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0xMC40IC0xMC40IDUzMi44IDUzMi44Ij48dGl0bGU+R29vZ2xlIFNjaG9sYXI8L3RpdGxlPjxwYXRoIGZpbGw9IiM0Mjg1ZjQiIGQ9Ik0yNTYgNDExLjEgMCAyMDIuNyAyNTYgMHoiLz48cGF0aCBmaWxsPSIjMzU2YWMzIiBkPSJtMjU2IDQxMS4xIDI1Ni0yMDguNEwyNTYgMHoiLz48Y2lyY2xlIGN4PSIyNTYiIGN5PSIzNjIuNyIgcj0iMTQ5LjMiIGZpbGw9IiNhMGMzZmYiLz48cGF0aCBmaWxsPSIjNzZhN2ZhIiBkPSJNMTIxIDI5OC43YTE0OS40IDE0OS40IDAgMCAxIDI3MCAweiIvPjwvc3ZnPgo=";

export type GoogleScholarLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Google Scholar, brand colour #4285F4. */
export function GoogleScholarLogo({ size = 48, alt = "Google Scholar", style, ...props }: GoogleScholarLogoProps) {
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

export default GoogleScholarLogo;
