// Hanji logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iIzAwMGIxYiIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiNmMTYxMTkiIGQ9Ik0zOTQuMiAxMTcuOHYxNzAuN0wyNzAgMzk0LjJWMjY1bC0yNy43IDIzLjUtMTI0LjQgMTA1LjdWMjIzLjVsMTI0LjQtMTA1LjdWMjQ3bDI3LjctMjMuNXoiLz48L3N2Zz4K";

export type HanjiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Hanji, brand colour #F16119. */
export function HanjiLogo({ size = 48, alt = "Hanji", style, ...props }: HanjiLogoProps) {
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

export default HanjiLogo;
