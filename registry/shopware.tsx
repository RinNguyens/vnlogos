// Shopware logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjcxIC0wLjY3IDM0LjcgMzQuMzUiPjx0aXRsZT5TaG9wd2FyZTwvdGl0bGU+PHBhdGggZmlsbD0iIzA4NzBmZiIgZD0iTTI2LjU3IDI5LjM5Yy0xLjQ0LTEuMDgtMy41OC0xLjktNS44NC0yLjc3LTIuNjktMS4wMy01LjczLTIuMi04LjAyLTRhOS41IDkuNSAwIDAgMS0zLjg2LTcuOUE4LjkgOC45IDAgMCAxIDEyLjQgNy41YzIuNi0yLjAyIDYuNTQtMy4xIDExLjQtMy4xcTIuMDIgMCAzLjguMjUuMTYgMCAuMjUtLjE0LjA3LS4xNi0uMDYtLjI3QTE2LjcgMTYuNyAwIDAgMCAxNi42NiAwQzEyLjIxIDAgOC4wMyAxLjcyIDQuODggNC44M0ExNi4zIDE2LjMgMCAwIDAgMCAxNi41YzAgNC40IDEuNzMgOC41NSA0Ljg4IDExLjY3QTE2LjYgMTYuNiAwIDAgMCAxNi42NiAzM2MzLjYgMCA3LjAzLTEuMTIgOS45MS0zLjIzcS4xLS4wOC4xLS4yYS4yLjIgMCAwIDAtLjEtLjE4Ii8+PHBhdGggZmlsbD0iIzA4NzBmZiIgZD0iTTMzLjI1IDE0Ljk4YS4yLjIgMCAwIDAtLjA4LS4xN2MtMy40OC0yLjg1LTYuMy00LjAyLTkuNy00LjAycS0yLjc1IDAtNC4xNiAxLjA4YTMgMyAwIDAgMC0xLjI0IDIuNDljMCAyLjgzIDMuNSA0LjEyIDcuNTUgNS42MiAyLjA5Ljc3IDQuMjQgMS41NyA2LjIyIDIuNjZhLjIuMiAwIDAgMCAuMi4wMS4yLjIgMCAwIDAgLjE0LS4xNCAxNiAxNiAwIDAgMCAxLjA3LTcuNTMiLz48L3N2Zz4K";

export type ShopwareLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Shopware, brand colour #0870FF. */
export function ShopwareLogo({ size = 48, alt = "Shopware", style, ...props }: ShopwareLogoProps) {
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

export default ShopwareLogo;
