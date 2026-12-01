// BIDV logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/png;base64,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";

export type BidvLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
};

/** BIDV wordmark, brand colour #075652. The colour logo is made for light backgrounds. */
export function BidvLogo({ height = 24, alt = "BIDV", style, ...props }: BidvLogoProps) {
  return (
    <img
      src={color}
      height={height}
      alt={alt}
      draggable={false}
      style={{ height, width: "auto", ...style }}
      {...props}
    />
  );
}

export default BidvLogo;
