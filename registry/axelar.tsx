// Axelar logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBkPSJNNzIuMyA0Ny42Yy05IDguNi0xMC4zIDEwLjEtMTAgMTAuOWwyNy4zIDI3LjJjMjYuOCAyNi42IDI3LjMgMjcuMSAyOS4zIDI4IDMuNSAxLjggNi40IDIuMiAxMCAxLjNzNC40LTEuNiAxMC44LTcuOWMxNC42LTE0LjIgNDktNDguNyA0OS00OS4xIDAtLjctMTkuNi0yMC0yMC0xOS44cy0xMCA5LjctMjEuNyAyMS4zYy0xMS43IDExLjUtMjEuMyAyMS0yMS41IDIxcy05LjgtOS41LTIxLjUtMjFMODIuNCAzOC4yYTYzIDYzIDAgMCAwLTEwLjIgOS4zbS0xNSAxNC45YTI4OSAyODkgMCAwIDAtMTkuMSAxOS43Yy4xLjIgOS44IDEwIDIxLjQgMjEuNUw4MC44IDEyNWMwIC4xLTkuNiA5LjgtMjEuMyAyMS40YTQ3NSA0NzUgMCAwIDAtMjEuMiAyMS43YzAgLjYgMTguMyAxOSAxOS40IDE5LjZxLjUuMy45LjFhMzAzOCAzMDM4IDAgMCAwIDU1LjUtNTYgMTQgMTQgMCAwIDAtMS40LTE1LjdDMTExLjIgMTE0LjQgNTguNiA2MiA1OC40IDYyek0xNjUgODkuMmMtMjYgMjYtMjcuMyAyNy4yLTI4LjIgMjlhMTQgMTQgMCAwIDAgMSAxNS4zYzEuMiAxLjUgNTQuNiA1NC41IDU1IDU0LjVzMjAtMTkuNiAyMC0yMGMwLS4yLTkuNi05LjktMjEuMy0yMS41YTU5NiA1OTYgMCAwIDEtMjEuMi0yMS42YzAtLjIgOS4yLTkuNyAyMS4yLTIxLjZhOTEzIDkxMyAwIDAgMCAyMS4zLTIxLjVBMzQxIDM0MSAwIDAgMCAxOTIuNyA2MmMtLjMgMC0xMS4yIDEwLjctMjcuNyAyNy4yTTEyMS40IDEzNWMtMy43IDEuMi0yLjkuNC0yOC45IDI2LjJsLTI3LjQgMjcuMy0zLjEgMy4xLjQuN2E1NDUgNTQ1IDAgMCAwIDE5LjMgMTkuMmwuOC0uMWMuNC0uMiA5LjItOC45IDE5LjgtMTkuM2EzMTMgMzEzIDAgMCAxIDIzLjItMjIuN2MuMiAwIDkuOSA5LjUgMjEuNiAyMS4xYTU2MSA1NjEgMCAwIDAgMjEuNyAyMS4xYy41LS4xIDIwLTE5LjMgMjAtMTkuN3MtMTkuOS0yMC4zLTQwLjctNDAuOGMtMTMuNC0xMy4zLTE0LjMtMTQuMi0xNi4xLTE1YTE0IDE0IDAgMCAwLTEwLjYtMS4xIi8+PC9zdmc+Cg==";

export type AxelarLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Axelar, brand colour #000000. */
export function AxelarLogo({ size = 48, alt = "Axelar", style, ...props }: AxelarLogoProps) {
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

export default AxelarLogo;
