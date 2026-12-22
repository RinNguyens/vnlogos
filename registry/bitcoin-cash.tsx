// Bitcoin Cash logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzBhYzE4ZSIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0xMTcuOCA0Ny4yLTcuMiAxLjljLTIuNS42LTMgLjgtMy4zIDEuMi0uNi43LS42LjguOCA2bDMuNiAxNC4ycS4zIDEuNS0yIDIuMmMtNyAxLjctNy41IDEuNy04IDEuM3MtLjctLjctMS40LTMuNmwtMS4yLTQuOC0xLjQtNS40Yy0xLjQtNS40LTEuNi02LTItNi41LS42LS43IDAtLjgtOS43IDEuNy0zLjMgMS0zLjUgMS4yLTIuOCA0bC44IDMuMiAxIDMuOSAyIDhjLjggMi45LjggMy42LS4xIDQuMWwtNSAxLjQtMTcuNCA0LjVjLTIuNy43LTMgMS0zIDIgMCAuNiAyLjYgMTEgMyAxMS44LjQgMS4xIDEgMS4yIDMuMi42IDkuMy0yLjUgMTEuMi0yLjYgMTMuOC0uNiAxLjggMS4zIDIgMiA0IDkuN2w0LjEgMTUuOSA5LjIgMzUuNXExLjYgNS40LTIuNCA3LjMtMSAuNi02IDEuOGMtMy42IDEtNCAxLTQuMyAxLjgtLjMuNy0uMiAxLjcuMyA3LjhsLjUgNC44Yy4yIDIgLjIgMi4zLjUgMi42LjYuNy44LjcgNS0uNGwxMS0yLjggNi4yLTEuNmMzLjctMSA0LTEgNC42LS4zLjMuNC42IDEuMiAyLjggOS43IDIuNyAxMC43IDIuNiAxMC40IDMuMiAxMC45cy41LjYgNi42LTFjNS42LTEuNCA1LjYtMS40IDYtMnMuNS0uMi0xLjgtOWMtLjMtMS4xLTEtMy42LTEuNC01LjdsLTEuMi00LjZxLS43LTIuMy40LTNjLjQtLjIgNy44LTIgOC41LTIgMSAwIDEuMy4zIDIuNSA0LjlsMS41IDYgMS41IDZjMS4yIDQuOCAxLjQgNC45IDQgNC4ycTUuMi0xLjQgNy4zLTEuOGMzLjEtLjggMy40LTEuMiAyLjctMy43bC0uNy0yLjktMy41LTEzLjVjLS41LTEuOC0uNS0yLS4zLTIuNnEuNC0uNyAyLjQtMS4zYzMuNy0xIDguOC0zIDEyLjItNSAxMy03LjMgMTktMTguNCAxNy0zMS44LTEuMy05LjctMTAuOS0xOS41LTIyLTIyLjUtMy4xLS45LTMuMi0xLTEuNS0zLjFxNC44LTUuNSA1LjQtMTIuNWEyNiAyNiAwIDAgMC0yLjUtMTIuNHEtOC0xNi40LTMzLjQtMTMuNmMtMi44LjMtMy43LjMtNCAwLS42LS42LS40IDAtMy42LTEyLjQtMS00LTItNy41LTIuMi03LjhxLS41LTEuMi0yLjMtLjdtMTEuOCAzOWM2LjYgMSAxMS4zIDUuNiAxMS42IDExLjNxMSAxMy0yMC44IDE3LjdjLTUuNiAxLjMtNi41IDEuNC03LjEgMS0uNy0uMy0uNy0uMy0yLjMtNi41bC0yLTcuNy0yLTcuMmMtMS0zLjctMS00LS41LTQuNXMyLTEgOC4xLTIuN2E2OCA2OCAwIDAgMSA4LjMtMS41YzEuMS0uMiA1LjYgMCA2LjcgMG0xNS43IDM5LjZjNy43IDEgMTIuNCA1LjcgMTIuNCAxMi4zIDAgMTAtOCAxNi4zLTI1LjUgMjAtNy41IDEuNy03LjYgMS43LTguMiAxLjEtLjUtLjQtLjYtLjctMS40LTMuOGwtMS4xLTQtMS0zLjgtMi03LjUtMS0zLjgtLjgtM3EtLjYtMS45IDAtMi42Yy40LS41LjktLjYgNS40LTEuOWE2MSA2MSAwIDAgMSAyMy4yLTMiLz48L3N2Zz4K";

export type BitcoinCashLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Bitcoin Cash, brand colour #0AC18E. */
export function BitcoinCashLogo({ size = 48, alt = "Bitcoin Cash", style, ...props }: BitcoinCashLogoProps) {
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

export default BitcoinCashLogo;
