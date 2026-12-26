// Flap logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iI2NmZmYwMCIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiM1YjMxZmUiIGQ9Ik0zNDIuMiAyODguN2ExMDYgMTA2IDAgMCAxIDQ2LjggNDUuN2M4LjUgMTYuNiAxMi44IDQyLjktNSA1M2EzNCAzNCAwIDAgMS0yMi45IDIuOWMtMzctNi4zLTY1LjgtMzYuMS03OS41LTY5LjhBMTUxIDE1MSAwIDAgMSAyODkgMTkyYTE0MyAxNDMgMCAwIDEgNjcuNi02NC44YzE5LjctOSA1MC0xMC4xIDU5LjUgMTAuOWE0NiA0NiAwIDAgMSAuNyAzNC40IDExOCAxMTggMCAwIDEtNTguNyA2NS42IDE5MSAxOTEgMCAwIDEtNDYgMTUuOGMtNi44IDEuNS0xOC4yIDMuNS0xOC41IDEwLjhzOS4yIDkuNyAxNS4zIDExLjVhMTc3IDE3NyAwIDAgMSAzMy4zIDEyLjVNMTI3LjMgMzg3Yy0xOC42LTExLjctMTItNDAtMS44LTU3LjIgMTIuMi0yMC44IDMxLTM2IDUzLjMtNDUuMyAxMS00LjYgMjEuOC03LjQgMzMtMTEuMiAzLjEtMSA2LjEtNC40IDYuNS02LjkgMS4zLTkuNC0xMi42LTExLjEtMjEtMTNhMTg1IDE4NSAwIDAgMS00NS0xNi4xQTExNyAxMTcgMCAwIDEgOTUgMTcyYy00LTExLjQtNC0yMy42IDEtMzQuM2EzMCAzMCAwIDAgMSAyMy0xNmMxMi44LTIuMiAyNS41LjMgMzcuNSA1LjkgMzAuNyAxNC4yIDU0LjYgMzkgNjkgNjkuNiAxOSA0MCAyMS42IDg0LjUgNCAxMjUuNS0xNCAzMi41LTQyLjMgNjEuMi03OC4yIDY3LjQtOC4zIDEuNS0xNyAxLjItMjQtMy4yIi8+PC9zdmc+Cg==";

export type FlapLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Flap, brand colour #CFFF00. */
export function FlapLogo({ size = 48, alt = "Flap", style, ...props }: FlapLogoProps) {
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

export default FlapLogo;
