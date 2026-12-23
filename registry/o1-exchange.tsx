// o1.exchange logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMTMxNDE2IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTY5LjUgNTcuN2MtMS45IDEtMiAxLjYtMiAxMC42IDAgMTEuNy43IDExLTExLjYgMTEuMi0xMS40LjItMTAuNy0uNi0xMC43IDExIDAgOC44LjEgOS4zIDEuMyAxMC40LjUuNCAxIC41IDkgLjYgOS4yLjEgOS40LjIgMTEgMS44IDEgMS4yIDEgLjggMSAzMi4yIDAgMzIuOCAwIDMxLjIgMS40IDMyLjVsLjcuNiA4LjcuMWMxMCAuMSAxMCAwIDExLTEuNy43LTEuNS43LTEwNi40IDAtMTA3LjctMS0yLS44LTItMTAuNC0yLTggMC04LjYgMC05LjQuNE01OC42IDEwMnEtMS4yLjUtMiAxLjNsLS43LjctLjEgMzFjMCAzMy40LS4xIDMxLjcgMS40IDMzbC44LjhoOC40YzkuMyAwIDkuMSAwIDEwLjUgMS42IDEuMSAxLjIgMS4xIDEgMS4xIDEwIC4xIDkgLjIgOSAyIDEwLjNsLjguNmg2MS42bC45LS42YTUgNSAwIDAgMCAxLjQtMS43bC42LTEuMXYtMjkuOGMwLTMyIDAtMzEuMy0xLjMtMzIuNi0xLjYtMS42LTEuOC0xLjYtMTEtMS43bC04LjUtLjItLjctLjctLjctLjctLjEtOC41Yy0uMi0xMC4yLS4xLTEwLTIuNy0xMS40bC0xLjYtLjhIODkuM2MtMjguNSAwLTI5LjUgMC0zMC43LjVtNjEuOSAyMi43YzIuNSAxLjQgMi40LS4yIDIuNSAyMS4zIDAgMjAuNSAwIDIwLjItMS41IDIxLjhsLTEgMWgtMTkuOWMtMTkuNCAwLTIwIDAtMjAuOC0uNi0xLjYtMS0xLjUuMS0xLjUtMjEuNyAwLTIyLjEtLjItMjAuNCAxLjctMjEuNyAxLjMtMSAyLTEgMjAuOC0xSDExOXoiLz48L3N2Zz4K";

export type O1ExchangeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** o1.exchange, brand colour #131416. */
export function O1ExchangeLogo({ size = 48, alt = "o1.exchange", style, ...props }: O1ExchangeLogoProps) {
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

export default O1ExchangeLogo;
