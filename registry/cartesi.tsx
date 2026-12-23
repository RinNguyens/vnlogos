// Cartesi logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMDBmNmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBkPSJNMTI4LjMgMjguMmMtMy40IDMuMi01My4zIDU0LjQtNTMuMiA1NC42czUuNC40IDIwLjQuNXEyMC4yIDAgMjAuNS4zYy4yLjMgMSAyLjQgNC4zIDExLjhsMi4yIDYuMyAxLjUgNC4zYzEuNyA1LjMgMyA4LjUgMy41IDguNS4zIDAgMjYtMjYuMiAyNi4zLTI2LjguMi0uNS0uMS0xLjQtMS4yLTQuMmwtOC40LTIwLjQtNC05LjYtNC4yLTEwLjQtNC4zLTEwLjVjLTItNS4xLTIuMy01LjUtMy40LTQuNE0yNS44IDk0LjZjLS4zLjMtLjEuOSAyLjQgOGwxLjUgNC4yIDEuNiA0LjQgMS41IDQuMyAxLjUgNC4zIDEuNSA0LjEgMyA4LjYgMS41IDQuMyAxLjUgNC4xIDEuNCA0LjIgMi4xIDYgMS43IDQuM2MuMy4zIDQgLjMgMjAuMy4zaDE5LjlsNi42LTYuNmE1NzAgNTcwIDAgMCAwIDI0LjYtMjUuNWMuMS0uNiAwLTEuMS0yLjQtNy44bC0zLTguNS0xLjUtNC4zYTcwIDcwIDAgMCAwLTMuMi04LjNjLS4zLS40LTIuMi0uNS00MS4zLS41LTMzIDAtNDEgLjEtNDEuMi40bTEzMC40IDYuM2EzNTEgMzUxIDAgMCAwLTI0LjcgMjUuOGw1LjMgMTUuNSAxLjQgNC4yIDEuNiA0LjNjMS4zIDMuOSAxLjUgNC40IDEuOSA0LjcuNS41IDgyLjEuNSA4Mi42IDBxLjItLjQuMS0uNmEzMzIgMzMyIDAgMCAxLTYuNC0xOGwtMy04LjYtMy04LjQtMy04LjUtMy04LjVhODIgODIgMCAwIDAtMy04LjJjLS4yLS4zLTQtLjMtMjAuMi0uM2gtMjB6bS00Ni44IDQ3LjhjLTcuMSA3LjItMTMgMTMuNC0xMy4yIDEzLjdzLjEgMS4zIDEuMyA0LjFsOC4zIDIwLjMgNCA5LjcgNC4yIDEwLjQgNC4zIDEwLjVjMi4xIDUuMiAyLjMgNS41IDMuNSA0LjMgNC40LTQuMiA1My4yLTU0LjMgNTMuMS01NC41IDAtLjItNS4xLS4zLTIwLjMtLjQtMTEuMS0uMS0yMC4zLS4yLTIwLjUtLjQtLjMtLjEtLjQtLjYtMS44LTQuNWwtOC0yMi45Yy0xLTIuNS0xLjMtMy4zLTEuNy0zLjQtLjEgMC02LjEgNS44LTEzLjIgMTMiLz48L3N2Zz4K";

export type CartesiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Cartesi, brand colour #00F6FF. */
export function CartesiLogo({ size = 48, alt = "Cartesi", style, ...props }: CartesiLogoProps) {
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

export default CartesiLogo;
