// Kava logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImthdmEtYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iI2ZmNTY1MCIvPjxnIGNsaXAtcGF0aD0idXJsKCNrYXZhLWMpIj48cGF0aCBmaWxsPSIjZmRmZWZjIiBkPSJNNjkuNCA1M2MtMi4yLjEtMi43LjUtMi43IDIuMSAwIDM3LjEgMCAxNDAuNy4yIDE0MSAuNCAxIC44IDEgMTIuNSAxLjFsMTEuMy4xLjctLjcuNi0uNnYtNzFjMC01OS42IDAtNzEtLjMtNzEuNHEtLjQtLjUtMS45LS42Yy0xLjctLjItMTcuNS0uMi0yMC40IDBtOTIuNSAwYy0xLjMuMS0xLjYuMy0yLjEgMWwtMiAyLjQtMS44IDIuNC0xLjcgMi4yLTIgMi41LTEuNSAyLjFxLTEuMyAxLjUtNiA4LjJsLTIuNyAzLjQtNCA1LTQgNS4zLTcgOS4ycS0xLjIgMS4zLTIuMyAzbC0zLjYgNC41LTQgNS40LTUuMiA2LjdjLS43IDEtMi4xIDIuOC0zLjIgNHEtMyAzLjktMi43IDUuMWMuMi43IDMgNC44IDQuNCA2LjJsMiAyLjcgMi44IDMuNyAzLjQgNC41IDMgMy44Yy41LjYgMS41IDEuOSAyIDIuOGwyLjQgMyAzLjUgNC41IDIuOCAzLjcgNi4yIDggMyA0YTUyIDUyIDAgMCAxIDQuMiA1LjVsMi42IDMuNSAyLjIgMi44IDQuOSA2LjVhNTYgNTYgMCAwIDAgNC42IDUuN2MuOC44IDEuOCAxIDE2LjQgMSAxNi4yIDAgMTYuMiAwIDEzLjItMy45bC0yLjItMi45LTUtNi43LTUtNi43LTMuMi00LjItMS44LTIuNS0yLjEtMi43LTIuMS0yLjYtMi4yLTMtNC41LTZjLTEtMS4yLTIuMi0yLjctMi42LTMuNGwtNi4zLTguNC0zLjQtNC41LTMuMi00LjItMi43LTMuNi0yLjctMy43Yy0xLTEuMi0xLjctMi40LTEuOC0yLjgtLjItLjkgMS4yLTMuNSAzLTUuNWwyLjItMi43IDEuNC0yIDIuMi0zIDkuNi0xMi43IDMuNS00LjYgMi41LTMuM2E1NjMgNTYzIDAgMCAxIDEzLjgtMTguM2wzLjItNC4zIDMuMi00LjIgMi41LTMuM3ExLTEgMS42LTIuMmMuNC0uNiAxLjItMS44IDEuOC0yLjRxMi40LTIuOCAxLjQtMy42Yy0uNi0uNS0uNy0uNS0xNC0uNXoiLz48L2c+PC9zdmc+Cg==";

export type KavaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Kava, brand colour #FF5650. */
export function KavaLogo({ size = 48, alt = "Kava", style, ...props }: KavaLogoProps) {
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

export default KavaLogo;
