// LootGO logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5OCA5OCI+PHBhdGggZmlsbD0iI2QxZmEyZCIgZD0iTTIuNiA0OSA0OSA5NS40IDk1LjQgNDkgNDkgMi42eiIvPjxwYXRoIGZpbGw9IiMzODRiMDAiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTS44IDQ3LjJjLTEgMS0xIDIuNiAwIDMuNmw0Ni40IDQ2LjRjMSAxIDIuNiAxIDMuNiAwbDQ2LjQtNDYuNGEyLjYgMi42IDAgMCAwIDAtMy42TDUwLjguOGEyLjYgMi42IDAgMCAwLTMuNiAwek0yLjYgNDkgNDkgOTUuNCA5NS40IDQ5IDQ5IDIuNnoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGZpbGw9IiNkMGVhNmEiIGQ9Ik02My4yIDYwLjZhMS4zIDEuMyAwIDEgMS0yLjYgMCAxLjMgMS4zIDAgMCAxIDIuNiAwbTAgNS4yYTEuMyAxLjMgMCAxIDEtMi42IDAgMS4zIDEuMyAwIDAgMSAyLjYgME01OCA3MWExLjMgMS4zIDAgMSAxLTIuNiAwIDEuMyAxLjMgMCAwIDEgMi42IDBtLTMuOCA1YTEuMyAxLjMgMCAxIDEtMi42IDAgMS4zIDEuMyAwIDAgMSAyLjYgMG0yLjUtMTkuM2ExLjMgMS4zIDAgMSAxLTIuNSAwIDEuMyAxLjMgMCAwIDEgMi41IDBtMTIuOS0zLjhhMS4zIDEuMyAwIDEgMS0yLjUgMCAxLjMgMS4zIDAgMCAxIDIuNSAwbS02LjQuNmEyIDIgMCAxIDEtMy45IDAgMiAyIDAgMCAxIDMuOSAwTTU4IDY1LjFhMiAyIDAgMSAxLTMuOCAwIDIgMiAwIDAgMSAzLjggMCIvPjxwYXRoIGZpbGw9IiNlMWZmNmIiIGQ9Ik0yLjYgNDkgNDkgMi42IDk1LjQgNDl6Ii8+PHBhdGggZmlsbD0iI2Y4ZmZkYSIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNDguOSA3LjlxMSAuNS42IDEuN0wzMi4xIDQ3YTEuMyAxLjMgMCAxIDEtMi4zLTEuMUw0Ny4yIDguNXEuNS0xLjEgMS43LS42IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBmaWxsPSIjZTNlNzNjIiBkPSJNMjUuOCA0OSA0OSA5NS40IDIuNiA0OSA0OSAyLjZ6Ii8+PHBhdGggZmlsbD0iI2ZmZjljMSIgZD0iTTEyLjkgNDkgNDkgOTUuNCAyLjYgNDkgNDkgMi42eiIvPjxwYXRoIGZpbGw9IiNmMGYzNmYiIGQ9Ik0yNS44IDQ5IDQ5IDIuNiAyLjYgNDl6Ii8+PHBhdGggZmlsbD0iI2ZlZjljZiIgZD0iTTEyLjkgNDkgNDkgMi42IDIuNiA0OXoiLz48L3N2Zz4K";

export type LootgoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** LootGO, brand colour #D1FA2D. */
export function LootgoLogo({ size = 48, alt = "LootGO", style, ...props }: LootgoLogoProps) {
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

export default LootgoLogo;
