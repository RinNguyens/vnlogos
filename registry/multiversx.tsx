// MultiversX logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9Im11bHRpdmVyc3gtYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjxnIGNsaXAtcGF0aD0idXJsKCNtdWx0aXZlcnN4LWMpIj48cGF0aCBmaWxsPSIjMjNmN2RkIiBkPSJNNjkuMiA3NS42Yy0uNS4zLTIuNCAzLjgtNi42IDEyLTMuNSA2LjktMy42IDYuMS44IDguNGwxMi41IDYuNmMxLjMuOCA0IDIuMSA1LjcgM2wyNi43IDE0LjMgNS43IDNjMi44IDEuNSAzLjMgMiAyLjYgMi42bC00LjMgMi41LTcuMyAzLjktOS43IDUuMi0xOS43IDEwLjRjLTE3LjYgOS40LTE2LjQgOC42LTE1LjUgMTAuMWw0LjYgOC43YTgyIDgyIDAgMCAwIDQuNiA4LjJjLjUuMyA0LTEgMTQuNS01LjRsNC0xLjYgOC4zLTMuNCAxNC40LTUuOCA5LjYtNHE0LjctMiA3LTFhOTcwIDk3MCAwIDAgMSAyNi4xIDEwLjVsNS4yIDIuMSAxOC41IDcuNGMzLjIgMS4zIDMuNiAxLjQgNC4yLjhhMTQ1IDE0NSAwIDAgMCA3LTEzcTIuMy00LjQgMi00LjhhNjYgNjYgMCAwIDAtMTMuNy03LjhsLTkuNy01LjEtNi43LTMuNi05LjQtNS03LjItMy45LTctMy43Yy00LjUtMi40LTQuNS0yLjIgMC00LjVsNi4zLTMuNSA4LjQtNC40IDcuNy00YzIuOC0xLjYgNC4yLTIuNCAxMy4yLTcuMWExMjkgMTI5IDAgMCAwIDE4LjEtMTBxLjMtLjUtLjItMS4zbC00LjYtOC43YTc4IDc4IDAgMCAwLTQuNi04LjJjLS40LS4yLTguMiAyLjgtMzggMTQuOGwtOS44IDQtNC4yIDEuN2MtMyAxLjItNC40IDEuMi04LS40bC0zLjUtMS4zYTIxMSAyMTEgMCAwIDEtMTIuMi01bC02LjItMi41LTYuNS0yLjUtMjIuNi05eiIvPjwvZz48L3N2Zz4K";

export type MultiversxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** MultiversX, brand colour #23F7DD. */
export function MultiversxLogo({ size = 48, alt = "MultiversX", style, ...props }: MultiversxLogoProps) {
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

export default MultiversxLogo;
