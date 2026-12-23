// BounceBit logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZjFlZWU5IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBkPSJtMTgzLjYgNjIuNS0uMSAzLjhhNTggNTggMCAwIDEtMTIuMyAzMi40cS00LjQgNS4yLTkuNCAxMGwtNTcuOSA1Ny44YTMwIDMwIDAgMCAwLTguNyAyMWgtMjlsLjEtMy4zYTU5IDU5IDAgMCAxIDE2LjQtMzcuNUwxNDYgODMuNmEzMCAzMCAwIDAgMCA4LjgtMjF6TTE4MiAxNzRxMS42IDYuNyAxLjYgMTMuNWgtMjlhMzAgMzAgMCAwIDAtMjEuNS0yOC42bDIxLjgtMjEuOGE1OSA1OSAwIDAgMSAyNy4yIDM2LjltLTY1LjMtODIuOUw5NSAxMTNhNTkgNTkgMCAwIDEtMjguOC01MC41aDI5YTMwIDMwIDAgMCAwIDIxLjYgMjguNm0tNi40LTI4LjZxMCAzLjIgMS40IDYuMmMzIDYuNSAxMSAxMCAxNy43IDcuNiA1LjktMS45IDEwLTcuOCAxMC0xMy44em0yOSAxMjVhMTQgMTQgMCAwIDAtMy4xLTkgMTQuNiAxNC42IDAgMCAwLTE4LjctMy41IDE1IDE1IDAgMCAwLTcuMiAxMi41eiIvPjwvc3ZnPgo=";

export type BouncebitLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** BounceBit, brand colour #F1EEE9. */
export function BouncebitLogo({ size = 48, alt = "BounceBit", style, ...props }: BouncebitLogoProps) {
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

export default BouncebitLogo;
