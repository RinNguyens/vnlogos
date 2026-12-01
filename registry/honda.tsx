// Honda logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the brand, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const src = "data:image/png;base64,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";

export type HondaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Tile side in px. */
  size?: number;
  /** Corner radius in px. Default: 24% of size. */
  radius?: number;
};

/** Honda: square tile, brand colour #FFFFFF. */
export function HondaLogo({ size = 40, radius, alt = "Honda", style, ...props }: HondaLogoProps) {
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

export default HondaLogo;
