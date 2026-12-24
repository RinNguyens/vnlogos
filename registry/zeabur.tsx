// Zeabur logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjMuNTIgNi42NCAyNC45NiAxOS43MyI+PHRpdGxlPlplYWJ1cjwvdGl0bGU+PHBhdGggZD0iTTEzLjMyNCAxOC45ODc5SDI4VjI1Ljg3NDdINFYxOC45ODc5SDEwLjc0NjVMMjAuMDM1MyAxNC4wMTE4SDRWNy4xMjVIMjhWMTQuMDExOEwxMy4zMjQgMTguOTg3OVoiIGZpbGw9IiMxOTE4MUIiLz48cGF0aCBkPSJNMTkuOTU1NCA3LjEyNUg0VjE0LjAxMThIMTkuOTU1NFY3LjEyNVoiIGZpbGw9IiM2MzAwRkYiLz48cGF0aCBkPSJNMjcuOTk4MiAxOC45ODgzSDEzLjM5ODRWMjUuODc1MUgyNy45OTgyVjE4Ljk4ODNaIiBmaWxsPSIjRUU0MzBFIi8+PC9zdmc+";

export type ZeaburLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Zeabur, brand colour #6300FF. */
export function ZeaburLogo({ size = 48, alt = "Zeabur", style, ...props }: ZeaburLogoProps) {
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

export default ZeaburLogo;
