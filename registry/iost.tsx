// IOST logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjEgMSAyNDggMjQ4Ij48cGF0aCBkPSJtMTE4LjUgNC43LTguMSA0LjctMi45IDEuNy03My43IDQyLjVhNDA4IDQwOCAwIDAgMC0xNS43IDljLS45LjgtLjkgMTI0LS4xIDEyNC43bC42LjQgMi41IDEuNCAzLjUgMiA2LjggMy45IDM2LjIgMjEgNTAuNyAyOS4yIDYuNyAzLjggNi43LTMuOCA4LjItNC43IDIuNi0xLjYgNzMuOC00Mi41IDQtMi4zIDExLjctNi44Yy44LS43LjgtMTI0IDAtMTI0LjZsLS43LS41LTQuOC0yLjctMTAuMi01LjktMzQtMTkuNkwxMjUgMXoiLz48cGF0aCBmaWxsPSIjZjVmNWY3IiBkPSJNODcuNSA2NC43YTIxOTIgMjE5MiAwIDAgMC0zOS4xIDIyLjhjMCAuMiA5LjIgNS42IDIwLjQgMTIuMWwyMC43IDEycS41LjMtMy4zIDIuNGwtMy43IDIuNGMwIC4xIDMuOSAyLjUgOC43IDUuMmw5LjEgNS4zYy4zLjEgMS4yLS4zIDQuMi0yIDItMS4yIDMuOS0yLjIgNC4xLTIuMi40IDAgMTEuNiA2LjQgMTIuMyA3IC40LjUuOC4zLTYuNiA0LjZhOSA5IDAgMCAwLTIuMyAxLjZjMCAuMSA0LjEgMi42IDkuMiA1LjRsOS4xIDUuMiA0LjgtMi43YzIuNi0xLjYgNC45LTIuOCA1LjEtMi44LjYgMCAyNiAxNC44IDI2IDE1LjEgMCAuNC0zOC40IDIyLjUtMzkgMjIuNS0uNCAwLTE4LjgtMTAuNC00MS4yLTIzLjJhMTg2MCAxODYwIDAgMCAwLTQwLjctMjNjLS40LjQtLjYgMjIuMi0uMiAyMi41bDgxLjQgNDYuNS44LjQgMzkuMy0yMi43YzIxLjctMTIuNSAzOS40LTIyLjggMzkuNC0yM3MtMTAuMy02LjItMjIuOS0xMy41Yy0yMS40LTEyLjQtMjIuOS0xMy4yLTIyLjQtMTMuNmw0LjQtMi42IDMuOS0yLjVjMC0uMi0xOC0xMC43LTE4LjMtMTAuN2wtNC42IDIuNy00LjcgMi42LTExLTYuM3EtMS44LTEtMS40LTEuM2w1LjEtMy4yIDUuMi0zLjFjLjMtLjMgMSAwLTEwLjUtNi40bC03LjctNC4yLTUuOCAzLjFjLTMgMS44LTUuNSAzLjEtNS43IDMtMS0uMy0yMS41LTEyLjQtMjEuNS0xMi42Uzk4LjQgODEuMyAxMjUgNjZsMi4zLTEuM0wxNTMuOSA4MGwyNy40IDE1LjdjLjYuMy45LjIgMTAuNC01LjNhMTM3IDEzNyAwIDAgMCA5LjgtNmMwLS40LTczLjYtNDIuMy03NC4zLTQyLjMtLjQgMC0xNS4yIDguNC0zOS43IDIyLjYiLz48L3N2Zz4K";

export type IostLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** IOST, brand colour #000000. */
export function IostLogo({ size = 48, alt = "IOST", style, ...props }: IostLogoProps) {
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

export default IostLogo;
