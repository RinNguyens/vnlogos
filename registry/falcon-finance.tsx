// Falcon Finance logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZWZlZmVmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMWQxZDFmIiBkPSJNMTYzLjYgMzguOGMtOC4yLjgtMTYuNyA0LjktMjMuNiAxMS42QTYyIDYyIDAgMCAwIDEyMy41IDc4bC0xLjMgMy42Yy0uMi4yLTIgLjMtNy41LjMtOC4yIDAtNy41LS4yLTguMyAyLjVsLTEuOSA2LjFjLS41IDEuNC0uNCAxLjQgNy40IDEuNCA4IDAgNy44IDAgNy4zIDEuOGwtLjUgMmMwIC42LS40IDEuOC0uNSAyLjdsLS43IDIuOC0uNiAyLjctMS45IDguMS0uNiAyLjgtLjcgMi43LS42IDIuNy0uNiAyLjYtLjYgMi43LTEuMSA1LS41IDIuMS0uNyAyLjctLjYgMi42LS45IDMuOC0xLjIgNS4zLTEgNC4yLTEuMyA1LjMtMS41IDYuNC0xLjYgNi42LTIuMiA4LjQtLjYgMi40YzAgLjUtLjQgMS42LS42IDIuM2wtLjYgMi4zLS41IDEuNi0xLjEgMy44Yy0xLjkgNi0zLjYgOC40LTYuNCA5LjNsLTEuNC40LTEuNi0uOGMtMS4zLS43LTIuNS0xLjctNS44LTUuMS00LjYtNC42LTYuMi01LjctOS02LjQtMi42LS42LTUuNiAwLTguMSAxLjctNy41IDQuOC02LjcgMTUuNyAxLjMgMTkuOSAzLjMgMS43IDQuMyAyIDguOCAyIDYgMCA4LjgtLjcgMTUuNS0zLjggNS0yLjMgMTMuNi04LjcgMTguOS0xNGE5MCA5MCAwIDAgMCAyMy4zLTQzLjFsMS0zLjEuNy0yLjcgMy4zLTExLjdhNjE4IDYxOCAwIDAgMCA2LjgtMjdsMS4yLTQuNmMxLjgtNy42IDIuMS04LjggMi41LTkuMWEzNCAzNCAwIDAgMSA3LjYtLjNjNy45IDAgNy42IDAgOC0xLjZsLjYtMi40LjctMi4xLjUtMmMuNS0yIC43LTEuOS03LjQtMS45LTYgMC03LjEgMC03LjQtLjRzLS4yLTEuMiAxLjctOC42bDEuMy01LjIgMy4zLTExLjJjMy05LjEgNy44LTEzLjggMTEuMy0xMSAxLjUgMS4xIDEuOCAyLjEgMS44IDdzLjIgNiAxLjQgOGExMCAxMCAwIDAgMCAxMi4zIDQuM2M2LjMtMi40IDguNS0xMSA0LjYtMTguMmExOCAxOCAwIDAgMC04LjYtNi43IDM4IDM4IDAgMCAwLTE1LTEuMiIvPjxwYXRoIGZpbGw9IiNmOTZkMzAiIGQ9Ik0xNTQuMSAxODhhMTIgMTIgMCAxIDAgMTUgMTQuNCAxMiAxMiAwIDAgMC0xNS0xNC40Ii8+PC9zdmc+Cg==";

export type FalconFinanceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Falcon Finance, brand colour #EFEFEF. */
export function FalconFinanceLogo({ size = 48, alt = "Falcon Finance", style, ...props }: FalconFinanceLogoProps) {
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

export default FalconFinanceLogo;
