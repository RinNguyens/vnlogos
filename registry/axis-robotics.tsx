// Axis Robotics logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmVmZWZlIiBkPSJtNjIuNDUgNTEuNTUgMTUuMTMtMjYuNTYgNC4yNSAyLjQ5TDY2LjcgNTQuMDNsNDQuMTQtMjUuODMgMi40NSA0LjMtNDQuMTQgMjUuODVIMTIwdjQuOTdINjkuMTZsMjYuMiAxNS4zNC0yLjQ2IDQuMy0yNi4yLTE1LjMyIDI1LjQ5IDQ0Ljc1LTQuMjUgMi41LTI1LjQ5LTQ0Ljc2djUxLjU0aC00LjlWNzAuMTJMNDIuNDEgOTYuNjhsLTQuMjUtMi40OUw1My4zIDY3LjYzIDkuMTUgOTMuNDggNi43IDg5LjE2bDQ0LjE0LTI1Ljg0SDB2LTQuOTdoNTAuODRsLTI2LjItMTUuMzMgMi40Ni00LjMyIDI2LjIgMTUuMzRMMjcuOCA5LjI4bDQuMjYtMi40OSAyNS40OCA0NC43NlYwaDQuOTF6IiBzdHlsZT0iZGlzcGxheTpibG9jayIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzMuMDggMzEuOClzY2FsZSgxLjUzNTkzKSIvPjwvc3ZnPgo=";

export type AxisRoboticsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Axis Robotics, brand colour #000000. */
export function AxisRoboticsLogo({ size = 48, alt = "Axis Robotics", style, ...props }: AxisRoboticsLogoProps) {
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

export default AxisRoboticsLogo;
