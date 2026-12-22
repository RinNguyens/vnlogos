// LayerZero logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTIxLjMgNzRhMzEgMzEgMCAwIDAtMTIuMiA0LjggMjkgMjkgMCAwIDAtMTEuNSAxNS42IDMzIDMzIDAgMCAwLTEuNCAxMi43bC4xIDUuOCA5LjEuMSA5LjIuMnEuMy40LS43LjZsLTEuNC41LS44LjNjLS40IDAtMy44IDEuOC01LjMgMi43YTI1IDI1IDAgMCAwLTEwIDE1LjggMTE2IDExNiAwIDAgMCAuMiAxOC41YzEgNiAzLjIgMTAuNCA3LjIgMTUuMWEzMCAzMCAwIDAgMCAxNy43IDkuMyAyOSAyOSAwIDAgMCAzMi4xLTIyLjRjLjUtMS42LjctNC41LjctMTAuMiAwLTUuMiAwLTYtLjMtNi4ycy0zLjktLjItOS0uM2wtOS0uMXEtLjYtLjIuMi0uNGwuOC0uMmEzNCAzNCAwIDAgMCA3LTMuMyAzMiAzMiAwIDAgMCA2LjUtNi44YzIuMy00IDMuMS02LjIgMy42LTEwIC40LTMuMS40LTEyLjggMC0xNi4xYTM2IDM2IDAgMCAwLTEuNi03Yy0uMy0xLTEuOS00LjMtMi4zLTVhMzcgMzcgMCAwIDAtOC04LjcgMzQgMzQgMCAwIDAtNy40LTMuOWMtMy41LTEuMS01LTEuNC04LjYtMS41em02LjQgMjAuM3ExLjcgMSAyLjYgMi44bC41IDFWMTI1YzAgMjUuNiAwIDI2LjgtLjQgMjcuOGE1IDUgMCAwIDEtMi40IDIuOGMtLjguNS0xIC42LTIuNy42cS0xLjkgMC0yLjQtLjQtMS43LTEtMi42LTIuNmwtLjUtMVY5Ny44bC41LTFhNSA1IDAgMCAxIDIuNC0yLjRjMS4zLS43IDMuNy0uNyA1IDAiLz48L3N2Zz4K";

export type LayerzeroLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** LayerZero, brand colour #000000. */
export function LayerzeroLogo({ size = 48, alt = "LayerZero", style, ...props }: LayerzeroLogoProps) {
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

export default LayerzeroLogo;
