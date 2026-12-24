// Baseten logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjQ3IC0wLjUgMTguNyAyMyI+PHRpdGxlPkJhc2V0ZW48L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTEzLjI2IDIySDguNzl2LTQuNGg0LjQ3em00LjQ3LTQuNGgtNC40N3YtNC40aDQuNDd6bS00LjQ3LTQuNEg0LjMzVjguOGg4Ljkzem00LjQ3LTQuNGgtNC40N1Y0LjRoNC40N3ptLTQuNDctNC40SDBWMGgxMy4yNnoiLz48L3N2Zz4K";

export type BasetenLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Baseten, brand colour #000000. */
export function BasetenLogo({ size = 48, alt = "Baseten", style, ...props }: BasetenLogoProps) {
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

export default BasetenLogo;
