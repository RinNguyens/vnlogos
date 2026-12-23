// Zama logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmVkMjE3IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMDMwMzAzIiBkPSJNNjQuNCA2Mi41Yy0uNy43LS42IDE5LjUgMCAyMHM1IC41IDYwLjMuNWM1Mi4yIDAgNTkuOCAwIDU5LjkuNHEuMS4zLTIgMS43bC01IDMuNS02LjYgNC41LTYuNiA0LjYtNi45IDQuNi03IDQuOC01LjEgMy42LTUuNCAzLjYtNy42IDUuMy03LjMgNC45LTguNyA2LTUgMy40LTUuOSA0LTE2LjEgMTEtMTIgOC4yLTYuNyA0LjYtNi4xIDQuMmMtMS42IDEtMyAyLTMuMSAyLjMtLjUuOS0uMyAxOC43LjEgMTkuMi42LjUgMTI1LjQuNSAxMjYgMGE5MiA5MiAwIDAgMCAwLTE5Yy0uNS0uNC00LS40LTQzLjctLjUtMzUuNiAwLTQzLjMgMC00My4zLS4zcS4xLS40IDEuNi0xLjRsMTctMTEuOCA3LjgtNS40IDEyLjgtOC44YzIuMy0xLjYgNC0yLjkgMTEuNi04bDcuMS01IDguMS01LjYgNi4zLTQuM2M5LjUtNi42IDEyLTguNCAxMi41LTlsLjYtLjZWODUuMmMwLTIwIDAtMjIuNS0uNC0yMi44LS43LS43LTEyMC42LS42LTEyMS4yIDAiLz48L3N2Zz4K";

export type ZamaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Zama, brand colour #FED217. */
export function ZamaLogo({ size = 48, alt = "Zama", style, ...props }: ZamaLogoProps) {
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

export default ZamaLogo;
