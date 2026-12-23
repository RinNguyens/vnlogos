// Arcium logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzZkNDVmZiIvPjxnIGZpbGw9IiNmZmYiPjxwYXRoIGQ9Ik0yMDguNCAxNzUuOEgxNjdsLTQ3LjctOThjLTMtNi0xMi4zLTYuNC0xNS41LjJsLTQ3LjQgOTcuOEg0MC41bDUxLjctMTA2YzYuOC0xNC42IDMxLjgtMTQgMzkgMGw0NC44IDkyaDkuNmwtNDUuNS05My4yYy0yLTMuNi0zLTYuMy02LjItOS4yIDAgMCAxNi40LTEuOCAyMiA4Ljl6Ii8+PHBhdGggZD0ibTExOS40IDk3LjItMzcuNiA3OC42aC0xNmw0NC05MS4yYzItMy45IDEuNS00IDMuNCAweiIvPjwvZz48L3N2Zz4K";

export type ArciumLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Arcium, brand colour #6D45FF. */
export function ArciumLogo({ size = 48, alt = "Arcium", style, ...props }: ArciumLogoProps) {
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

export default ArciumLogo;
