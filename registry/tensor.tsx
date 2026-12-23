// Tensor logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTEzIDQ5LjYtNzUuNyA3NS45aDMzLjFsMjAuOC0yMC44djczLjhsMjEuOCAyMS44em0yNC4yIDAgNzUuNyA3NS45aC0zM0wxNTkgMTA0Ljd2NzMuOGwtMjEuOSAyMS44eiIvPjwvc3ZnPgo=";

export type TensorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Tensor, brand colour #000000. */
export function TensorLogo({ size = 48, alt = "Tensor", style, ...props }: TensorLogoProps) {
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

export default TensorLogo;
