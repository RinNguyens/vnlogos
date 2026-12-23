// Tradoor logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZjI1YTMxIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNDQuNSA2MGEyNCAyNCAwIDAgMC0yLjIgNS4xQTIzIDIzIDAgMCAwIDQyIDc4YTM3IDM3IDAgMCAwIDUuNiAxMi4xQTc1IDc1IDAgMCAwIDU5IDEwMWw1IDMuM2ExMDQgMTA0IDAgMCAwIDIxLjMgOS40Yy41LjQgMSAxLjkgMSAyLjdsLjMgMS4ycS4zLjYuNSAxLjhsMS4yIDUuMy45IDQuNHEuMy41LjkgMy44bC42IDIuOCAxLjggOC4yLjYgMi42IDIuNCAxMC44IDEuMSA1LjIgMS4zIDUuNy41IDIuNC41IDIuNHEuMSAxLjMuNCAxLjdsLjQgMS43LjQgMi40cTAgMS4xLjMgMS41dC41IDEuNWMuNCAyLjYgMSA0LjcgMS4zIDUuMmEzNCAzNCAwIDAgMCAxMS4yIDMuMmwzLjMuNmMzLjUuNiAxMy4yLjYgMTYuOCAwbDQtLjdjMi0uMyA2LTEuMyA4LjMtMiAyLjQtLjggMi43LTEuNCAzLjUtNi41bC41LTEuN3EuMy0uNS4zLTEuMmwuMy0xLjcgMi42LTEzIC43LTIuOSAxLjItNS43IDEuMi01LjUuNi0yLjUgMS4yLTUuNS41LTIuM3EuMy0uNy4zLTEuNHQuMi0xLjRxLjQtMS4xIDEtNC4zbDEuMy01LjRhODAgODAgMCAwIDAgMi4yLTkuOGwuMy0xLjEuMy0xLjZjLjUtMS4xLjYtMS4yIDUuNy0zbDMuNy0xLjJhMTAyIDEwMiAwIDAgMCAxMS01LjMgNjIgNjIgMCAwIDAgMTcuMy0xNC4zIDM3IDM3IDAgMCAwIDYuNi0xNC45IDIwIDIwIDAgMCAwIDAtNy42bC0uNy0yLjljLS40LTEuNy0yLTUuNC0yLjUtNS44cS0uOS0uMi0xLjkgMS41YTYwIDYwIDAgMCAxLTExLjEgMTIuMiA5MyA5MyAwIDAgMS0zMi42IDE1LjVjLS41IDAtMS44LjQtMi45LjYtMS43LjQtMiAuNC0zLjUgMGwtNy4yLTEuN3EtMy4xLS43LTQuMS0uN2wtMS42LS4zYTEyNSAxMjUgMCAwIDAtMzcuMiAxLjJsLTYgMS40Yy0xLjguNS0yIC41LTMuOC4xbC0zLS43cS0yLjItLjQtMy4zLS45bC0xLjktLjZhOTQgOTQgMCAwIDEtMjctMTMuOCA2NCA2NCAwIDAgMS0xMS44LTEzcS0uOS0xLjQtMS42LS41Ii8+PC9zdmc+Cg==";

export type TradoorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Tradoor, brand colour #F25A31. */
export function TradoorLogo({ size = 48, alt = "Tradoor", style, ...props }: TradoorLogoProps) {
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

export default TradoorLogo;
