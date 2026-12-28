// Mento logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIgZmlsbD0iIzZFMDBGRiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xODEuNiAxMDIuNEgzMDMuOEExMDYgMTA2IDAgMCAxIDQwOS44IDIwOC40VjMzMC4ySDMzMC42VjIzMi41QTUwLjcgNTAuNyAwIDAgMCAyNzkuOSAxODEuOEgxODEuNlpNMTAyLjMgMTgxLjhIMTgxLjRWMjc5LjVBNTAuNyA1MC43IDAgMCAwIDIzMi4xIDMzMC4ySDMzMC40VjQwOS42SDIwOC4yQTEwNiAxMDYgMCAwIDEgMTAyLjMgMzAzLjZaIi8+PC9zdmc+";

export type MentoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Mento, brand colour #6E00FF. */
export function MentoLogo({ size = 48, alt = "Mento", style, ...props }: MentoLogoProps) {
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

export default MentoLogo;
