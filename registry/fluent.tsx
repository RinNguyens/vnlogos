// Fluent logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTk5LjYgODQuM1Y2NWgtMTQydjE5LjNoNjMuMnEtMTcuOSAxMS0zMS42IDI3SDU3LjV2MTkuM2gxOGExMzAgMTMwIDAgMCAwLTE3LjggNjUuN2gxOS41YzAtMjQuNSA4LTQ3LjIgMjEuNS02NS43aDM2LjhhODQgODQgMCAwIDAtMzEgNjUuM0gxMjRjMC0zNiAyOS41LTY1LjMgNjUuNy02NS4zaDkuOHYtMTkuNGgtODIuOGExMTMgMTEzIDAgMCAxIDczLjItMjYuOXoiLz48L3N2Zz4K";

export type FluentLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Fluent, brand colour #000000. */
export function FluentLogo({ size = 48, alt = "Fluent", style, ...props }: FluentLogoProps) {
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

export default FluentLogo;
