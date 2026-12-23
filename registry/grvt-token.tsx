// GRVT Token logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjYjFlODcwIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMDEzNzQxIiBkPSJNMTAwLjcgODkuNmEzNS41IDM1LjUgMCAxIDAgMzQuOSA0MmgtMzQuOVYxMjVsLjItMy4zdi0uM2wuMy0zYTQ4LjYgNDguNiAwIDEgMSA0OC4xIDU1LjJ2LTEzLjFhMzUuNSAzNS41IDAgMSAwLTM0LjgtNDJoMzQuOHY2LjZhNDguNiA0OC42IDAgMSAxLTQ4LjYtNDguNnoiLz48L3N2Zz4K";

export type GrvtTokenLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** GRVT Token, brand colour #B1E870. */
export function GrvtTokenLogo({ size = 48, alt = "GRVT Token", style, ...props }: GrvtTokenLogoProps) {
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

export default GrvtTokenLogo;
