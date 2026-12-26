// Birdeye logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiNmMGYxZjMiIGQ9Ik0yNjYuNSA3MS45IDkxLjIgNDIzYzIxLjUtOS4zIDMzLjMtMTMuOCA1Ny41LTE0LjUgMTktLjUgNDIuOSA0LjggNjAuNCAxMi4zbDE4IDcuOGM0My4yIDE4LjQgODYuNyAxNS40IDEyNS43LTExLjNhMTI2LjYgMTI2LjYgMCAwIDAgMzcuMS0xNjcuMiAxNTcgMTU3IDAgMCAwLTQ0LjEtNDYuN2wtMTMtOC4zYTQ5IDQ5IDAgMCAxLTE5LjMtMzUuNmMtLjgtMTIgMS43LTE3LjUgNi4yLTI4bDI1LjgtNTkuNnoiLz48Y2lyY2xlIGN4PSIyNzguNiIgY3k9IjMxMiIgcj0iNzciLz48Y2lyY2xlIGN4PSIyNzguNyIgY3k9IjMxMiIgcj0iMzYuOCIgZmlsbD0iI2ZmNmUwMCIvPjwvc3ZnPgo=";

export type BirdeyeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Birdeye, brand colour #FF6E00. */
export function BirdeyeLogo({ size = 48, alt = "Birdeye", style, ...props }: BirdeyeLogoProps) {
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

export default BirdeyeLogo;
