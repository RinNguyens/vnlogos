// Collective Memory logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIgZmlsbD0iIzAwMCIvPjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiI+PHBhdGggc3Ryb2tlLXdpZHRoPSIzNCIgZD0iTTI1NS41IDIyMnY2OCIvPjxjaXJjbGUgY3g9IjI1NS41IiBjeT0iMTU3LjYiIHI9IjcwLjEiIHN0cm9rZS13aWR0aD0iMzIuOCIvPjxjaXJjbGUgY3g9IjI1NS41IiBjeT0iMzU1LjQiIHI9IjcwLjEiIHN0cm9rZS13aWR0aD0iMzIuOCIvPjwvZz48L3N2Zz4=";

export type CollectiveMemoryLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Collective Memory, brand colour #000000. */
export function CollectiveMemoryLogo({ size = 48, alt = "Collective Memory", style, ...props }: CollectiveMemoryLogoProps) {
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

export default CollectiveMemoryLogo;
