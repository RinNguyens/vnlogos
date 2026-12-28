// Tori Finance logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAxMDI0IDEwMjQiPjxyZWN0IHdpZHRoPSIxMDI0IiBoZWlnaHQ9IjEwMjQiIGZpbGw9IiNlOGU4ZTkiIHJ4PSIyMjQiLz48cGF0aCBmaWxsPSIjMWQxZDFkIiBkPSJtMzgxLjIgNzA3LjEtLjItMjYzLjZhMzAgMzAgMCAwIDAtMjkuOS0yOS40SDIwNy41bC03MC43LTEyNEw0MjUgMjkwYTc1LjcgNzUuNyAwIDAgMSA3MCA3NC42djQyMC4zem0yOTIuNi0yOTNhMzAgMzAgMCAwIDAtMzEuOCAyOS40djI2My4zTDUyOCA3ODVWMzYzLjNhNzYgNzYgMCAwIDEgNzAuMS03My4zaDI4OC4xbC03MC42IDEyNC4xeiIvPjwvc3ZnPgo=";

export type ToriFinanceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Tori Finance, brand colour #1D1D1D. */
export function ToriFinanceLogo({ size = 48, alt = "Tori Finance", style, ...props }: ToriFinanceLogoProps) {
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

export default ToriFinanceLogo;
