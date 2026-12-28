// xStocks logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMiAzMiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJ4c3RvY2tzLWEiIHgxPSIwIiB4Mj0iMSIgeTE9IjAiIHkyPSIwIiBncmFkaWVudFRyYW5zZm9ybT0ibWF0cml4KDMyIC0zMiAzMiAzMiAwIDMyKSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzFmZDU5YSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzVmY2VmMCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjeHN0b2Nrcy1hKSIgZD0iTTMyIC4yM3EtLjAyLS4yMS0uMjMtLjIzSDIxLjMzTDE2IDUuMzMgMTAuNjcgMEguMjNRLjAyLjAyIDAgLjIzdjEwLjQ0TDUuMzMgMTYgMCAyMS4zM3YxMC40NHEuMDIuMjEuMjMuMjNoMTAuNDRMMTYgMjYuNjcgMjEuMzMgMzJoMTAuNDRxLjIxLS4wMi4yMy0uMjNWMjEuMzNMMjYuNjcgMTYgMzIgMTAuNjd6Ii8+PC9zdmc+Cg==";

export type XstocksLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** xStocks, brand colour #1FD59A. */
export function XstocksLogo({ size = 48, alt = "xStocks", style, ...props }: XstocksLogoProps) {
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

export default XstocksLogo;
