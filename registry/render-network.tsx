// Render Network logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iI2NmMTExMiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik03OSA0Ny42YTIwIDIwIDAgMCAwLTE3LjcgMTkuOGMwIDMuMS40IDQuOSAxLjYgOCAuOCAxLjguNyAyLjUtLjkgNC41YTc5IDc5IDAgMCAwLTEzLjMgMzJsLS42IDQuM2E3NyA3NyAwIDAgMCA0Mi4yIDc4IDcxIDcxIDAgMCAwIDIxIDdsMy44LjZhNzQgNzQgMCAwIDAgMzYuMy00IDc5IDc5IDAgMCAwIDQ1LjEtNDMgNzUgNzUgMCAwIDAgNC43LTE2LjJsLjYtMy43YTc3LjMgNzcuMyAwIDAgMC02Ny41LTg2LjhjLTMuNS0uNi03LjYtLjctOC4zLS4zLTEgLjUtMSAuNy0xIDQuOCAwIDUtLjEgNC45IDUgNS4xYTM1IDM1IDAgMCAxIDcuMiAxYy44IDAgMi4yLjQgMy4xLjZsMyAuN2E2OCA2OCAwIDAgMSA0OCA1Mi44bC42IDMuNmE2NSA2NSAwIDAgMS0xLjkgMjYuNSA2OCA2OCAwIDAgMS04MyA0NyA2Ny4zIDY3LjMgMCAwIDEtNDcuNy04MC4ybC42LTIuM2E2NyA2NyAwIDAgMSA4LjQtMTljMi4zLTMuNCAyLjctMy42IDUtMi42QTIwIDIwIDAgMSAwIDc5IDQ3LjZNODMuNyA1OHE1LjggMS45IDcuMiA3LjNhMTAgMTAgMCAwIDEtOS43IDEyLjIgMTAgMTAgMCAwIDEtOS42LTcuNSAxMCAxMCAwIDAgMSAxMi0xMm0zOC45IDM3YTMwLjUgMzAuNSAwIDAgMC0yNy4zIDI2IDMwLjUgMzAuNSAwIDAgMCAzMy42IDMzLjcgMzEgMzEgMCAwIDAgMjUuOC0yNC44IDMwIDMwIDAgMCAwLTMyLjEtMzUiLz48L3N2Zz4K";

export type RenderNetworkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Render Network, brand colour #CF1112. */
export function RenderNetworkLogo({ size = 48, alt = "Render Network", style, ...props }: RenderNetworkLogoProps) {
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

export default RenderNetworkLogo;
