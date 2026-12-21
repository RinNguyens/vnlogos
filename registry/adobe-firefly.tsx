// Adobe Firefly logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAyNDAgMjQwIj48dGl0bGU+QWRvYmUgRmlyZWZseTwvdGl0bGU+PHBhdGggZmlsbD0iI2ViMTAwMCIgZD0iTTE5NyAwSDQzQTQzIDQzIDAgMCAwIDAgNDN2MTU0YTQzIDQzIDAgMCAwIDQzIDQzaDE1NGE0MyA0MyAwIDAgMCA0My00M1Y0M2E0MyA0MyAwIDAgMC00My00MyIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik02MC44IDYzLjdoODAuN1Y5MGgtNTB2MTloNDQuM3YyNi4ySDkxLjV2MzkuMUg2MC44em05MS4zIDI0LjRoMjl2ODYuMmgtMjl6TTE3MS43IDcybDEwLjMgMi40YzQgLjkgNi44LTQgNC03bC03LjItNy44cS0xLjQtMS42LTEtMy44bDIuMy0xMC4yYzEtNC0zLjktNi45LTctNGwtNy43IDdxLTEuNyAxLjUtMy44IDFsLTEwLjMtMi4yYy00LTEtNi45IDMuOS00IDdsNyA3LjdxMS41IDEuNiAxLjEgMy44bC0yLjMgMTAuM2MtMSA0IDQgNi44IDcgNGw3LjgtNy4xcTEuNi0xLjYgMy44LTEiLz48L3N2Zz4K";

export type AdobeFireflyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Adobe Firefly, brand colour #EB1000. */
export function AdobeFireflyLogo({ size = 48, alt = "Adobe Firefly", style, ...props }: AdobeFireflyLogoProps) {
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

export default AdobeFireflyLogo;
