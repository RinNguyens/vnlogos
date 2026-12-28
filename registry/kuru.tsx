// Kuru logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iI2E0ZTk3NiIgcng9IjExMiIvPjxwYXRoIGQ9Ik04NyA5Ny4yUTg3IDg3IDk3LjIgODdoOTIuM3ExMC4yIDAgMTAuMiAxMC4ydjE0NS43cTAgMy43LTMuOCAzLjdoLTEyLjJxLTEgMC0xLjctLjRsLTg5LjQtNDUuNnEtNS42LTIuOC01LjYtOVptMCAyMjMuMnEwLTYuMiA1LjYtOWw4OS40LTQ1LjZxLjgtLjQgMS43LS40aDEyLjJxMy44IDAgMy44IDMuN3YxNDUuN3EwIDEwLjItMTAuMiAxMC4ySDk3LjJRODcgNDI1IDg3IDQxNC44Wm0xMzYtNzRxLTQuNSAxLjEtNC41LTMuNnYtMTFxMC0xLjEuNy0yLjFMMzIxLjkgOTFxMy00IDguMS00aDg0LjhRNDI1IDg3IDQyNSA5N3Y5Mi43cTAgOC03LjggOS45Wm0xOTQuMiA2NS45cTcuOCAxLjkgNy44IDkuOXY5Mi42cTAgMTAuMi0xMC4yIDEwLjJIMzMwcS01LjEgMC04LjEtNC4xTDIxOS4yIDI4Mi4zcS0uNy0xLS43LTIuMnYtMTAuOXEwLTQuOCA0LjYtMy42WiIvPjwvc3ZnPgo=";

export type KuruLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Kuru, brand colour #A4E976. */
export function KuruLogo({ size = 48, alt = "Kuru", style, ...props }: KuruLogoProps) {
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

export default KuruLogo;
