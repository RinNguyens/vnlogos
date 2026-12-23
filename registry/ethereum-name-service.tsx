// Ethereum Name Service logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMDA4MGJkIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZjZmNmY2IiBkPSJtMTIzLjUgNTYuNC0zOC42IDYzLjVxLS42LjgtMS40LjFjLTMuNC00LTE2LTIxLjItLjQtMzYuOGExNzEgMTcxIDAgMCAxIDM5LjMtMjhjLjctLjQgMS41LjUgMSAxLjJtLTIgMTM4LjNjLjcuNiAxLjctLjQgMS4yLTEuMWE1ODUxIDU4NTEgMCAwIDEtNDEuMy02My40Yy0zLjktNi40LTExLjYtMTcuMi0xMi4yLTI2LjMgMC0xLTEuNC0xLjEtMS43LS4zbC0xLjUgNUE1OSA1OSAwIDAgMCA4OSAxNzJ6bTUuMy0xLjEgMzguNi02My41cS42LS44IDEuNC0uMWMzLjMgNCAxNiAyMS4yLjMgMzYuOGExNzEgMTcxIDAgMCAxLTM5LjIgMjhjLS44LjQtMS42LS41LTEuMS0xLjJtMi4xLTEzOC4zYy0uNy0uNi0xLjcuMy0xLjIgMS4xIDguNyAxMy4xIDM3LjMgNTYuOCA0MS4zIDYzLjMgMy45IDYuNSAxMS42IDE3LjIgMTIuMiAyNi40IDAgMSAxLjMgMS4xIDEuNy4zbDEuNS01YTU5IDU5IDAgMCAwLTIzLjItNjMuNnoiLz48L3N2Zz4K";

export type EthereumNameServiceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Ethereum Name Service, brand colour #0080BD. */
export function EthereumNameServiceLogo({ size = 48, alt = "Ethereum Name Service", style, ...props }: EthereumNameServiceLogoProps) {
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

export default EthereumNameServiceLogo;
