// Acurast logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjYjRlNjAwIiBkPSJNODkuOSA3OC43Yy0uNi4zLTQuMSA3LjItMTkuNiAzOC4xbC0xOC44IDM4LjFjMCAxLjEtLjYgMS4xIDI2LjkgMS4xaDI2LjNsLjctLjZjLjQtLjMgNy42LTE0LjUgMTkuNS0zOC4zbDE4LjktMzcuNy0uNy0uNi0uNi0uNWgtMjZjLTI0IDAtMjYgMC0yNi42LjRtMzkuNSA0Ni43cS0uMy40LS40LjljMCAuNyAyMS44IDQ0LjMgMjIuNSA0NC44czEgLjUgMjIuNi42aDIyLjZjMS41LS40IDEuOC4yLTEwLTIzLjNhMzMyIDMzMiAwIDAgMC0xMS43LTIyLjhsLS44LS42SDE1MmMtMTkuOCAwLTIyLjIgMC0yMi42LjQiLz48L3N2Zz4K";

export type AcurastLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Acurast, brand colour #000000. */
export function AcurastLogo({ size = 48, alt = "Acurast", style, ...props }: AcurastLogoProps) {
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

export default AcurastLogo;
