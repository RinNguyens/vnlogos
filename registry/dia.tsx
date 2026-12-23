// DIA logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjYjhmZjlkIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBkPSJNODcuNCA1OC45Yy0uNC40LS40IDEuOC0uNCAxN2wuMSAxNi43IDI4LjIuMmMzMS41LjEgMjkuNiAwIDM0LjkgMnM4LjUgNC4yIDEyLjQgOEEzNC4xIDM0LjEgMCAwIDEgMTQxIDE2MWMtNC43LjQtMzcgLjMtMzkuNy0uMWExNyAxNyAwIDAgMS0xNC0xMyA1ODcgNTg3IDAgMCAxLS40LTI4bC0uMS0yNy0xNi43LS4xYy0xNC45IDAtMTYuNyAwLTE3IC40LS42LjUtLjcgNjctLjEgNjcuNS4xLjIgNCAuMyAxMCAuNGgxMGwyIC44cTkgMy4xIDExLjUgMTIuMWMuNSAxLjguNSAyLjcuNSAxMS4zIDAgNy43IDAgOS4zLjMgOS42czcuNS4zIDI5LjUuMmMzMS4yLS4xIDI5LjMgMCAzNS43LTEuM2E2OC43IDY4LjcgMCAwIDAgNTIuOS04MSA2OC41IDY4LjUgMCAwIDAtNTgtNTMuOCA5MzAgOTMwIDAgMCAwLTYwLS4yIi8+PC9zdmc+Cg==";

export type DiaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** DIA, brand colour #B8FF9D. */
export function DiaLogo({ size = 48, alt = "DIA", style, ...props }: DiaLogoProps) {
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

export default DiaLogo;
