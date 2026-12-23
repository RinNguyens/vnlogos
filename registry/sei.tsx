// Sei logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48ZyBmaWxsPSIjNjAwMDE0Ij48cGF0aCBkPSJNMTU3IDE4My44YTE1IDE1IDAgMCAxIDE5LjggMGwxMS40IDEwLjRhOTMuNCA5My40IDAgMCAxLTEyNi4zLjJsMTEuNi0xMC42YTE1IDE1IDAgMCAxIDE5LjkgMGwxMC4xIDkuM2EzMiAzMiAwIDAgMCA0My4zIDB6Ii8+PHBhdGggZD0iTTEyNSAzMS4zYzI0LjQgMCA0Ni42IDkuMyA2My4zIDI0LjZMMTg3IDU3bC0xMC4xIDkuMmExNSAxNSAwIDAgMS0yMCAwbC0xMC05LjItLjQtLjNhMzIgMzIgMCAwIDAtNDMgLjNMNzcuNyA4MC43bDExLjYgMTIuOCAyNi0yMy42YTE1IDE1IDAgMCAxIDE5LjkgMGwxMC4xIDkuMmEzMiAzMiAwIDAgMCA0My4zIDBsMTAuMS05LjIgMS40LTEuMWE5MyA5MyAwIDAgMSAwIDExMi42TDE4OC40IDE3MWEzMiAzMiAwIDAgMC00My4zIDBsLTEwLjEgOS4yYTE1IDE1IDAgMCAxLTE5LjkgMEwxMDUgMTcxbC0uMy0uM2EzMiAzMiAwIDAgMC00MyAuM2wtMTEuNiAxMC42YTkzIDkzIDAgMCAxLTE3LTM3LjFsMTkuNC0xNy42YTE1IDE1IDAgMCAxIDE5LjkgMGwxMC4yIDkuMmEzMiAzMiAwIDAgMCA0My4yIDBsMTAuMS05LjJhMTUgMTUgMCAwIDEgMjAgMGwyNS45IDIzLjYgMTEuNy0xMi45LTI2LTIzLjZhMzIgMzIgMCAwIDAtNDMuMiAwbC0xMC4yIDkuM2ExNSAxNSAwIDAgMS0xOS45IDBsLTEwLTkuMy0uMy0uMmEzMiAzMiAwIDAgMC00MyAuMmwtOS42IDguOUE5NCA5NCAwIDAgMSAxMjUgMzEuMyIvPjwvZz48L3N2Zz4K";

export type SeiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Sei, brand colour #600014. */
export function SeiLogo({ size = 48, alt = "Sei", style, ...props }: SeiLogoProps) {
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

export default SeiLogo;
