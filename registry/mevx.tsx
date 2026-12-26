// MevX logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3MDAgNzAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im1ldngtYSIgeDE9IjAiIHkxPSIxOCIgeDI9IjAiIHkyPSIzNjIiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM2RkI0RkYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxRTY5RkYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0ibWV2eC1iIiB4MT0iMCIgeTE9IjI5NiIgeDI9IjAiIHkyPSI0OTAiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM3NEIyRkYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxRTY5RkYiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNzAwIiBoZWlnaHQ9IjcwMCIgcng9IjE1My4xMjUiIGZpbGw9IiMwMDAiLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg1MCAxNDYuNSkgc2NhbGUoLjg1NykiPjxwYXRoIGZpbGw9InVybCgjbWV2eC1hKSIgZD0iTTQyIDE4TDIzNiAxOEwzNTAgMTQ0TDQ2NCAxOEw2NTggMThMMzUwIDM2MlpNMTM2IDU4TDM1MCAzMDBMNTY0IDU4TDQ4MyA1OEwzNTAgMjA4TDIxNyA1OFoiLz48cGF0aCBmaWxsPSJ1cmwoI21ldngtYikiIGQ9Ik00MiA0OTBMMjE3IDI5NkwzNTAgNDQ0TDQ4MyAyOTZMNjU4IDQ5MEw0NjQgNDkwTDQxMSA0MzJMMzY4IDQ5MEwzMzIgNDkwTDI4OSA0MzJMMjM2IDQ5MFpNMTM2IDQ1MEwyMTcgNDUwTDI1OSA0MDRMMjE3IDM1OFpNNTY0IDQ1MEw0ODMgMzU4TDQ0MSA0MDRMNDgzIDQ1MFoiLz48L2c+PC9zdmc+";

export type MevxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** MevX, brand colour #1E69FF. */
export function MevxLogo({ size = 48, alt = "MevX", style, ...props }: MevxLogoProps) {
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

export default MevxLogo;
