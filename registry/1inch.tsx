// 1INCH logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MCA0MCI+PHBhdGggZD0iTTQwIDBIMHY0MGg0MHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTMgMzAuMzRoMTR2LTIuOTVoLTUuMTZWOS42NmgtMy4wNmMtLjEyIDIuNDgtLjgzIDMuMS00LjIyIDMuMUgxM3YyLjgzaDUuMTZ2MTEuOEgxM3pNMjguNDggMTUuNlY5LjY1aC0yLjk1djUuOTN6bTUuMTkgMFY5LjY1aC0yLjk1djUuOTN6Ii8+PC9zdmc+Cg==";

export type Logo1inchProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** 1INCH, brand colour #000000. */
export function Logo1inch({ size = 48, alt = "1INCH", style, ...props }: Logo1inchProps) {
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

export default Logo1inch;
