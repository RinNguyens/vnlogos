// TiDB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjczIC0wLjczIDMyLjY1IDM3LjQ2Ij48dGl0bGU+VGlEQjwvdGl0bGU+PGcgY2xpcC1wYXRoPSJ1cmwoI3RpZGItYSkiPjxwYXRoIGZpbGw9IiNkYzE1MGIiIGQ9Ik0wIDI2Ljk2VjkuMDVhLjEuMSAwIDAgMSAuMDUtLjA4TDE1LjU1IDBhLjEuMSAwIDAgMSAuMSAwbDE1LjUgOC45NWEuMS4xIDAgMCAxIC4wNC4wOHYxNy45MWEuMS4xIDAgMCAxLS4wNS4wOWwtMTUuNSA4Ljk1YS4xLjEgMCAwIDEtLjEgMEwuMDUgMjcuMDRRMCAyNyAwIDI2Ljk2Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEwLjM4IDE1LjAzaC0uMDRsLTUuMDkgMi45NGgtLjAycS0uMDMgMC0uMDMtLjAzVjEybC4wMi0uMDJMMTUuNTYgNmguMDNsNS4xMyAyLjk3aC4wMXYuMDRMMTUuNTcgMTJsLS4wMi4wMnYxNy45NnEtLjAyLjAyLS4wNC4wMWwtNS4xMy0yLjk1ek0yMC44IDI3cS0uMDQgMC0uMDQtLjA0VjE1LjAzcTAtLjAyLjAyLS4wM2w1LjE1LTIuOThoLjAycS4wMyAwIC4wMy4wM3YxMS45M2wtLjAxLjA0LTUuMTUgMi45N3oiLz48L2c+PGRlZnM+PGNsaXBQYXRoIGlkPSJ0aWRiLWEiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoMzEuMTl2MzZIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48L3N2Zz4K";

export type TidbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** TiDB, brand colour #DC150B. */
export function TidbLogo({ size = 48, alt = "TiDB", style, ...props }: TidbLogoProps) {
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

export default TidbLogo;
