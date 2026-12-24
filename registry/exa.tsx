// Exa logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0xLjMgLTEuMyA2Ni41OSA2Ni41OSI+PHRpdGxlPkV4YTwvdGl0bGU+PHBhdGggZmlsbD0iIzEwMThlYiIgZD0iTTAgMGg2NHY2NEgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0zNS42NSAxMS4yMiA1My40IDM5LjMzbDEuNDQgMi4zLTEuODEgNS4xNi0yLjc1Ljk2LTE2LjgyIDUuODktLjM2LjEyaC0yLjE4bC0uMzQtLjEyLTE2LjgyLTUuODgtMi43Ny0uOTctMS44LTUuMTcgMS40NC0yLjI5IDE2LjUxLTI2LjIgMS4yMi0xLjkyLjYxLS45N2g2LjA4ek0zMi4zIDM4LjljLS4xNiAwLS40IDAtLjYzLjAyTDE3LjkgNDMuNzR2MS4wOGwxMy43MSA0LjhoLjc4bDEzLjcyLTQuOHYtMS4wOHptMS43OS0yMC42N3YxNi45bDEzLjU1IDQuNzUuNjctLjg0LTEzLjI5LTIxLjA4ek0xNS43IDM5LjA0bC42Ny44NSAxMy41NS00Ljc0di0xNi45bC0uOTMtLjI4eiIvPjwvc3ZnPgo=";

export type ExaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Exa, brand colour #1018EB. */
export function ExaLogo({ size = 48, alt = "Exa", style, ...props }: ExaLogoProps) {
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

export default ExaLogo;
