// MEGA logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHZpZXdCb3g9Ii03LjUgLTcuNyAzNzYuOCAzNzYuOCI+PHRpdGxlPk1FR0E8L3RpdGxlPjxwYXRoIGZpbGw9IiNkOTI3MmUiIGQ9Ik0xODAuNyAwYTE4MC43IDE4MC43IDAgMSAwIDAgMzYxLjQgMTgwLjcgMTgwLjcgMCAwIDAgMC0zNjEuNG05My44IDI0NC42YzAgMy4xLTIuNSA1LjYtNS42IDUuNmgtMjMuNmE1LjYgNS42IDAgMCAxLTUuNi01LjZ2LTcyLjdjMC0uNi0uNy0uOS0xLjItLjVsLTUwIDUwYTExIDExIDAgMCAxLTE1LjcgMGwtNTAtNTBjLS40LS40LTEuMi0uMS0xLjIuNXY3Mi43YzAgMy4xLTIuNSA1LjYtNS42IDUuNkg5Mi40YTUuNiA1LjYgMCAwIDEtNS42LTUuNlYxMTYuOGMwLTMuMSAyLjUtNS42IDUuNi01LjZoMTYuMmMyLjkgMCA1LjggMS4yIDcuOSAzLjNsNjIuMiA2Mi4yYTIuNyAyLjcgMCAwIDAgMy45IDBsNjIuMi02Mi4ycTMuMy0zLjIgNy45LTMuM2gxNi4yYzMuMSAwIDUuNiAyLjUgNS42IDUuNnoiLz48L3N2Zz4K";

export type MegaNzLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** MEGA, brand colour #D9272E. */
export function MegaNzLogo({ size = 48, alt = "MEGA", style, ...props }: MegaNzLogoProps) {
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

export default MegaNzLogo;
