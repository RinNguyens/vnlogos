// Compound logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzA3MGEwZSIvPjxwYXRoIGZpbGw9IiMwMGQzOTUiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTcyLjEgMTY2LjdjLTMuNy0yLjItNi02LjMtNi0xMC43di0yNC4zcTAtMS41LjctMi42YTUuMyA1LjMgMCAwIDEgNy4yLTJsNTUuMiAzMi4xYzMuMyAxLjkgNS4zIDUuMyA1LjMgOXYyNS4zYTYuMyA2LjMgMCAwIDEtOS42IDUuM3ptODIuNC00Ni4yYzMuMiAxLjkgNS4yIDUuMyA1LjIgOXY1MS4yYzAgMS41LS44IDMtMi4yIDMuN2wtMTIgNi43LS41LjJWMTYzYzAtMy43LTItNy01LjItOWwtNDguNS0yOC44VjkzcTAtMS40LjctMi42YTUuMyA1LjMgMCAwIDEgNy4yLTJ6bTI0LjEtMzcuOGMzLjMgMS45IDUuMyA1LjMgNS4zIDl2NzQuOHEtLjEgMi41LTIuMiAzLjdsLTExLjUgNi4ydi01Mi4xYzAtMy43LTItNy01LjEtOWwtNDkuNi0yOS42VjU1LjNxMC0xLjQuNy0yLjZhNS4zIDUuMyAwIDAgMSA3LjItMnoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPgo=";

export type CompoundLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Compound, brand colour #00D395. */
export function CompoundLogo({ size = 48, alt = "Compound", style, ...props }: CompoundLogoProps) {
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

export default CompoundLogo;
