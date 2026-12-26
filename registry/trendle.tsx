// Trendle logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iI2RjZmY0YiIgcng9IjExMiIvPjxwYXRoIGQ9Ik0xMzYgMTM5djExMi44aDExNC41bC0zLjMgNS40LTEwLjkgMTkuOS0xMy4xIDI0LjItMTAuOSAxOS45LTQuMiA3LjktMTEuMiAyMC41LTIuNCA0LjItOS41IDE3LjVjLTIuNCA0LjMtMS43IDMuNy0yLjkgNy42aDE0OC43bC0xNi0yOC4zLTIuOC00LjctMTYtMjguNy0xMS43LTIwLjItMTEuOC0yMC44LTEzLjYtMjQuNEgzNzZWMTM5eiIvPjwvc3ZnPgo=";

export type TrendleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Trendle, brand colour #DCFF4B. */
export function TrendleLogo({ size = 48, alt = "Trendle", style, ...props }: TrendleLogoProps) {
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

export default TrendleLogo;
