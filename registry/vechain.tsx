// VeChain logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cmVjdCB3aWR0aD0iMjUwIiBoZWlnaHQ9IjI1MCIgZmlsbD0iIzcyNjZmZiIgcng9IjIwIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTUyIDU2LjRxLTEuNC4zLS4yIDIuNWEyOTU1IDI5NTUgMCAwIDAgMjEuOCA0Nmw2LjQgMTMuM0w5My42IDE0N2M1IDEwLjggOC43IDE4LjQgMTMgMjcuM2w2IDEyLjljMi43IDUuNSAzIDYgNCA2LjIuNy4yIDE1LjkuMyAxNi43IDAgMS4yLS4zIDEuMi0uMyA2LjItMTAuOGwzLjQtNy4yIDMuNy03LjggNS4zLTExLjIgNi0xMi41IDMuNi03LjZjLjQtMSAyLTQuNCAzLjctNy43bDExLjgtMjUgNS40LTExLjMgMy02LjQgOS40LTE5LjggMy40LTcuMXExLTEuNi4yLTIuMmMtLjMtLjQtLjMtLjQtNi43LS40LTcgMC03LjMgMC05LjEuOC0yLjYgMS4zLTMuMiAyLTcgMTAuM2wtNy4yIDE1LjEtNS45IDEyLjQtNi40IDEzLjUtMy43IDcuOC0zIDYuMi03LjIgMTUuMS0zLjIgNi43Yy0uOCAxLjctMi4xIDQuNS0zIDYuMWwtMS40IDMuMS03LjYgMTYuMWMtMS4yIDIuNS0xLjUgMy0yIDNzLTEtLjYtNC42LTguMmwtOS45LTIxLTMuNi03LjYtMTktMzkuOGMtOS4zLTIwLTguOS0xOS04LjUtMTkuNXMuNi0uNiA3LjUtLjYgNi45IDAgOC42LjljMi43IDEuMyAzIDEuOCA4LjMgMTIuOWwzLjIgNi45IDguMSAxNi44IDggMTYuOCA0IDguM2MyLjEgNC42IDIuMyA0LjggMy4xIDQuMy40LS4yLjYtLjUgNC40LTguNmwzLTYuM2MxLjctMy42IDEuOS0yLjYtMS43LTEwLjJsLTcuOC0xNi4xLTgtMTctMy40LTYuOWE0NyA0NyAwIDAgMC01LjYtMTBBMzAgMzAgMCAwIDAgOTEgNTYuNGMtMS41LS4yLTM4LjctLjItMzkuMiAwIi8+PC9zdmc+Cg==";

export type VechainLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** VeChain, brand colour #7266FF. */
export function VechainLogo({ size = 48, alt = "VeChain", style, ...props }: VechainLogoProps) {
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

export default VechainLogo;
