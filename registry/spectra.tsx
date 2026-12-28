// Spectra logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iIzcyZjZhMyIgcng9IjExMiIvPjxwYXRoIGQ9Ik0zNjUuOSAxMDFoLTEwMWExNDYgMTQ2IDAgMCAwLTE0NS44IDE0NnYzOC4yYTIgMiAwIDAgMCAxLjggMS44aDIwLjNxMS43LS4xIDEuOC0xLjh2LTM4LjNhMTIyIDEyMiAwIDAgMSAxMjItMTIyaDEzNmMxLjQgMCAyLjMtMS40IDEuNS0yLjZhNDIgNDIgMCAwIDAtMzYuNy0yMS4yIi8+PHBhdGggZD0iTTQyMi43IDE3MGEyIDIgMCAwIDAtMS44LTEuNUgyNzJhOTEgOTEgMCAwIDAtOTAuOCA5MC45djM1LjlhMiAyIDAgMCAwIDEuNyAxLjdoMTVhNyA3IDAgMCAwIDcuMi03di0zMC42YzAtMzcgMzAtNjcgNjctNjdoMTUxcTEuOS0uMiAxLjktMS44Yy0uNC01LjgtMS0xMy0yLjMtMjAuNk0xNDYgNDExaDEwMWExNDYgMTQ2IDAgMCAwIDE0NS44LTE0NnYtMzguMmEyIDIgMCAwIDAtMS44LTEuOGgtMjAuM2EyIDIgMCAwIDAtMS44IDEuOHYzOC4zYTEyMiAxMjIgMCAwIDEtMTIyIDEyMkgxMTFhMS43IDEuNyAwIDAgMC0xLjUgMi41QTQyIDQyIDAgMCAwIDE0NiA0MTEiLz48cGF0aCBkPSJNODkuMyAzNDJxLjQgMS40IDEuOCAxLjVIMjQwYTkxIDkxIDAgMCAwIDkwLjgtOTAuOXYtMzUuOWEyIDIgMCAwIDAtMS43LTEuN2gtMTVhNyA3IDAgMCAwLTcuMiA3djMwLjZjMCAzNy0zMCA2Ny02NyA2N0g4OXEtMS44LjItMS45IDEuOGMuNCA1LjggMSAxMyAyLjMgMjAuNiIvPjwvc3ZnPgo=";

export type SpectraLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Spectra, brand colour #72F6A3. */
export function SpectraLogo({ size = 48, alt = "Spectra", style, ...props }: SpectraLogoProps) {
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

export default SpectraLogo;
