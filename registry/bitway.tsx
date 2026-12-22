// Bitway logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAzMiAzMiI+PGcgY2xpcC1wYXRoPSJ1cmwoI2JpdHdheS1jbGlwMF8yNTY4XzEwMzM1KSI+PHBhdGggZmlsbD0iIzlmZTg3MCIgZD0iTTE1Ljk3IDMyLjA0YTE2IDE2IDAgMSAwIDAtMzIgMTYgMTYgMCAwIDAgMCAzMiIvPjxwYXRoIGZpbGw9IiMxNjMzMDAiIGQ9Ik0xNS4yIDE1LjFjLjQ0LS40IDEuMS0uNCAxLjU1IDBsMy41NyAzLjIxYy40NC40IDEuMTEuNCAxLjU2IDBsMy43LTMuMzJ2Ni4wN2wtMy43IDMuMzNjLS40NS40LTEuMTIuNC0xLjU2IDBsLTMuNTctMy4yMWMtLjQ0LS40LTEuMTEtLjQtMS41NiAwbC0zLjU2IDMuMjFjLS40NS40LTEuMTIuNC0xLjU2IDBsLTMuNy0zLjMzVjE1bDMuNyAzLjMzYy40NC40IDEuMTEuNCAxLjU2IDB6bTEwLjM3LTIuMjJINi4zN1Y4LjhoMTkuMnoiLz48L2c+PGRlZnM+PGNsaXBQYXRoIGlkPSJiaXR3YXktY2xpcDBfMjU2OF8xMDMzNSI+PHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiBmaWxsPSIjZmZmIiByeD0iMTYiLz48L2NsaXBQYXRoPjwvZGVmcz48L3N2Zz4K";

export type BitwayLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Bitway, brand colour #9FE870. */
export function BitwayLogo({ size = 48, alt = "Bitway", style, ...props }: BitwayLogoProps) {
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

export default BitwayLogo;
