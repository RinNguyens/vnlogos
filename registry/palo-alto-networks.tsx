// Palo Alto Networks logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHZpZXdCb3g9Ii0xLjcgLTEuNyA4My45IDYxLjIiPjx0aXRsZT5QYWxvIEFsdG8gTmV0d29ya3M8L3RpdGxlPjxwYXRoIGZpbGw9IiNmYTU4MmQiIGQ9Ik02My4zIDExLjUgNTEuOCAwIDQwLjMgMTEuNWw1LjcgNS43LTI4LjggMjguOSAxMS41IDExLjUgMTEuNS0xMS41LTUuNy01Ljd6TTI4LjggMCAwIDI4LjhsMTEuNSAxMS41IDI4LjgtMjguOHptNDAuMyAxNy4yTDQwLjIgNDYuMWwxMS41IDExLjUgMjguOC0yOC44eiIvPjwvc3ZnPgo=";

export type PaloAltoNetworksLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Palo Alto Networks, brand colour #FA582D. */
export function PaloAltoNetworksLogo({ size = 48, alt = "Palo Alto Networks", style, ...props }: PaloAltoNetworksLogoProps) {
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

export default PaloAltoNetworksLogo;
