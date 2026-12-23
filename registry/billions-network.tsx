// Billions Network logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48ZyBmaWxsPSJub25lIj48cGF0aCBmaWxsPSIjMDA0NmZmIiBkPSJNMTU5IDYwYzI3IDAgNDkgMjIgNDkgNDl2NS42aDEwYTkuOCA5LjggMCAwIDEgMCAxOS42aC0xMFYxNTJhMzcgMzcgMCAwIDEtMzYuNyAzNi44SDc4LjlBMzcgMzcgMCAwIDEgNDIgMTUydi0xNy44SDMyYTkuOCA5LjggMCAwIDEgMC0xOS42aDEwdi01LjVhNDkuMiA0OS4yIDAgMCAxIDgzLTM1LjdBNDkgNDkgMCAwIDEgMTU4LjkgNjAiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNNzIuNiAxMDlhMTguNiAxOC42IDAgMCAxIDM3LjEgMHYzN2MwIDYuOC01LjUgMTIuMy0xMi4zIDEyLjNIODVjLTYuOCAwLTEyLjQtNS41LTEyLjQtMTIuM3oiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNOTcuNCAxNTB2OC4ySDg1VjE1MHptNC4xLTQuMVYxMDlhMTAuMyAxMC4zIDAgMSAwLTIwLjYgMHYzNi44YzAgMi4yIDEuOSA0IDQuMSA0djguM2gtLjNhMTIuNCAxMi40IDAgMCAxLTEyLTEyVjEwOWMwLTEwLjMgOC4zLTE4LjYgMTguNS0xOC42aC41YzEwIC4zIDE4IDguNSAxOCAxOC42djM3LjFhMTIuNCAxMi40IDAgMCAxLTEyIDEyaC0uM1YxNTBjMi4zIDAgNC4xLTEuOSA0LjEtNC4xIi8+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTE0MC40IDEwOWExOC42IDE4LjYgMCAwIDEgMzcuMSAwdjM3YzAgNi44LTUuNSAxMi4zLTEyLjQgMTIuM2gtMTIuM2MtNi45IDAtMTIuNC01LjUtMTIuNC0xMi4zeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNjUuMSAxNTB2OC4yaC0xMi4zVjE1MHptNC4yLTQuMVYxMDlhMTAuMyAxMC4zIDAgMSAwLTIwLjcgMHYzNi44YzAgMi4yIDEuOSA0IDQuMiA0djguM2gtLjRhMTIuNCAxMi40IDAgMCAxLTEyLTEyVjEwOWMwLTEwLjMgOC4zLTE4LjYgMTguNS0xOC42aC41YzEwIC4zIDE4LjEgOC41IDE4LjEgMTguNnYzNy4xYTEyLjQgMTIuNCAwIDAgMS0xMiAxMmgtLjRWMTUwYzIuMyAwIDQuMi0xLjkgNC4yLTQuMSIvPjwvZz48L3N2Zz4K";

export type BillionsNetworkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Billions Network, brand colour #0046FF. */
export function BillionsNetworkLogo({ size = 48, alt = "Billions Network", style, ...props }: BillionsNetworkLogoProps) {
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

export default BillionsNetworkLogo;
