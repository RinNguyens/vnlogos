// Tether logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1NCA0NCI+PHBhdGggZmlsbD0iIzAwOTM5MyIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMTEuNzYgMGgzMS4xMWMuNzQgMCAxLjQzLjM5IDEuOCAxLjAybDkuMDYgMTUuNTZjLjQ3LjgxLjMzIDEuODMtLjM0IDIuNDhMMjguNDUgNDMuNDFjLS44MS44LTIuMTEuOC0yLjkyIDBMLjYyIDE5LjFhMiAyIDAgMCAxLS4zMS0yLjUzTDkuOTkuOTdBMi4xIDIuMSAwIDAgMSAxMS43NiAwbTI3LjEgNi45NHY0LjM3aC04Ljg3djMuMDNjNi4yMy4zMiAxMC45IDEuNjUgMTAuOTMgMy4yNHYzLjMyYy0uMDMgMS42LTQuNyAyLjkyLTEwLjkzIDMuMjV2Ny40MmgtNS44OHYtNy40MmMtNi4yMy0uMzMtMTAuOS0xLjY2LTEwLjkzLTMuMjV2LTMuMzJjLjA0LTEuNiA0LjctMi45MiAxMC45My0zLjI0VjExLjNoLTguODZWNi45NHpNMjcuMDQgMjEuODZjNi42NCAwIDEyLjItMS4xMiAxMy41NS0yLjYyLTEuMTUtMS4yNy01LjMyLTIuMjctMTAuNi0yLjU1djMuMTdhNTcgNTcgMCAwIDEtNS45IDBWMTYuN2MtNS4yOC4yOC05LjQ1IDEuMjgtMTAuNiAyLjU1IDEuMzYgMS41IDYuOSAyLjYyIDEzLjU1IDIuNjIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1NCA0NCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMS43NiAwaDMxLjExYy43NCAwIDEuNDMuMzkgMS44IDEuMDJsOS4wNiAxNS41NmMuNDcuODEuMzMgMS44My0uMzQgMi40OEwyOC40NSA0My40MWMtLjgxLjgtMi4xMS44LTIuOTIgMEwuNjIgMTkuMWEyIDIgMCAwIDEtLjMxLTIuNTNMOS45OS45N0EyLjEgMi4xIDAgMCAxIDExLjc2IDBtMjcuMSA2Ljk0djQuMzdoLTguODd2My4wM2M2LjIzLjMyIDEwLjkgMS42NSAxMC45MyAzLjI0djMuMzJjLS4wMyAxLjYtNC43IDIuOTItMTAuOTMgMy4yNXY3LjQyaC01Ljg4di03LjQyYy02LjIzLS4zMy0xMC45LTEuNjYtMTAuOTMtMy4yNXYtMy4zMmMuMDQtMS42IDQuNy0yLjkyIDEwLjkzLTMuMjRWMTEuM2gtOC44NlY2Ljk0ek0yNy4wNCAyMS44NmM2LjY0IDAgMTIuMi0xLjEyIDEzLjU1LTIuNjItMS4xNS0xLjI3LTUuMzItMi4yNy0xMC42LTIuNTV2My4xN2E1NyA1NyAwIDAgMS01LjkgMFYxNi43Yy01LjI4LjI4LTkuNDUgMS4yOC0xMC42IDIuNTUgMS4zNiAxLjUgNi45IDIuNjIgMTMuNTUgMi42MiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type TetherLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Tether, brand colour #009393. */
export function TetherLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Tether", style, ...props }: TetherLogoProps) {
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

export default TetherLogo;
