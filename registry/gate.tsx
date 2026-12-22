// Gate logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzAwNURGRiIvPjxwYXRoIGQ9Ik0xMjUgNjBBNjUgNjUgMCAxIDAgMTkwIDEyNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjRkZGRkZGIiBzdHJva2Utd2lkdGg9IjM4Ii8+PHJlY3QgeD0iMTI1IiB5PSI3OSIgd2lkdGg9IjQ2IiBoZWlnaHQ9IjQ2IiBmaWxsPSIjRkZGRkZGIi8+PC9zdmc+Cg==";

export type GateLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Gate, brand colour #005DFF. */
export function GateLogo({ size = 48, alt = "Gate", style, ...props }: GateLogoProps) {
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

export default GateLogo;
