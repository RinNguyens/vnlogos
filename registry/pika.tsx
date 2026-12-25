// Pika logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgYXJpYS1sYWJlbD0iUGlrYSIgcm9sZT0iaW1nIiB2aWV3Qm94PSItMS4wMSAtMS4wMyA1Mi4wMyAxOC4wNSI+PHRpdGxlPlBpa2E8L3RpdGxlPjxwYXRoIGQ9Ik0xOS4yNyAwaC0yLjM5djIuNTZoMi40em0wIDMuNjdoLTIuMzlWMTUuOGgyLjR6bTE2LTEuODNoLTMuMzFMMjMuNyA4LjM5VjBoLTIuMzl2MTUuOGgyLjM5VjkuMTNsOC4zMyA2LjY3aDMuNDZsLTguOS03LjIxek04LjU4IDBIMHYxNS44aDIuMzl2LTUuNjJoNi4yYzUuNzcgMCA2LjQtMy41NiA2LjQtNS4xIDAtMS41Mi0uNjMtNS4wOC02LjQtNS4wOG0tLjQzIDcuODNIMi4zOVYyLjM0aDUuNzZjMyAwIDQuMjcuODIgNC4yNyAyLjc1IDAgMS45Mi0xLjI4IDIuNzQtNC4yNyAyLjc0bTI5Ljk1IDQuM2gtLjA1di4wMmguMDZ6bTAtLjAzaC0uMDV2LjAyaC4wNnoiLz48cGF0aCBkPSJNNDkuOSAxMy4wNFY2LjkyYzAtMy41OC0yLjE5LTUuMTgtNy4xLTUuMTgtNC4xMiAwLTYuNTggMS45LTYuNTggNS4wOGgyLjQxYzAtMS45IDEuMy0yLjc1IDQuMTgtMi43NSAzLjQ4IDAgNC43Mi43OSA0LjcyIDMuMDJsLTIuNDUuMzJjLTUuOTMuNzYtOS41IDEuMjItOS41IDQuNzNxLS4wMSAyLjA1IDEuNTcgMi45OGMuOTUuNTcgMi42NC44OCA0Ljc2Ljg4IDIuODYgMCA1LjI0LS43MSA1LjkyLTEuNzctLjA2Ljk2IDAgMS41NiAwIDEuNTZINTBzLS4xLTEuMS0uMS0yLjc1bS0yLjM3LTIuODhxMCAyLjIyLTEuNTggMy4xMmMtLjk1LjU1LTIuMzguOC00LjUuOC0xLjI5IDAtMy40Ni0uMjUtMy40Ni0xLjk2IDAtLjgzLjU3LTEuMzQgMS45NS0xLjc2IDEuNS0uNDQgNC4wMi0uNzkgNy42LTEuMnoiLz48L3N2Zz4K";

export type PikaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Pika, brand colour #000000. */
export function PikaLogo({ size = 48, alt = "Pika", style, ...props }: PikaLogoProps) {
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

export default PikaLogo;
