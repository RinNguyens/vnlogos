// DeepBook logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMTM0OWVjIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjEuOSA2Ny43Yy0uNS41LS42IDUwLjMgMCA1MC44LjQuNCAyMDQuOC40IDIwNS4zIDBhNDUuMyA0NS4zIDAgMCAwLTM5LjYtNTAuN2MtMy41LS41LTQtLjUtODQuNC0uNS03My4yIDAtODEgMC04MS4zLjRtMCA2NGMtLjUuNS0uNiA1MC4yLS4xIDUwLjguMi4yIDE4LjguMyA4MiAuMyA4MSAwIDgxLjkgMCA4NS0uNmE0NiA0NiAwIDAgMCAzOC40LTUwLjZjLS40LS42LTIwNC43LS41LTIwNS4zIDAiLz48L3N2Zz4K";

export type DeepbookLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** DeepBook, brand colour #1349EC. */
export function DeepbookLogo({ size = 48, alt = "DeepBook", style, ...props }: DeepbookLogoProps) {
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

export default DeepbookLogo;
