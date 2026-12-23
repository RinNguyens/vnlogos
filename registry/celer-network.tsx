// Celer Network logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBkPSJNNDIuNSA4My40Yy01LjMgMS04LjQgMS45LTExLjkgMy42LTE0LjUgNy4zLTIxLjUgMjMtMTcuOCA0MGEzMyAzMyAwIDAgMCAyNi44IDI1LjUgMzggMzggMCAwIDAgMzYuMS0xMi4yYy0uMS0uNC04LTguNi04LjItOC42cy0xIC44LTIgMS42YTI5IDI5IDAgMCAxLTExLjYgN2MtMy4xLjktMTAuNi44LTEzLjctLjFxLTEyLTMuOC0xNS4zLTE1LjhhMzUgMzUgMCAwIDEgMC0xMi41IDIzIDIzIDAgMCAxIDE1LjgtMTUuOGMzLTEgOS0xIDEyLjMtLjFxNi45IDEuOCAxMi4zIDdjMSAxIDIgMS44IDIuMiAxLjhzMi4yLTIgOC40LTcuOGMuNC0uNS40LS41LTEuMy0yLjNxLTcuOC04LTE5LjUtMTAuN2E2MCA2MCAwIDAgMC0xMi42LS42bTk2LjQuNC0uMSAzNHYzMy44aDEydi02OEgxNDVjLTQuNi0uMS02IDAtNiAuMm0tMzggMThjLTkuNyAyLTE2LjUgOC40LTE5LjIgMTcuOGEyNiAyNiAwIDAgMCAxNy41IDMyLjcgMzYgMzYgMCAwIDAgMTktMS4yYzMuNi0xLjUgOC41LTUuMyAxMC4yLTggLjYtLjguNy0uNy00LjktMy4zbC00LjctMi4zLTEuNiAxLjJhMTUgMTUgMCAwIDEtOS42IDMuNWMtNy4yLjQtMTIuNS0zLTE0LjYtOS4ycS0uNS0xLjQtLjQtMS45Yy4xLS4zIDMuNS0uMyAxOS44LS40aDE5Ljd2LTRjLS4xLTE1LTExLTI1LjUtMjYuMi0yNS40LTEuNyAwLTMuNy4yLTUgLjVtOS41IDEwLjNxMy41IDEgNi4zIDMuNWMxLjUgMS40IDMgMy45IDMgNC45di41aC0xMy4xYTU2IDU2IDAgMCAxLTEzLjMtLjVjLS4yLTEuMyAzLjYtNS45IDYuMS03LjIgMy0xLjUgNy41LTIgMTEtMS4ybTY3LjctMTAuNGEyNSAyNSAwIDAgMC0yMC41IDI0LjJjLS40IDExLjEgNC41IDIwIDEzLjUgMjQuNSA0IDIgNy45IDIuNyAxMy45IDIuNWEyNSAyNSAwIDAgMCAxNC4yLTRjMi0xLjMgNi4zLTUuNyA2LjMtNi4zcS4yLS40LTUtMi44bC01LTIuNC0xLjQgMS4zYy02LjIgNS0xNiA0LjgtMjEuMS0uNWExMyAxMyAwIDAgMS0zLjQtNi4ybC0uMi0xLjIgMTkuOS0uMUgyMDl2LTMuM2EyNSAyNSAwIDAgMC0yMS4yLTI1LjdjLTIuOC0uNS03LjEtLjUtOS44IDBtOS4zIDEwLjVjMy44IDEgNyAzLjQgOC41IDYuNnEuOCAxLjYuNyAyYy0uMi4zLTI2LjIuMy0yNi41IDAtLjYtMSAzLjctNi4yIDYuMS03LjUgMi45LTEuNSA3LjctMiAxMS4yLTEuMW00OS45LTkuNnEtNC4xLjgtNyAyLjZjLTEuNCAxLTMuNiAzLTMuNiAzLjVxMCAuMy0uMi4zYTEwIDEwIDAgMCAxLS4zLTN2LTMuMWgtMTAuNnY0OWgxMmwuMi0xNC45YzAtOSAuMi0xNS4yLjQtMTUuOHEyLjEtNy42IDExLjgtNy43IDIuMyAwIDIuNS0uM3QuMi01LjZ2LTUuMmgtMS44Yy0xLS4xLTIuNiAwLTMuNi4yIi8+PC9zdmc+Cg==";

export type CelerNetworkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Celer Network, brand colour #FFFFFF. */
export function CelerNetworkLogo({ size = 48, alt = "Celer Network", style, ...props }: CelerNetworkLogoProps) {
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

export default CelerNetworkLogo;
