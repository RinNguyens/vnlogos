// BNB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5NiA5NiI+PGNpcmNsZSBjeD0iNDgiIGN5PSI0OCIgcj0iNDgiIGZpbGw9IiNmMGI5MGIiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMzAuNCAyNC43IDE3LjctMTAuMyAxNy43IDEwLjMtNi41IDMuOEw0OCAyMmwtMTEuMiA2LjV6bTM1LjQgMTMtNi41LTMuOEw0OCA0MC40bC0xMS4yLTYuNS02LjUgMy44djcuNmwxMS4yIDYuNXYxM2w2LjUgMy44IDYuNS0zLjh2LTEzbDExLjItNi41em0wIDIwLjZ2LTcuNmwtNi41IDMuOFY2MnptNC42IDIuNi0xMS4yIDYuNVY3NUw3NyA2NC44VjQ0LjJMNzAuNCA0OHptLTYuNS0yOS43IDYuNSAzLjh2Ny42bDYuNS0zLjh2LTcuNmwtNi41LTMuOHptLTIyLjMgMzl2Ny42bDYuNSAzLjggNi41LTMuOHYtNy42TDQ4LjEgNzR6bS0xMS4yLTEyIDYuNSAzLjl2LTcuNmwtNi41LTMuOHptMTEuMi0yNyA2LjUgMy44IDYuNS0zLjgtNi41LTMuOHpNMjUuOCAzNWw2LjUtMy44LTYuNS0zLjgtNi41IDMuOHY3LjZsNi41IDMuOHptMCAxMy02LjUtMy44djIwLjZMMzcgNzV2LTcuNkwyNS44IDYxeiIvPjwvc3ZnPgo=";

export type BnbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** BNB, brand colour #F0B90B. */
export function BnbLogo({ size = 48, alt = "BNB", style, ...props }: BnbLogoProps) {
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

export default BnbLogo;
