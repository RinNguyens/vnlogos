// CoW Protocol logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iI2YyY2QxNiIvPjxwYXRoIGZpbGw9IiM1NDQwMDMiIGQ9Ik01NS41IDc5LjQgNjcuOCA5OEg1My42Yy0xMS40IDAtMTQuMyAwLTE0LjMuMmwuNyAyLjUgNSAxNS43YzEuOSA2IDIuMyA3LjIgMyA4LjUgMi42IDUuMyA3LjQgOSAxMy4zIDEwLjQgMS4yLjIgMi4xLjMgNi42LjRoNS4ybC4yLjYgMS43IDUuNCAzIDkuNiAyLjcgOC4zIDIuNiA4LjNjMi44IDguOCAzIDkuNCAzLjggMTFhMTkgMTkgMCAwIDAgMTMuMiAxMC4zbDEuNi40aDIzYzIyLjQgMCAyMy4yIDAgMjQuNS0uM3E3LjQtMS42IDExLjctNy41YzEuOS0yLjQgMi4zLTMuNSA2LTE1LjNsOC40LTI2LjMgMS4zLTR2LS41aDUuM2E0MiA0MiAwIDAgMCA2LjYtLjRjNS0xLjEgOS41LTQuMiAxMi4xLTguMyAxLjMtMS44IDItMy43IDMuNy04LjlsNS40LTE3LjIuOC0yLjdjMC0uMS0zLS4yLTE0LjMtLjJoLTE0LjJsMTMtMTkuOCAyLTNINTIuOHptNTEuMSAzNC4zYzQuMy44IDcuOCA0LjkgOC4zIDkuNmExMSAxMSAwIDAgMS03LjIgMTEuOHEtMi4zLjgtNC42LjNjLTUtMS04LjUtNS40LTguNS0xMC45YTExIDExIDAgMCAxIDguMS0xMC44em00MC44LjFxMi42LjcgNC44IDIuOCAzLjEgMy4yIDMuMiA4YzAgNS40LTMuNSA5LjgtOC41IDEwLjhhMTAgMTAgMCAwIDEtMTEtNi4zIDEyIDEyIDAgMCAxIC40LTkuOGMxLjQtMi45IDQuMy01LjEgNy4yLTUuNi44LS4xIDMgMCAzLjkuMSIvPjwvc3ZnPgo=";

export type CowProtocolLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** CoW Protocol, brand colour #F2CD16. */
export function CowProtocolLogo({ size = 48, alt = "CoW Protocol", style, ...props }: CowProtocolLogoProps) {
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

export default CowProtocolLogo;
