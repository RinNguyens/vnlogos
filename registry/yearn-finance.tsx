// yearn.finance logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMDU1N2Y5IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48ZyBmaWxsPSIjZmZmIj48cGF0aCBkPSJtMTkwLjEgMTA1LjYtMjIuNCAyMmE0MyA0MyAwIDAgMS0xMS4yIDQzIDQ0LjYgNDQuNiAwIDAgMS02Mi43IDAgNDMgNDMgMCAwIDEtMTEtNDNsLTIyLjUtMjJhNzEgNzEgMCAwIDAtOSAzNC41YzAgMzkuOCAzMy4xIDcyLjEgNzQgNzIuMVMxOTkgMTgwIDE5OSAxNDAuMWE3MSA3MSAwIDAgMC05LTM0LjUiLz48cGF0aCBkPSJNMTEwLjQgMTU0LjVIMTQwdi00Nmw1MC4zLTQ5LTIxLTIwLjQtNDQgNDMtNDQuMy00My0yMC44IDIwLjMgNTAuMiA0OS4yeiIvPjwvZz48L3N2Zz4K";

export type YearnFinanceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** yearn.finance, brand colour #0557F9. */
export function YearnFinanceLogo({ size = 48, alt = "yearn.finance", style, ...props }: YearnFinanceLogoProps) {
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

export default YearnFinanceLogo;
