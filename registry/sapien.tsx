// Sapien logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMDBmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmFmYWZhIiBkPSJtMTExLjEgNTYuOS0uNi42VjY4bC4xIDEwLjUuNy43LjcuNWgyNmwuNy0uNS43LS43di0yMWwtLjUtLjYtLjYtLjZoLTI2LjZ6TTUzLjggOTMuMmMtLjcuNy0uOCA0LS44IDI5LjggMCAyMyAwIDIzLjUuNSAyNC4xbC41LjdoMTMuNWMxMC4zIDAgMTMuNSAwIDEzLjguM3MuNSAyIC41IDIxLjFjMCAyMi4yIDAgMjEuOCAxLjIgMjIuNCAxIC41IDI1LjUuNSAyNi41IDAgMS4yLS42IDEuMi0uMiAxLjItMjIuNCAwLTE5LjEuMS0yMC44LjUtMjEuMS42LS41IDI3LS41IDI3LjYgMCAuNC4zLjQgMiAuNSAyMS4xIDAgMjIuMiAwIDIxLjggMS4yIDIyLjQgMSAuNSAyNS41LjUgMjYuNSAwIDEuMi0uNiAxLjItLjIgMS4yLTIyLjQgMC0xOS4xLjEtMjAuOC41LTIxLjEuMy0uMyAzLjUtLjMgMTMuOC0uM0gxOTZsLjUtLjdjLjQtLjYuNS0xIC41LTI0LjEgMC0yNS44IDAtMjktLjgtMjkuOC0uNy0uNy0xNDEuNy0uNy0xNDIuNCAwbTU2LjMgMjMuNWMuNy44LjYgMzAuMiAwIDMwLjdzLTI3IC41LTI3LjcgMC0uNy0zMCAwLTMwLjdjLjQtLjQgMS0uNSAxMy44LS41IDEzIDAgMTMuNSAwIDEzLjkuNW01Ny41IDBjLjcuOC42IDMwLjIgMCAzMC43cy0yNyAuNS0yNy43IDAtLjctMzAgMC0zMC43Yy40LS40IDEtLjUgMTMuOC0uNSAxMyAwIDEzLjUgMCAxMy45LjUiLz48L3N2Zz4K";

export type SapienLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Sapien, brand colour #0000FF. */
export function SapienLogo({ size = 48, alt = "Sapien", style, ...props }: SapienLogoProps) {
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

export default SapienLogo;
