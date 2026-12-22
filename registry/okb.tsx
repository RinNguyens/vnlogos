// OKB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzAwMDAwMCIvPjxnIGZpbGw9IiNGRkZGRkYiPjxyZWN0IHg9IjMwIiB5PSIzMCIgd2lkdGg9IjQ2IiBoZWlnaHQ9IjQ2IiByeD0iNSIvPjxyZWN0IHg9IjEyNCIgeT0iMzAiIHdpZHRoPSI0NiIgaGVpZ2h0PSI0NiIgcng9IjUiLz48cmVjdCB4PSI3NyIgeT0iNzciIHdpZHRoPSI0NiIgaGVpZ2h0PSI0NiIgcng9IjUiLz48cmVjdCB4PSIzMCIgeT0iMTI0IiB3aWR0aD0iNDYiIGhlaWdodD0iNDYiIHJ4PSI1Ii8+PHJlY3QgeD0iMTI0IiB5PSIxMjQiIHdpZHRoPSI0NiIgaGVpZ2h0PSI0NiIgcng9IjUiLz48L2c+PC9zdmc+Cg==";

export type OkbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** OKB, brand colour #000000. */
export function OkbLogo({ size = 48, alt = "OKB", style, ...props }: OkbLogoProps) {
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

export default OkbLogo;
