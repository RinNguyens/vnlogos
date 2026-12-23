// Lumia logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMDYwMTE4IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTE5LjggMjAuOC02LjIgMTMuMy01LjYgMTIuMS0zIDYuNy02LjYgMTRBMjc3IDI3NyAwIDAgMSA4OC44IDg3Yy0uMi4zLTEuNiAxLTMgMS43bC00LjQgMi0xNS4yIDdjLTEuMi43LTQuMyAyLTYuNyAzLjJsLTkuMSA0LjMtMTIuMyA1LjZjLTE5LjMgOS0xOS42IDkuMS0xOS42IDkuNnMuOS41IDM2LjIuNGMzNi4xIDAgMzYuMiAwIDM4LjQtLjZBMzggMzggMCAwIDAgMTIxLjkgOTFjLjctMy4yLjgtNzMuNyAwLTczLjlxLS4yLS4yLTIuMSAzLjhtMTAuOS0zLjJjLS40IDEtLjIgNjguMi4yIDcxLjFxMS40IDEyLjMgMTAuNyAyMS40YzUuOCA1LjggMTIgOSAxOS45IDEwLjQgNC4yLjggNzMgLjggNzMgMCAwLS41IDAtLjUtOC40LTQuNGwtMTkuMy05LTE5LjItOC44LTguOC00LjItNy0zLjJhMzUgMzUgMCAwIDEtNy42LTMuOGwtMi40LTUtMTQtMjkuOGMtNS0xMS4yLTcuNy0xNi43LTExLjMtMjQuNWwtNC4xLTlxLTEuMi0yLjQtMS43LTEuMm0tMTEyIDExMi4yYy0uNC41LjEuOCAxMyA2LjdsMy44IDEuOCAxMC43IDUgMTIgNS42IDEwLjUgNC44YzE1IDcgMTkuNSA5LjEgMjAgOS43czIuNiA0LjggOSAxOC41bDExLjIgMjQuMiAxMS42IDI1LjJxMS4xIDIuMyAxLjUgMi4yYy41IDAgLjUtMSAuNC0zNnYtMzYuMWwtLjYtMi40YTM3IDM3IDAgMCAwLTI4LjUtMjguOGwtMi4yLS41LTM2LjEtLjFhNzExIDcxMSAwIDAgMC0zNi40LjJtMTQzIDBhMzcgMzcgMCAwIDAtMjkuNiAyNmMtMS41IDUuMS0xLjQgMy0xLjUgNDEuMnYzNS43cS4yLjUuNi42Yy40IDAgMS41LTIuMyA4LjQtMTcuMmw4LjktMTkuMiA0LjctMTAgMi00LjYgMi44LTUuOSA2LjMtMTNjLjMtLjQgNi40LTMuMyAxMy42LTYuN2wxOC4yLTguNCA4LjQtNCAxMi40LTUuNyAxMy40LTYuMmM2LjktMy4yIDEwLjItMi45LTMxLjItMi45LTI2LjUgMC0zNiAuMS0zNy4zLjQiLz48L3N2Zz4K";

export type LumiaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Lumia, brand colour #060118. */
export function LumiaLogo({ size = 48, alt = "Lumia", style, ...props }: LumiaLogoProps) {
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

export default LumiaLogo;
