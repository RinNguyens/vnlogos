// YouTube logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the brand, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const src = "data:image/png;base64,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";

export type YoutubeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Tile side in px. */
  size?: number;
  /** Corner radius in px. Default: 24% of size. */
  radius?: number;
};

/** YouTube: square tile, brand colour #FFFFFF. */
export function YoutubeLogo({ size = 40, radius, alt = "YouTube", style, ...props }: YoutubeLogoProps) {
  return (
    <img
      src={src}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ borderRadius: radius ?? Math.round(size * 0.24), background: "#FFFFFF", ...style }}
      {...props}
    />
  );
}

export default YoutubeLogo;
