// Breath of Estova logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiI+PHBhdGggZmlsbD0iIzVhM2ExZSIgZD0iTTAgMGgxNnYxNkgweiIvPjxwYXRoIGZpbGw9IiMzZDI4MTEiIGQ9Ik0xIDFoMTR2MTRIMXoiLz48ZyBmaWxsPSIjZjRjNzVlIj48cGF0aCBkPSJNNCAzaDh2Mkg0em0wIDJoMnY2SDR6Ii8+PHBhdGggZD0iTTQgN2g2djJINHptMCA0aDh2Mkg0eiIvPjwvZz48cGF0aCBmaWxsPSIjZmRlMDhhIiBkPSJNNCAzaDh2MUg0em0wIDRoNnYxSDR6Ii8+PC9zdmc+Cg==";

export type BreathOfEstovaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Breath of Estova, brand colour #F4C75E. */
export function BreathOfEstovaLogo({ size = 48, alt = "Breath of Estova", style, ...props }: BreathOfEstovaLogoProps) {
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

export default BreathOfEstovaLogo;
