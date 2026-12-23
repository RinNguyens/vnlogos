// Yield Basis logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZjFmMGVlIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMGYwZjBmIiBkPSJNNDkuMSA0Mi41cS00LjUuMy02LjEgNC4xbC0uNiAxLjN2NjQuN2wuNiAxLjNxLjYgMS40IDEuNiAyLjNjMi4xIDItLjYgMS44IDM2LjUgMS45IDMwLjUgMCAzMy40IDAgMzQuMi41IDEuOC44IDIuNCAyLjYgMS41IDQuNC0uNS44LTExIDExLjUtMzcgMzcuNS0yNC45IDI1LTM2LjQgMzYuNy0zNi44IDM3LjRhNyA3IDAgMCAwIDEuNSA3LjggNyA3IDAgMCAwIDcuNiAxLjNjLjctLjQgOS04LjYgMjYuMi0yNS42IDEzLjgtMTMuOCAyNS42LTI1LjQgMjYuMi0yNS44IDMuMy0yLjMgNi0zLjEgOS45LTMuMSA4IDAgMTQuOCA1IDE2LjkgMTIuNy41IDEuOS41IDIuMy42IDE4LjYgMCA5LjEuMSAxNy4xLjIgMTcuOGE3IDcgMCAwIDAgNCA1LjVsMS4zLjVoMzIuMmMzMS4yIDAgMzIuMyAwIDMzLjUtLjRhNyA3IDAgMCAwIDQtMy44bC41LTEuM3YtNjQuN2wtLjYtMS4zYy0uMy0uNy0xLTEuOC0xLjYtMi4zLTIuMS0yIC43LTEuOC0zNi43LTEuOS0zMS4zIDAtMzMuNCAwLTM0LjEtLjUtMS43LS45LTIuMi0yLjctMS4zLTQuNC4zLS44IDEwLjktMTEuNSAzNi44LTM3LjUgMjUtMjUgMzYuNS0zNi43IDM2LjktMzcuNGE3IDcgMCAwIDAtMS4zLTcuNiA3IDcgMCAwIDAtNy44LTEuNWMtLjcuNC05IDguNS0yNi4yIDI1LjZhMTMzMCAxMzMwIDAgMCAxLTI2LjIgMjUuOCAxNiAxNiAwIDAgMS05LjggMy4xYy04LjEgMC0xNC45LTUtMTctMTIuNy0uNS0xLjktLjUtMi41LS43LTE5LjhsLS4xLTE3LjktLjctMS4xYTcgNyAwIDAgMC0zLjMtM2wtMS4zLS42SDQ5LjEiLz48L3N2Zz4K";

export type YieldBasisLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Yield Basis, brand colour #0F0F0F. */
export function YieldBasisLogo({ size = 48, alt = "Yield Basis", style, ...props }: YieldBasisLogoProps) {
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

export default YieldBasisLogo;
