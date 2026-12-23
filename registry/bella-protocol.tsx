// Bella Protocol logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMDBjOWE2IiBkPSJNNzUuNSA2Mi44Yy01IC44LTkgNC42LTEwLjEgOS41LS42IDIuMy0uNiA2OCAwIDcwLjUuNyAzLjYgMy42IDcuMiA2LjggOC42bDEuNC42Yy42LjMgMyAuNCAxMS40LjQgOSAuMSAxMC41LjIgMTAuNy41cTAgLjUuNSAwIC4zLS4yIDAtLjZjLS4zLS40LS4zLTM1IDAtMzYuOWExMyAxMyAwIDAgMSA5LTkuNGMxLjUtLjQgNTAuNi0uMyA1My42LjEgNCAuNiA4IDEuNyA4LjEgMi4ycS4xLjYuNS4ydC4xLS42bC0uNC0yLjJhNDUuNSA0NS41IDAgMCAwLTM3LjktNDIuNWMtMi44LS41LTMuMy0uNS0yNy42LS42LTE0LjEgMC0yNS4zIDAtMjYgLjIiLz48cGF0aCBmaWxsPSIjMGVhZmY3IiBkPSJNMTY3IDEwOC45YzAgLjYgMCAyLjItLjIgMy41YTQ1IDQ1IDAgMCAxLTQwLjUgMzkuOCA0MDYgNDA2IDAgMCAxLTMwLjUgMGMtLjIgMTMuMiAwIDMyIC4zIDMzLjMgMSA0LjkgNSA4LjggOS44IDkuOCAyLjQuNCA1MS45LjEgNTQuNS0uNGE0NSA0NSAwIDAgMCA3LjUtODYuOGMtMS0uNS0xLS41LTEgLjgiLz48L3N2Zz4K";

export type BellaProtocolLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Bella Protocol, brand colour #0EAFF7. */
export function BellaProtocolLogo({ size = 48, alt = "Bella Protocol", style, ...props }: BellaProtocolLogoProps) {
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

export default BellaProtocolLogo;
