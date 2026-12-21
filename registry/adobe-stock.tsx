// Adobe Stock logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MiA0MiI+PHRpdGxlPkFkb2JlIFN0b2NrPC90aXRsZT48cGF0aCBmaWxsPSIjMDAwYjFkIiBkPSJNMzQuNDcgMEg3LjUzQTcuNTMgNy41MyAwIDAgMCAwIDcuNTN2MjYuOTRBNy41MyA3LjUzIDAgMCAwIDcuNTMgNDJoMjYuOTRBNy41MyA3LjUzIDAgMCAwIDQyIDM0LjQ3VjcuNTNBNy41MyA3LjUzIDAgMCAwIDM0LjQ3IDAiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMjIuMTMgMTEuOTktLjAzIDUuMDVjLTEuMS0uODMtMy4zLTEuNzYtNS45OC0xLjc2LTEuNiAwLTIuMjMuNTItMi4yMyAxLjI0IDAgLjczLjUgMS4wMSAyLjYgMS42MiA1LjU1IDEuNjIgNi45NyAzLjUzIDYuOTcgNi40NSAwIDMuODQtMy4xOCA2LjItOC4xNSA2LjJhMTMuNSAxMy41IDAgMCAxLTYuOTctMS43M2wuMDMtNS4yNWMxLjggMS4zOCA0LjQyIDIuNCA2LjkgMi40IDEuNiAwIDIuMzItLjQ0IDIuMzItMS4yOHMtLjc1LTEuMjQtMi44LTEuNzljLTMuOTMtMS4xLTYuNy0yLjQ2LTYuNy02LjI0IDAtMy42NyAyLjk3LTYuMjEgOC4wMy02LjIxIDIuMzQgMCA0LjY1LjQzIDYgMS4zbTguOTkgMy40OWgyLjc4djQuMDJIMzEuMXY1LjE0YzAgMS4zOS41OCAxLjkxIDEuNTYgMS45MS4zMiAwIC43OC0uMDYgMS4yMi0uMmwuMDMgMy45OWE3IDcgMCAwIDEtMi42My4zN2MtMy4zIDAtNS4yMy0xLjU2LTUuMjMtNS4yNlYxOS41aC0yLjE3di00LjAyaDIuMTdWMTEuN2g1LjA1eiIvPjwvc3ZnPgo=";

export type AdobeStockLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Adobe Stock. */
export function AdobeStockLogo({ size = 48, alt = "Adobe Stock", style, ...props }: AdobeStockLogoProps) {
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

export default AdobeStockLogo;
