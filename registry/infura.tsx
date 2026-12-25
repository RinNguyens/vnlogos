// Infura logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjY1IC0wLjY1IDMzLjMgMzMuMyI+PHRpdGxlPkluZnVyYTwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmNmI0YSIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9IiMwMDAiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTMuMTEgNC40MnYzLjUzbDguNDItLjg3aDMuMXY1LjdsLTUuMjMgMS42LTcuMDggMS43MSAxLjA1IDMuNDUgNi44LTIuNjEgNC40Ny0xLjM3djkuMzZoLTMuMTFsLTguNDItLjg3djMuNTNoMjUuNzF2LTMuNTNsLTguNDIuODdoLTMuMXYtOS4zNmw0LjQ1IDEuMzYgNi44MSAyLjYyIDEuMDUtMy40NS03LjA2LTEuNy01LjI2LTEuNlY3LjA3aDMuMTFsOC40Mi44N1Y0LjQyeiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+Cg==";

export type InfuraLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Infura, brand colour #FF6B4A. */
export function InfuraLogo({ size = 48, alt = "Infura", style, ...props }: InfuraLogoProps) {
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

export default InfuraLogo;
