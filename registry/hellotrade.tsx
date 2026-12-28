// HelloTrade logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iI2ZkNGMwMCIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0zOTYuNCAxMjguOWMtMjUuMy0xNi02Ny4xIDEuNy0xMDUuNCA0MC43YTUuNyA1LjcgMCAwIDEtOS45LTQuM2MxLjMtMTguOC0yLjYtMzIuNy0xMi40LTM5LTI2LjMtMTYuNS04NC43IDI4LTEzMC40IDk5LjctNDUuNyA3MS42LTYxLjMgMTQzLTM1LjEgMTU5LjcgMjAuNyAxMy4xIDYxLjItMTEuNyA5OS44LTU3LjhhNS44IDUuOCAwIDAgMSAxMC4yIDMuOWMtLjQgMjMuOCA2LjMgNDIuNiAyMC44IDUxLjcgMzQgMjEuNiA5OC0xOCAxNDMtODguMyA0NC44LTcwLjMgNTMuNS0xNDQuOCAxOS41LTE2Ni4zIi8+PC9zdmc+Cg==";

export type HellotradeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** HelloTrade, brand colour #FD4C00. */
export function HellotradeLogo({ size = 48, alt = "HelloTrade", style, ...props }: HellotradeLogoProps) {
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

export default HellotradeLogo;
