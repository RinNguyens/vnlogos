// Kintsu logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iIzFhMTE1MCIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiMxOGYzZTYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0ibTE5MS4yIDEwNS42IDkuNCAxOC42cS43IDEuNS42IDMuMkwxODguNCAyNzhxMCAxLjUtLjggMi42bC02OC4xIDExMC42YTYgNiAwIDAgMS05LjIgMWwtNi4yLTYuMXEtMS42LTEuNy0xLjctNC4xVjE0Mi4yYzAtNSAyLTkuNyA1LjUtMTMuMmwyMS4xLTIxYzMuNC0zLjUgOC4yLTUuNSAxMy4xLTUuNUgxODZjMi4yIDAgNC4zIDEuMiA1LjIgMy4ybTQyLTMuMmgxNDUuNXE1IDAgOC44IDMuN2wxOC4zIDE4LjJxMy41IDMuNyAzLjYgOC45djM0LjVsLTEzNi43IDcxLjFjLTQuMSAyLTkgMi0xMy4yIDBsLTE0LjItNi44YTE1IDE1IDAgMCAxLTguNi0xMS41bC0xNS45LTEwNWExMi40IDEyLjQgMCAwIDEgMTIuNC0xMy4xbS04MC4zIDMwN2gxOTVsLTc0LTkyLjNhMTkgMTkgMCAwIDAtMTUtNy4yaC0zM2MtNS40IDAtMTAuNSAyLjMtMTQuMiA2LjJsLTY5LjQgNzYuM2MtMS43IDItMi4xIDMuNy0xLjIgNi4xbDYgNy4yIDEuNSAxLjZjMS43IDEuNyAyIDIuMSA0LjMgMi4xTTQwOS40IDE5OHYxODFxMCA1LjItMy42IDguOWwtMTcuOSAxNy44YTEzIDEzIDAgMCAxLTguOCAzLjZIMzcybC03OS44LTExOS42Yy0xLjItMS43LTEuMy0yLjgtMS4zLTQuOWwxLjMtMTYuOWMwLTIuNyAxLjItMy40IDMuMS00LjNxMS0uNCAyLjEtMS4xeiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+Cg==";

export type KintsuLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Kintsu, brand colour #18F3E6. */
export function KintsuLogo({ size = 48, alt = "Kintsu", style, ...props }: KintsuLogoProps) {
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

export default KintsuLogo;
