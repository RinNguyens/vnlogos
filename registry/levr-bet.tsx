// Levr Bet logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAzMiAzMiI+PHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiBmaWxsPSIjMGQwZDBkIiByeD0iNyIvPjxwYXRoIGZpbGw9IiMzZGZmYTAiIGQ9Ik03IDloMTh2M0g3em0wIDUuNWgxMnYzSDd6TTcgMjBoMTh2M0g3eiIvPjwvc3ZnPgo=";

export type LevrBetLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Levr Bet, brand colour #3DFFA0. */
export function LevrBetLogo({ size = 48, alt = "Levr Bet", style, ...props }: LevrBetLogoProps) {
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

export default LevrBetLogo;
