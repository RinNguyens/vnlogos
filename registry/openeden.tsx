// OpenEden logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48ZyBmaWxsPSJub25lIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzLjEgMy4xKXNjYWxlKDEuMDEwMzQpIj48ZyBmaWxsPSIjMTgxZDI3IiBjbGlwLXBhdGg9InVybCgjb3BlbmVkZW4tY2xpcDBfMTg1MDhfMjU2MykiPjxwYXRoIGQ9Ik0xODQuNyAxNjdhODAgODAgMCAwIDEtMTI5LjQgMGwyNi41LTE5LjNhNDcuMiA0Ny4yIDAgMCAwIDc2LjQgMHpNNDAgMTIwYTgwIDgwIDAgMCAxIDE2MCAwaC0zMi44YTQ3LjIgNDcuMiAwIDAgMC05NC40IDB6Ii8+PC9nPjxkZWZzPjxjbGlwUGF0aCBpZD0ib3BlbmVkZW4tY2xpcDBfMTg1MDhfMjU2MyI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGgyNDB2MjQwSDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PC9nPjwvc3ZnPgo=";

export type OpenedenLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** OpenEden, brand colour #181D27. */
export function OpenedenLogo({ size = 48, alt = "OpenEden", style, ...props }: OpenedenLogoProps) {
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

export default OpenedenLogo;
