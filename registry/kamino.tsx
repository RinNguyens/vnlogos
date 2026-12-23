// Kamino logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMDQxNjJlIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjY2FmMmZjIiBkPSJNMTA3LjQgNTYuNmgtMjhWMTkyaDI4em02Ni45IDEzMy43YTU4IDU4IDAgMCAxLTIzLjUtNDguM2MwLTIwLjYgOS41LTM4LjYgMjMuNS00OC4ydi0xLjZoLTM4LjhjLTkgMTQtMTQuNSAzMS4yLTE0LjUgNDkuOHM1LjQgMzUuOSAxNC41IDUwaDM4Ljh6Ii8+PC9zdmc+Cg==";

export type KaminoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Kamino, brand colour #04162E. */
export function KaminoLogo({ size = 48, alt = "Kamino", style, ...props }: KaminoLogoProps) {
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

export default KaminoLogo;
