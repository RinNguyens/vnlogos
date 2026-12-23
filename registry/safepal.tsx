// SafePal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzRhMjFlZiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMTYuNCA1NWExNiAxNiAwIDAgMC0xMS40IDQuN0w1Ny43IDEwN2E5IDkgMCAwIDAgMCAxM2wzMSAzMVY5Ni4xYzAtNCAzLjMtNy40IDcuNC03LjRoNjUuMkwxOTUgNTV6TTg4LjcgMTYxLjNoNjUuMmM0IDAgNy40LTMuMyA3LjQtNy40di01NWwzMSAzMWE5IDkgMCAwIDEgMCAxM0wxNDUgMTkwLjRhMTYgMTYgMCAwIDEtMTEuNCA0LjdINTV6Ii8+PC9zdmc+Cg==";

export type SafepalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** SafePal, brand colour #4A21EF. */
export function SafepalLogo({ size = 48, alt = "SafePal", style, ...props }: SafepalLogoProps) {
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

export default SafepalLogo;
