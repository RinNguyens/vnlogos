// Ripple USD logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzAwNmFmZiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNDYuOSA1NGEyOS41IDI5LjUgMCAwIDAtMjUgMjQuNnEtMS4yIDYuOSAxLjYgMTVsMiA0LjkgMS44IDUuMmMuMyAxLjEuMyAzLjYgMCA0LjdhMTIgMTIgMCAwIDEtNyA3LjkgOSA5IDAgMCAxLTYuNC40Yy0zLjctMS4zLTUuNS0yLjgtOC40LTYuOEEzMyAzMyAwIDAgMCA5MC4yIDk3YTMzIDMzIDAgMCAwLTExLjQtMmwtMi4yLjJhMjkuOCAyOS44IDAgMCAwLTIzIDQ0LjRBMzAgMzAgMCAwIDAgNzguMiAxNTVoMi4zbDItLjFjMy4zLS4zIDguMy0xLjggMTEuMi0zLjVhMzMgMzMgMCAwIDAgMTEuNS0xMC44YzMuNC00LjYgNS02IDguNy03LjIgMS44LS42IDIuOS0uNiA0LjgtLjFxNS41IDEuNCA3LjkgNi4zIDIuMiA0LjYtLjggMTEuMmMtMyA2LjktNC4yIDExLjItNC4yIDE2LjNhMjkuOCAyOS44IDAgMCAwIDMzLjkgMjkgMzAgMzAgMCAwIDAgMjUtMjIuNCAyOSAyOSAwIDAgMC0xNS42LTMzLjYgMzggMzggMCAwIDAtMTMuMS0zLjVxLTcuNS0uNC0xMS00LjdjLTMuMi0zLjktMy0xMC4zLjQtMTRhMTUgMTUgMCAwIDEgMTAuNC00LjNjMSAwIDUuNi0uOCA3LjItMS4yQTI5IDI5IDAgMCAwIDE4MSA4Ny43YTM2IDM2IDAgMCAwLTEtMTMuM0EzMCAzMCAwIDAgMCAxNTYuNSA1NGMtMS44LS4zLTgtLjMtOS43IDAiLz48L3N2Zz4K";

export type RlusdLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Ripple USD, brand colour #006AFF. */
export function RlusdLogo({ size = 48, alt = "Ripple USD", style, ...props }: RlusdLogoProps) {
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

export default RlusdLogo;
