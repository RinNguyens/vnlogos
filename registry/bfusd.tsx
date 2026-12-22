// BFUSD logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNDQgMjUwIj48Y2lyY2xlIGN4PSIxMjMuNyIgY3k9IjEyNCIgcj0iMTExLjUiIGZpbGw9IiNmNmJjMDEiLz48cGF0aCBkPSJNNzguNiA2OC4zcS0xIC4zLTEuMyAxLjV2NTljMCA1Ny42IDAgNTguNi4zIDU5LjEuNSAxLTEgMSAxOC43IDEgMTkuNCAwIDE3LjkgMCAxOC40LS45LjItLjMuMi0yLjQuMy00MC43IDAtMzguOCAwLTQwLjUuMy00MC45LjUtMS0xLjktLjkgMjctLjlsMjYuMS0uMWEyIDIgMCAwIDAgMS40LTFjLjMtLjUuMy0uNy4zLTE3LjQgMC0xMi41LS4xLTE3LS4yLTE3LjVxLS4zLS45LTEuMi0xLjJjLS42LS4yLTg5LjYtLjItOTAuMSAwbTU1LjMgNTVxLS45IDAtMS4yIDFjLS4yLjQtLjMgMS0uMyAxNy4zIDAgMTguOSAwIDE3LjMuOSAxOCAuNS40IDM1LjMuNCAzNiAwIC43LS42LjcuNi43LTE4IDAtMTYuNiAwLTE3LS4yLTE3LjQtLjUtMSAxLjEtMS0xOC4zLTF6Ii8+PC9zdmc+Cg==";

export type BfusdLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** BFUSD, brand colour #F6BB01. */
export function BfusdLogo({ size = 48, alt = "BFUSD", style, ...props }: BfusdLogoProps) {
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

export default BfusdLogo;
