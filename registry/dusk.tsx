// DUSK logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZTJkZmU5IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMTAxMDEwIiBkPSJNMTIxIDM2LjUyYy0xMC4wMi41NS0yMS40NSAzLTI4LjUgNi4wNS0uNDcuMi0yLjIyLjk1LTMuODggMS42OC0xNi4wOSA2LjkyLTMxLjM5IDIwLjgtNDAuNDIgMzYuNjMtNi4xIDEwLjY5LTEwLjMgMjMuNjctMTEuMiAzNC42MmE0MCA0MCAwIDAgMS0uNCAzLjU1Yy0uNjUgMi4yLjIzIDE2LjQ3IDEuMzggMjIuNDUgMS4wMiA1LjMgMy4xMiAxMi42IDQuNiAxNi4wMi4yMi40OC45IDIuMDggMS41NCAzLjZhOTMgOTMgMCAwIDAgNy41IDEzLjM4YzEyLjQzIDE4LjYyIDMyLjcxIDMyLjQzIDU0LjM4IDM2Ljk3IDUuMDUgMS4wNiA2LjQ4IDEuMjggOS41IDEuNTMgMS43My4xNSAzLjMzLjMyIDMuNTUuNCAyLjIuNjUgMTYuNDgtLjIyIDIyLjQ1LTEuMzcgNS4zLTEuMDMgMTIuNi0zLjEzIDE2LjAzLTQuNi40Ny0uMjMgMi4yLS45OCAzLjg1LTEuNjggMjQuNjctMTAuNjggNDQuNS0zNS4xIDUwLjEtNjEuNzUgMS4wNS01LjA1IDEuMjctNi40OCAxLjUyLTkuNS4xNS0xLjczLjMzLTMuMzIuNC0zLjU1LjYzLTIuMDUtLjEyLTE1LjU1LTEuMTctMjEuMzMtNi40LTM1LjItMzMuOTMtNjMuOS02OC4yMy03MS4xLTQuOTItMS4wMi02LjQ1LTEuMjctOS4xMi0xLjUyLTcuMi0uNjItOS42LS43My0xMy44OC0uNDhtMTIgMTguMWM4LjIuODggMTYuMjggMy4yOCAyNC4xIDcuMTggMi42IDEuMyAzLjAyIDEuNTUgNy4wMiA0LjE3IDcuODggNS4xNSAxNi41IDEzLjk4IDIwLjk2IDIxLjQxIDMuMDIgNS4wNCA1LjQ1IDEwLjEyIDYuNyAxNCAuNCAxLjIyLjg0IDIuNTcgMSAzIDMuMTIgOC42NSAzLjgyIDIyLjc3IDEuNzIgMzQuNDctMS4xNyA2LjUzLTUuMDIgMTYuNzUtOC4yIDIxLjc1LTYuMjUgOS45LTExLjYgMTUuNzgtMTkuOCAyMS44LTUuOTIgNC4zNS0xNC4yOCA4LjYtMTkuNjcgOS45OC0uNzEuMTctMS40My40LTEuNTguNS0xLjk1IDEuMTktMTUuMjUgMy4xOS0xNi44NSAyLjUyLTEuNTUtLjY1LTEuNS0xLjg1LjE1LTMuOTMgNi44NS04LjY1IDEzLjU3LTIxLjkgMTcuMzgtMzQuMjJhMTA4IDEwOCAwIDAgMCAzLjU3LTE1LjgyYy4xNS0xLjIxLjM4LTIuNzMuNS0zLjM4LjEyLS42Ny4zNS0zLjk4LjUtNy4zNS42OC0xNC44Mi0xLjA3LTI3LjYzLTUuNjUtNDEuMzItMy41Ny0xMC43MS04LjY1LTIwLjM2LTE1LjktMzAuMzYtMS45Mi0yLjY0LTIuMS0zLjQyLTEuMDUtNC4yNS43OC0uNjIuNzUtLjYyIDUuMS0uMTUiLz48L3N2Zz4K";

export type DuskLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** DUSK, brand colour #E2DFE9. */
export function DuskLogo({ size = 48, alt = "DUSK", style, ...props }: DuskLogoProps) {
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

export default DuskLogo;
