// Moose logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA1NiA1NiI+PHJlY3Qgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiBmaWxsPSIjM2Y0YjJiIiByeD0iMjgiLz48cGF0aCBmaWxsPSIjZjhmOGVjIiBkPSJNNDEuNiAxNnMuMi0xLjIgMS0uNyAxLjYgNSAuNyA3LjlhMTAgMTAgMCAwIDEtNCA2bC01LjEtMS43LTIuMiAxIC40IDguNWMuMiAyLjMtMS45IDMuOC00LjQgMy44cy00LjctMS41LTQuNS0zLjhsLjQtOC42LTIuMS0uOS01LjIgMS43cy0yLjgtMS44LTQtNi4xYy0uNy0yLjkgMC04IDEuNC04cS4zIDAgLjMuM2wuMyAxLjNhOCA4IDAgMCAwIDEgMy4zcS44IDEuNiAxLjUgMS42Yy43IDAtLjItMyAxLTMgMS41IDAgLjcgNC4yIDMuNCA1LjJxLjQgMCAuNi0uM2wuMS0uNXEtLjItMS43LjctMmMuNy0uMSAxIDEuNyAxIDEuOCAwIDAgLjYgMi4yIDEuNyAzcS45LS40IDIuNC0uNCAxLjQgMCAyLjMuNCAxLS41IDEuNy0zYy42LTIuNyAxLjUtMS41IDEuNS0xLjVsLjIgMS4ydjFzLjMuNyAxLjEuMXExLjItLjkgMS43LTIuNGMuMy0uOC40LTIuNiAxLjMtMi42cy43IDIuNi43IDIuNmwuMi40Yy4zIDAgLjkuMSAxLjgtMS41IDEtMS44IDEtNC4yIDEtNC4yIi8+PC9zdmc+Cg==";

export type MooseLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Moose, brand colour #3F4B2B. */
export function MooseLogo({ size = 48, alt = "Moose", style, ...props }: MooseLogoProps) {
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

export default MooseLogo;
