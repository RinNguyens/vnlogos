// edgeX logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMjNmZDczIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMTAxMDEwIiBkPSJtMTI0IDY2LjgtMiAzLjUtNC4zIDcuMy00LjcgOC4yLTIuNyA0LjctMy4zIDUuNi0zLjIgNS43TDg2IDEzMi41bC0zLjIgNS42LTUgOC41Yy0uNC42LS40IDEuNCAwIDEuNC4zIDAgNTkuNi01OSA2MC01OS44LjMtLjUgMC0xLjItMi41LTUuNS0xLTEuNS0yLjktNC45LTQuMy03LjMtNi4zLTExLTYtMTAuNi03LTguNm0xNS4zIDI0LjMgNC41IDE3LjUgMi4zIDguNSA2LjggMjUuOCAyLjEgNy43IDQuNSAxNi45Yy43IDIuNyAxLjQgNSAxLjcgNS4zLjQuNCAxLjIuNCAxMi41LjQgMTIuMyAwIDEzIDAgMTMtLjkgMC0uMi0xLjQtMy0zLjMtNi4ybC03LjMtMTIuNi01LjYtOS43LTUuMS05LTguNS0xNC43LTIuOC00LjctNi41LTExLjNjLTguMi0xNC4zLTguMy0xNC41LTguMy0xM20tNjMuOSA1OS44LTEuOCAzLjEtMyA1LjFjLTguMiAxNC4xLTcuNyAxMy4zLTcuMiAxMy44czkzLjkuNCA5NC0uMXEuNC0uNi00LjctMS44Yy0xLjUtLjQtNC0xLTUuNC0xLjVsLTEzLjEtMy41LTE2LTQuMy04LjMtMi4yLTguNC0yLjItOC40LTIuMy03LTEuOC0xMC0yLjdxLS4zIDAtLjYuNCIvPjwvc3ZnPgo=";

export type EdgexLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** edgeX, brand colour #23FD73. */
export function EdgexLogo({ size = 48, alt = "edgeX", style, ...props }: EdgexLogoProps) {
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

export default EdgexLogo;
