// ZEROBASE logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMDBkMGVjIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBkPSJNMTE3LjggNTIuM2E3MSA3MSAwIDAgMC02My4xIDU1LjQgODUgODUgMCAwIDAgMCAzNC42IDcxIDcxIDAgMCAwIDQxLjYgNTAuMSA3OSA3OSAwIDAgMCA1NS44IDEgNzEgNzEgMCAwIDAgNDQuMi01MWMyLjMtMTEgMi4zLTIzLjkgMC0zNC44YTcxIDcxIDAgMCAwLTYzLjYtNTUuM2MtMy4yLS4zLTExLjgtLjMtMTUgMG0xNyAyMGE0OSA0OSAwIDAgMSA0MCAzNi41IDY2IDY2IDAgMCAxIDEgMjguNSA1MSA1MSAwIDAgMS0yNy41IDM2LjIgNDggNDggMCAwIDEtMjMgNC45Yy03LjggMC0xMi40LS44LTE4LjctMy4yQTUyIDUyIDAgMCAxIDc0IDEyNWMwLTI3LjUgMTcuMi00OC45IDQyLjYtNTIuOGwzLjItLjVhOTQgOTQgMCAwIDEgMTUgLjVtLTExIDIyLjgtMS43IDIuOC00IDctNC4xIDcuMi03LjUgMTMuMmMtMTAuMiAxNy44LTkuNyAxNy05LjIgMTcuNC4zLjIgNy40LjMgMjcuNS4zbDI3LS4xLjEtLjZxMC0uNy0uOC0yLjJsLTE3LjMtMzAuMi00LjctOC40Yy00LjItNy4yLTQuNi03LjgtNS40LTYuNSIvPjwvc3ZnPgo=";

export type ZerobaseLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** ZEROBASE, brand colour #00D0EC. */
export function ZerobaseLogo({ size = 48, alt = "ZEROBASE", style, ...props }: ZerobaseLogoProps) {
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

export default ZerobaseLogo;
