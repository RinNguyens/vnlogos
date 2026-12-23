// Zest Protocol logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMjgyODI4IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmY2NzAyIiBkPSJNNDYuNSAxMDIuN2EzMi42IDMyLjYgMCAwIDAtMjguMSA0M2wuNiAyIC44IDIuNCAxLjEgMy4yYTExMC45IDExMC45IDAgMCAwIDIwMC41IDE2LjNjNC42LTcuOCA3LjgtMTUuNCAxMC42LTI1LjNhMzIuNSAzMi41IDAgMCAwLTI1LjQtNDEuMmMtMS40LS40LTYuOC0uNC04MC41LS41em04MS44IDguNGExNCAxNCAwIDAgMSA3LjcgNSAxNCAxNCAwIDAgMS0zLjQgMjAuNyAxMiAxMiAwIDAgMS01LjIgMmMtMi43LjYtMyAuNi02LjktLjUtMy41LTEtNy43LTUtOC44LTguNGExMyAxMyAwIDAgMS0uMy04LjggMTQgMTQgMCAwIDEgMTYuOS0xMG0tMzcuNSAxNi42cTEuOCAxLjguNCAzLjVMNzUgMTQ3LjRjLTE2LjcgMTYuNy0xNi4zIDE2LjMtMTguOCAxNi4zYTYgNiAwIDAgMS00LjQtMi40IDg5IDg5IDAgMCAxLTkuMy0xOS40Yy0xLjQtNC0xLjUtNC40LTEuNS02LjdxLS4yLTYgNi4xLThjLjgtLjQgNS4zLS40IDIxLjgtLjRoMjAuOHptMTEyLjUtLjRjNSAyIDYuNyA2LjMgNC45IDEyYTg1IDg1IDAgMCAxLTkuNyAyMS40cS0yLjEgMy01IDNjLTIuMyAwLTIuOC0uMy0xOC45LTE2LjVsLTE1LjctMTUuOXEtMS43LTIuNCAxLTRhNDA5IDQwOSAwIDAgMSA0My40IDBtLTkxLjcgMjEuMmMxLjUgMS4yIDEuNCAwIDEuNCAyMy44IDAgMjQuNiAwIDIzLjUtMS44IDI1LjMtMS41IDEuNS0yIDEuNy00IDEuN0E4MSA4MSAwIDAgMSA3OCAxODcuNmE2IDYgMCAwIDEtMS41LTYuN3EuMy0xIDE2LjQtMTdjMTYtMTUuOCAxNi0xNS45IDE3LTE1LjlxMSAwIDEuNy41bTI5LjYtLjJjLjQuMyA3LjggNy41IDE2LjUgMTYuMyAxNS42IDE1LjYgMTUuOCAxNS44IDE2IDE3LjEuNSAyLS4xIDQuNS0xLjMgNS42YTg2IDg2IDAgMCAxLTE5LjMgOS40Yy0xMC41IDMuNi0xMy4zIDMuNS0xNS4zLS40bC0uOC0xLjd2LTIyYzAtMjEuMyAwLTIyLjIuNS0yMyAuNy0xLjUgMi4zLTIgMy43LTEuMiIvPjwvc3ZnPgo=";

export type ZestProtocolLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Zest Protocol, brand colour #FF6702. */
export function ZestProtocolLogo({ size = 48, alt = "Zest Protocol", style, ...props }: ZestProtocolLogoProps) {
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

export default ZestProtocolLogo;
