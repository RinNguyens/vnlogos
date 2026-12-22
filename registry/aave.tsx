// Aave logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjQuOSIgY3k9IjEyNC45IiByPSIxMjQuOSIgZmlsbD0iIzkzOTFmNyIvPjxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTExOS4xIDMwLjZhOTcgOTcgMCAwIDAtNDEgMTEuOCAxMDAgMTAwIDAgMCAwLTQzLjMgNDkuMWwtLjggMi4yYTg2IDg2IDAgMCAwLTYgMzAuNGwtLjEgNC44aDExLjhxMTEuOCAwIDEyLjItLjIuMi0uMy40LTIuOWE4MSA4MSAwIDAgMSA1LTI0IDc0IDc0IDAgMCAxIDI4LjItMzUgNzEgNzEgMCAwIDEgMTA1LjEgMzMuNiA3NyA3NyAwIDAgMSA1LjQgMjMuOHEuMyA0LjMuNiA0LjZjLjIuMSA1LjYuMiAxMiAuMiAxMC4zIDAgMTEuOSAwIDEyLjItLjRhOTkgOTkgMCAwIDAtNDEuMi04MC40QTEwMiAxMDIgMCAwIDAgMTUzLjEgMzVhOTQgOTQgMCAwIDAtMzQtNC40TTk2IDkyLjFsLTIuMi42Yy00LjMgMS05IDQuNC0xMS41IDguMkExOS43IDE5LjcgMCAwIDAgOTMgMTMwLjVjMi41LjkgOC45LjkgMTEuMyAwYTE5LjcgMTkuNyAwIDAgMC0uNS0zNy44Yy0xLjgtLjUtNi43LS44LTcuOC0uNm01MS40IDBxLTEwLjUgMi4yLTE1IDExYTE5LjYgMTkuNiAwIDAgMCAxMS44IDI3LjNjMi45IDEgOC44IDEgMTEuNS4xYTIwIDIwIDAgMCAwIDEzLjctMjIuMSAyMCAyMCAwIDAgMC0xNC0xNS42Yy0xLjktLjYtNi42LTEtOC0uNyIvPjwvc3ZnPgo=";

export type AaveLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Aave, brand colour #9391F7. */
export function AaveLogo({ size = 48, alt = "Aave", style, ...props }: AaveLogoProps) {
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

export default AaveLogo;
