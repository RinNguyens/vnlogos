// Newton Protocol logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMTgxODFhIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTIxLjcgMzkuOWE0OSA0OSAwIDAgMC05LjIgNC42bC02LjYgMy45LTYuNCAzLjYtOC45IDUuMi03LjIgNC4yLTQuMiAyLjQtNCAyLjMtMTMgNy41LTUgMi44cS02LjUgMy44LTggOS42Yy0uNCAyLS4zIDc2LjUuMiA3OC4yIDEuMiA0LjYgMy4yIDYuNyA5LjcgMTAuNGw5LjkgNS43IDI1LjggMTQuOSA0IDIuNCA0IDIuMyA5IDUuMSAzLjcgMi4yYTIzIDIzIDAgMCAwIDYgMi44YzQuNiAxLjMgNi44LjYgMTYuMS00LjhsNi41LTMuOCA0LjgtMi44IDQuMS0yLjMgMTAuNi02LjIgOC45LTUuMSAyMS0xMi4xYzMuNi0yIDYuMy02IDctMTAgLjMtMi4yLjMtNzMuNyAwLTc1LjktLjgtNC43LTMuNC04LTguNS0xMC44bC00LjUtMi42LTUuNy0zLjMtNS4yLTMtMTIuMy03LTE1LTguNy04LjMtNC44LTgtNC42Yy00LTIuNC04LjEtMy4zLTExLjMtMi40bTUuMSAxMC40IDEuOSAyLjkgNSA4LjVMMTQ3IDg1bDExLjcgMjAuNCA1LjEgOC44IDIuMyA0IDIuNCA0IDYuNyAxMS43IDYuOSAxMiA3LjcgMTMuM2MxLjIgMiAxLjMgMi42LjggMy43LS43IDEuNCA0IDEuMy02NS44IDEuM2gtNjRsLS43LS42Yy0xLjctMS4zLTEuNi0xLjUgMi4zLTguMmwxNC0yNC4zIDguMy0xNC4zIDMuNy02LjQgMi44LTQuOSA0LjgtOC4yIDQtNy4zIDIuNC00IDEwLjItMTcuNyAzLjgtNi43TDEyMiA1MnEyLjQtNCA0LjgtMS43TTEyMC4yIDk0YTMzIDMzIDAgMCAwLTI2LjYgMjMuN2MtLjggMy0uOCAzLjItLjggOC4zIDAgNSAwIDUuMy43IDguMkEzMi4zIDMyLjMgMCAxIDAgMTIwLjIgOTRtMTcgMTkuNC45Ljl2MjMuNGwtLjcuNy0uNy43aC0xMS45Yy0xMyAwLTEyLjYgMC0xMy4yLTEuNGE4OCA4OCAwIDAgMS0uMi0xMi4yVjExNGwuOS0uNy44LS43aDIzLjN6Ii8+PC9zdmc+Cg==";

export type NewtonProtocolLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Newton Protocol, brand colour #18181A. */
export function NewtonProtocolLogo({ size = 48, alt = "Newton Protocol", style, ...props }: NewtonProtocolLogoProps) {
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

export default NewtonProtocolLogo;
