// Capricorn logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iIzExMTQxNiIgcng9IjExMiIvPjxnIGZpbGw9IiMxYWVjZGUiPjxwYXRoIGQ9Ik00MDIuNiAyNzEuOSAzODggMjM3aC0zNC41djMxbDE4LjYtNy44IDEyIDI4LjYtMTcuNSAzLjQgMTEuMiAyNi42czM1LjctMjAuOCAyNC44LTQ2Ljh6Ii8+PHBhdGggZD0iTTM5OSAyMTguMnMtNS4yLTQxLTMzLjUtNDFoLTM4bC0yMS44IDQ1LjMtNS4yIDEwLjdoLTI4di0xMC43aDIxLjNsMTQuNy0zMC41LTM5LjgtNDMuMkgzMDZsMTIuOCAyMi4xIDI0LjItNTAuMy00MS41LTE0LjUtMzkuMy03LjhBNzUgNzUgMCAwIDAgMTY4LjggNTV2NC43YTU1LjYgNTUuNiAwIDAgMSA2MC43IDQ0aC0zOC44czExLjIgMjMgMjQuNyAyM2gxNC4ydjE0OC43bC0xNS43IDMxLjQtMTIuMi02LjRhMjUgMjUgMCAwIDEtMTEuNi0xMy41bC0yMi43LTY0LjVzLTMxIDM3LjYtMTMuNyA3MC4zYzAgMC0zMC42LjMtNDYuNCA0OS42bDY1LTE4YTI0IDI0IDAgMCAxIDIxLjggNC40bDYuNCA1LjEtMTQgMjguMy0xLjUgMi45YTY3LjIgNjcuMiAwIDAgMCA2MS4xIDk1LjggNjcuNSA2Ny41IDAgMCAwIDY3LTY0LjkgNjcgNjcgMCAwIDAtMTkuNS00OS44TDI2NSAzNzQuNmEyMC4yIDIwLjIgMCAwIDEtMTAuMiAzOCAyMC4zIDIwLjMgMCAwIDEtMTguOC0yNC4ybDk1LjUtOTUuNGM3LjItNy4zIDExLjMtMTcgMTEuMy0yNy4zdi02NC45aDMxbC0zLjYgMTcuNHoiLz48L2c+PC9zdmc+Cg==";

export type CapricornExchangeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Capricorn, brand colour #1AECDE. */
export function CapricornExchangeLogo({ size = 48, alt = "Capricorn", style, ...props }: CapricornExchangeLogoProps) {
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

export default CapricornExchangeLogo;
