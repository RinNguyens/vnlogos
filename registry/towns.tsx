// Towns logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjExIDExIDIyOCAyMjgiPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTE0IiBmaWxsPSIjODIzN2UyIi8+PHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNODkuMSA2NC44cTMuMy00IDguMi01LjEgMi43LTEgNi0xaDcxYzkuOCAwIDE3LjcgNy45IDE3LjcgMTcuN1Y5M3EwIDEuNC0uMiAyLjd2LjljMCA5LjMtNS44IDE2LjgtMTUgMTYuOGE2IDYgMCAwIDAtNiA1Ljl2NDAuM2MwIDguNiAwIDExLjQtNCAxNmwtMTIuNCAxMi42LS43LjhhMTUgMTUgMCAwIDEtMTEuNyA1LjloLTM3cS02LjcgMC0xMS45LTUuOWMtMy40LTQtNC05LTQtMTN2LTEyYzAtNy41LTYtMTMuNi0xMy42LTEzLjZxLTUuNiAwLTkuNy00bC0zLjUtMy41YTE1IDE1IDAgMCAxLTQuMy0xMC41di0yMS44cTAtNS4zIDMuMy05LjN6bTguMiAxMS44YTYgNiAwIDAgMSA2LTUuOWg3MWE2IDYgMCAwIDEgNiA2djE2LjZhNiA2IDAgMCAxLTYgNS45aC0xM2E2IDYgMCAwIDAtNS44IDZ2NDMuNWE2IDYgMCAwIDEtNiA2SDEyOGE2IDYgMCAwIDEtNi02VjEwNWE2IDYgMCAwIDAtNS45LTZoLTEyLjlhNiA2IDAgMCAxLTYtNS44eiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+Cg==";

export type TownsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Towns, brand colour #8237E2. */
export function TownsLogo({ size = 48, alt = "Towns", style, ...props }: TownsLogoProps) {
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

export default TownsLogo;
