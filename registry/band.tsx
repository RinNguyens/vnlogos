// Band logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImJhbmQtYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzhmOGZmZiIvPjxnIGNsaXAtcGF0aD0idXJsKCNiYW5kLWMpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTQwIDU1LjktMy4yLjNjLTQuMi4xLTE4LjIgNS41LTI1LjcgMTBhMTIzIDEyMyAwIDAgMC0zMyAyOC4xbC0yLjcgMy40YTEzMyAxMzMgMCAwIDAtNy43IDEwLjlBNzggNzggMCAwIDAgNTYgMTM4LjhhMzAgMzAgMCAwIDAtLjEgMTAgMjQgMjQgMCAwIDAgMTkgMjEuN2MxLjYuNCAzLjEgMSAzLjQgMS4ycy44IDEuNyAxLjIgMy40YzMuNiAxMy44IDE0LjcgMjAuNyAzMC41IDE5IDE0LjUtMS41IDMwLjgtOS41IDQ2LjgtMjNhMTg2IDE4NiAwIDAgMCAxNy40LTE4LjJjNi42LTguNiAxMi42LTE4LjMgMTQuNi0yMy41bDEuMy0zLjNhNTYgNTYgMCAwIDAgNC40LTIxLjlxLTEtMTkuNi0xOC43LTI0LjZsLTIuNy0uNmMtMS4yIDAtMS42LS43LTIuNC00LjFBMjQgMjQgMCAwIDAgMTU5IDU5Yy01LjItMy0xMi4zLTQuMS0xOS4xLTMuMm0xMC41IDEzLjVjOCAyLjggMTAuMSAxMS41IDUuOCAyNS0xIDMuNC0xLjQgNC4yLTMuMiA4LjVhMTE0IDExNCAwIDAgMS0zOC43IDQzLjRjLTMuNCAyLjMtMy42IDIuNS01LjIgNS42LTIuOCA1LjUtNC45IDEyLjQtNCAxMy41LjUuNiAxLjEuNCA0LS45QTEyNiAxMjYgMCAwIDAgMTU3IDEyMmE5MSA5MSAwIDAgMCAxMy43LTI5LjNsLjctLjcgMS40LjNjOS4yIDIgMTEuMyAxMy41IDUuMyAyOWEzMSAzMSAwIDAgMS0yLjMgNS4xYy0yLjkgNi40LTkuMyAxNS45LTE1LjMgMjIuNmExMDAgMTAwIDAgMCAxLTQ3LjIgMzEuNWMtMy45IDEtMTEuNSAxLTE0LS4xLTUtMi03LjItNS42LTcuNS0xMi4zYTM4IDM4IDAgMCAxIDEuOC0xMiA5NSA5NSAwIDAgMSAxNi4yLTI4LjcgMTE3IDExNyAwIDAgMSAyNi0yMy45YzMuNC0yLjQgMy4zLTIuMiA1LjEtNS42IDItMy44IDMuOC05IDQuMi0xMS43LjQtMi41LS45LTIuNS02LjEuM2ExMzEgMTMxIDAgMCAwLTQ5LjIgNDYuNyA5NCA5NCAwIDAgMC05IDIwYy0xLjEgNC4yLTEuMSA0LjItMS45IDQuNC0xLjYuNi01LjctMS40LTcuNS0zLjctNi4xLTcuOS0xLjQtMjYuNyAxMS00My43IDMuOS01LjUgNC45LTYuNyA3LjMtOS4zbDMuNS0zLjkgNS41LTUuM2E5MSA5MSAwIDAgMSAzNy0yMiAyOCAyOCAwIDAgMSAxNC44LS4zIi8+PC9nPjwvc3ZnPgo=";

export type BandLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Band, brand colour #8F8FFF. */
export function BandLogo({ size = 48, alt = "Band", style, ...props }: BandLogoProps) {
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

export default BandLogo;
