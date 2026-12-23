// Vaulta logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzJlM2JmZiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNTQuMiAxMDZoLTI0cS0xLjQgMC0yLjQgMWwtNTUuMiA1NS4zSDM2LjdWMTA5bDIxLjQtMjEuNFYxNDdoM0wxMTcgOTEuMnEzLjUtMy40IDguNC0zLjVoMjl6bTU5LjEtMTguM2gtMzUuOUwxMjIuMiAxNDNxLTEgMS0yLjUgMWgtMjR2MTguNGgyOWExMiAxMiAwIDAgMCA4LjUtMy41bDU1LjctNTUuOGgzdjUwaC0zNC40djkuM0gxOTJsMy4xLTMuMiAzLTMgMTUuMi0xNS4yeiIvPjwvc3ZnPgo=";

export type VaultaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Vaulta, brand colour #2E3BFF. */
export function VaultaLogo({ size = 48, alt = "Vaulta", style, ...props }: VaultaLogoProps) {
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

export default VaultaLogo;
