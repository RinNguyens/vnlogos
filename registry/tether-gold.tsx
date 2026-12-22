// Tether Gold logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1NCA0NCI+PHBhdGggZmlsbD0iI2QzYjI1YiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMTEuNzYgMGgzMS4xMWMuNzQgMCAxLjQzLjM5IDEuOCAxLjAybDkuMDYgMTUuNTZjLjQ3LjgxLjMzIDEuODMtLjM0IDIuNDhMMjguNDUgNDMuNDFjLS44MS44LTIuMTEuOC0yLjkyIDBMLjYyIDE5LjFhMiAyIDAgMCAxLS4zMS0yLjUzTDkuOTkuOTdBMi4xIDIuMSAwIDAgMSAxMS43NiAwbTI3LjEgNi45NHY0LjM3aC04Ljg3djMuMDNjNi4yMy4zMiAxMC45IDEuNjUgMTAuOTMgMy4yNHYzLjMyYy0uMDMgMS42LTQuNyAyLjkyLTEwLjkzIDMuMjV2Ny40MmgtNS44OHYtNy40MmMtNi4yMy0uMzMtMTAuOS0xLjY2LTEwLjkzLTMuMjV2LTMuMzJjLjA0LTEuNiA0LjctMi45MiAxMC45My0zLjI0VjExLjNoLTguODZWNi45NHpNMjcuMDQgMjEuODZjNi42NCAwIDEyLjItMS4xMiAxMy41NS0yLjYyLTEuMTUtMS4yNy01LjMyLTIuMjctMTAuNi0yLjU1djMuMTdhNTcgNTcgMCAwIDEtNS45IDBWMTYuN2MtNS4yOC4yOC05LjQ1IDEuMjgtMTAuNiAyLjU1IDEuMzYgMS41IDYuOSAyLjYyIDEzLjU1IDIuNjIiLz48L3N2Zz4K";

export type TetherGoldLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Tether Gold, brand colour #D3B25B. */
export function TetherGoldLogo({ size = 48, alt = "Tether Gold", style, ...props }: TetherGoldLogoProps) {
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

export default TetherGoldLogo;
