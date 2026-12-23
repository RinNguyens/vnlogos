// Centrifuge logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMDEwMTAxIiBkPSJNMTE2LjMgMzMuNGE5Mi4yIDkyLjIgMCAwIDAtNzYuNyAxMjYuMmMxLjUgMy44IDEuNyA0IDMuOCAzIDQuNy0yIDguNC0zLjggOC40LTQuM2ExMDQgMTA0IDAgMCAxLTUtMTUuOCA4MC40IDgwLjQgMCAwIDEgMTM5LTcwLjFsMS42IDIgMS0uNmEzNiAzNiAwIDAgMCA3LjgtNi43YzAtLjgtMy4xLTQuNS03LjUtOC43YTkxIDkxIDAgMCAwLTcyLjQtMjVtMS43IDI2LjJhNjUuOSA2NS45IDAgMCAwLTEyLjggMTI4LjFjNy42IDIuNCAxNy4zIDMuOCAxOC4zIDIuNi42LS43IDEtMTAuNi40LTExLS4yLS4yLTEuNi0uNC0zLjItLjZhNTMuOCA1My44IDAgMCAxLTQzLjQtNzhBNTQgNTQgMCAwIDEgMTM2IDcyLjRsMi41LjZhNTMgNTMgMCAwIDEgMjUuMiAxNC41YzEuOCAxLjggMy41IDMuMyAzLjcgMy4zczYtNC40IDcuOC02cS43LS44LjgtMS4zYTY3IDY3IDAgMCAwLTU4LTIzLjhtNC42IDI2LjhBMzguNyAzOC43IDAgMSAwIDE1MSAxNTRjMi41LTIuMiAyLjUtMi4zLjktNC41YTg3IDg3IDAgMCAwLTUuNS03Yy0uNy0uNC0xLS4zLTMgMS41YTI1IDI1IDAgMCAxLTE3LjggNy4xIDI2LjIgMjYuMiAwIDEgMSAxOC40LTQ0LjZxMS40IDEuNSAyIDEuNWE2MiA2MiAwIDAgMCA4LjMtNi4zYzEuMy0xLjIgMS4xLTEuNi0yLTQuNGE0MCA0MCAwIDAgMC0yOS42LTEwLjkiLz48L3N2Zz4K";

export type CentrifugeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Centrifuge, brand colour #FFFFFF. */
export function CentrifugeLogo({ size = 48, alt = "Centrifuge", style, ...props }: CentrifugeLogoProps) {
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

export default CentrifugeLogo;
