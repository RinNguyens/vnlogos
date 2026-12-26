// MUKU logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NzMuNCA0MzcuNyI+PHBhdGggZmlsbD0iI2FhNDhmZiIgZD0iTTEyMy40IDMzMC44SDk3LjNxLTEuMSAwLTEuNi44TDYzIDM4Ni41bC0zMy42LTU0LjhxLS41LS44LTEuNS0uOUgxLjhxLTEuNi4yLTEuOCAxLjl2MTAwLjlxLjIgMS43IDEuOCAxLjhoMjguNXExLjYtLjEgMS44LTEuOHYtNDQuMkw1NC4zIDQyNXEuNi44IDEuNi44aDEzLjRxMS4xIDAgMS42LS45bDIyLjItMzcuNC4zIDQ1LjlxLjEgMS43IDEuOCAxLjhoMjguNXExLjctLjEgMS44LTEuOGwtLjMtMTAxcS0uMS0xLjYtMS44LTEuN20xMTguMy4xaC0zMXEtMS43LjItMS44IDEuOHY1NC42cTAgMTItNC4zIDE3dC0xMS43IDUtMTEuNy01LTQuMy0xN3YtNTQuNnEtLjEtMS43LTEuOS0xLjloLTMxLjVxLTEuNy4yLTEuOSAxLjl2NTUuN3EwIDIzLjUgMTMuNSAzNi40IDEzLjQgMTMgMzcuNSAxMyAyNCAwIDM3LjUtMTN0MTMuNC0zNi40di01NS43cS0uMi0xLjctMS44LTEuOW04My41IDQ2LjEgMzktNDNjMS4xLTEuMi4zLTMtMS4zLTNoLTMzLjRxLS45IDAtMS40LjZsLTMzLjggMzcuMnYtMzZxLS4xLTEuNy0xLjgtMS45aC0zMXEtMS43LjItMS45IDEuOXYxMDAuOXEuMiAxLjcgMS45IDEuOGgzMXExLjYtLjEgMS44LTEuOHYtMjRsNy44LTguOCAyNS43IDMzLjlxLjYuNiAxLjUuN2gzNi4yYzEuNSAwIDIuNC0xLjcgMS40LTN6bTE0Ni40LTQ2aC0zMXEtMS42LjItMS44IDEuOHY1NC42cTAgMTItNC4zIDE3dC0xMS43IDUtMTEuNy01LTQuMy0xN3YtNTQuNnEtLjEtMS43LTEuOS0xLjloLTMxLjVhMiAyIDAgMCAwLTEuOSAxLjl2NTUuN3EwIDIzLjUgMTMuNSAzNi40IDEzLjQgMTMgMzcuNSAxMyAyNCAwIDM3LjUtMTN0MTMuNC0zNi40di01NS43cS0uMi0xLjctMS44LTEuOW0tNTIuNS0yMzZoMy42LTEwLjVjLTMwLjQtLjItMzMuMy0zLTMzLjUtMzMuNVY0Ny4zYTQ3LjMgNDcuMyAwIDAgMC05NC42IDB2MTMuOWMtLjIgMzAuNS0zIDMzLjMtMzMuNSAzMy41aC0yNy44Yy0zMC40LS4yLTMzLjItMy0zMy40LTMzLjVWNDcuM2E0Ny4zIDQ3LjMgMCAwIDAtOTQuNyAwdjEzLjljLS4yIDMwLjUtMyAzMy4zLTMzLjQgMzMuNUg1MC43aDMuNkE1NC43IDU0LjcgMCAwIDAgMCAxNDkuM3Y5OC4xYTQ3LjMgNDcuMyAwIDAgMCA5NC43IDBWMTI4LjFjLjItMzAuNCAzLTMzLjIgMzMuNC0zMy40SDE1NmMzMC40LjEgMzMuMyAzIDMzLjUgMzMuNHYxMTkuNGE0Ny4zIDQ3LjMgMCAwIDAgOTQuNiAwVjEyOGMuMi0zMC40IDMtMzMuMiAzMy41LTMzLjRoMjcuOGMzMC40LjEgMzMuMiAzIDMzLjQgMzMuNHYxMTkuNGE0Ny4zIDQ3LjMgMCAwIDAgOTQuNyAwdi05OC4xYTU0LjcgNTQuNyAwIDAgMC01NC4zLTU0LjciLz48L3N2Zz4K";

export type MukuLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** MUKU, brand colour #AA48FF. */
export function MukuLogo({ size = 48, alt = "MUKU", style, ...props }: MukuLogoProps) {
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

export default MukuLogo;
