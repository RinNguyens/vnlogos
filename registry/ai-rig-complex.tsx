// AI Rig Complex logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMDIwMjAyIiBkPSJNMTkxIDEzNi41YzQuNi01IDgtOS45IDExLjYtMTUuNiAxLjItMiA1LjUtMTAuNCA3LjItMTEgMy40LTEgNC41IDEuOSA0IDQuOC0xIDctMTAgMTkuNy0xNC42IDI1LjEtMzguNiA0NS0xMjEuMyA0OS4yLTE1Mi4zLTdhODkgODkgMCAwIDEtOC41LTIxYy0uMi0xLjEtLjUtMi41LjctMy4yIDEtLjIgMiAyLjMgMi4yIDNsMi4yIDdjMjQuNiA2My41IDEwNS44IDYzLjggMTQ3LjYgMTcuOW0yOC41LTI3LjdjLS40LS40LS44LTEuNi0xLjMtMi4yYTExIDExIDAgMCAwLTUuMy0zLjVjLTEuMy0uNC02LS45LTYuNS0xLjNxLS42LS42LS4zLTEuN2M1LTIuNiAxMy4yLS4yIDE2LjggNCAzLjMgMy44LTEgNy4zLTMuNCA0LjdNNDQgOTkuNGMtLjYuNi00LjMgMS4zLTUuNSAxLjctMS4xLjQtNSAzLjItNS4yLjctLjItMy41IDgtNiAxMC43LTQuMi42LjQuNiAxLjMgMCAxLjgiIGNsYXNzPSJzdDAiLz48L3N2Zz4K";

export type AiRigComplexLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** AI Rig Complex, brand colour #FFFFFF. */
export function AiRigComplexLogo({ size = 48, alt = "AI Rig Complex", style, ...props }: AiRigComplexLogoProps) {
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

export default AiRigComplexLogo;
