// Thena logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZDY0MmRiIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMzkuMSA1NC4xLS42LjZ2OC40YzAgNy42IDAgOC40LjUgOC45cy41LjUgMTAuOS42aDEwLjVsMi4yLjhxOSAyLjggMTIuOSAxMS4yQzc3IDg4LjQgNzcgODYuMSA3NyAxMzl2NDcuOWwuNi42LjYuNmgxN2wuNS0uNy41LS42VjczLjVsLjctLjVjMS0uNyAxNi43LS43IDE3LjcgMGwuNy41VjE0MGMwIDY0LjggMCA2Ni4zLjUgNjYuOHMuNy42IDkuMi42aDguN2wuNS0uNy42LS43VjczLjVsLjYtLjVjMS0uNyAxNi44LS43IDE3LjcgMGwuNy41djExMy4ybC41LjcuNS42aDE3LjFsLjctLjguNy0uN3YtNDguM2MwLTUyLjktLjEtNTAuMyAxLjQtNTMuN2ExOSAxOSAwIDAgMSAxMi43LTExLjJsMi4yLS42IDEwLjUtLjFjOS4zLS4xIDEwLjYtLjEgMTEtLjVzLjQtMSAuNC05di04LjZsLS43LS41LS42LS41SDM5Ljd6Ii8+PC9zdmc+Cg==";

export type ThenaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Thena, brand colour #D642DB. */
export function ThenaLogo({ size = 48, alt = "Thena", style, ...props }: ThenaLogoProps) {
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

export default ThenaLogo;
