// Flare logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjQuNSIgY3k9IjEyNC41IiByPSIxMTIuNSIgZmlsbD0iI2U0MjA1OCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik05OC44IDc0LjZhMjcgMjcgMCAwIDAtMjQgMjIuNWMtLjMgMi40LS4yIDMuMy40IDQgLjcuNS0xLjQuNSA0MS43LjUgMzkuNiAwIDQwLjUgMCA0Mi42LS4ybDMtLjVBMjcgMjcgMCAwIDAgMTgyLjggNzhxLjMtMi45LTEuNS0zLjR6bS4zIDQwLjZhMjcgMjcgMCAwIDAtMjQuNCAyNC41YzAgMS42LjEgMS45IDEgMi40LjQuMi42LjIgMjcuNi4zIDI5LjggMCAyOC40IDAgMzEuNi0uOGEyNyAyNyAwIDAgMCAyMC42LTIyYy41LTMgLjItNC0xLjUtNC4zLS42LS4yLTUzLjctLjItNTQuOSAwIi8+PGNpcmNsZSBjeD0iODguMSIgY3k9IjE2OS4xIiByPSIxMy42IiBmaWxsPSIjZmZmIi8+PC9zdmc+Cg==";

export type FlareLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Flare, brand colour #E62058. */
export function FlareLogo({ size = 48, alt = "Flare", style, ...props }: FlareLogoProps) {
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

export default FlareLogo;
