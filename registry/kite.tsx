// Kite logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48ZyBmaWxsPSJub25lIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzMy42NCA0OC42NylzY2FsZSgzLjg3MDA0KSI+PHBhdGggZmlsbD0idXJsKCNraXRlLXBhaW50MF9saW5lYXJfMl8xNDA0KSIgZD0iTTM3LjU2IDQwLjQyYTkuNSA5LjUgMCAwIDAgMi41LTUuNDNsLjM3LTIuOTRjMi44Ni0yMy4xOSAyLjg2LTIzLjQ1IDIuODYtMjMuOHYtLjI4YTguMiA4LjIgMCAwIDAtMi45LTUuOTZBOC41IDguNSAwIDAgMCAzMy45LjA2TDcuMjYgMy4zQTguMjcgOC4yNyAwIDAgMCAwIDExLjdhOC4yIDguMiAwIDAgMCA0LjU4IDcuMDJjMy4wNyAxLjQzIDkuMjUgMy4xIDEyLjkzIDYuNzVzNS4zMyA5LjggNi43OCAxMi44NHYuMDJhOC4zIDguMyAwIDAgMCA3LjQgNC42IDggOCAwIDAgMCA1Ljg3LTIuNSIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yNi4zNiAzNC42NGE1LjMyIDUuMzIgMCAwIDAgMTAuNjYgMCA1LjMzIDUuMzMgMCAwIDAtMTAuNjcgMG0zLjItMjYuMzRhNS4zMiA1LjMyIDAgMCAwIDEwLjY3IDAgNS4zMyA1LjMzIDAgMCAwLTEwLjY3IDBNMy4wNiAxMS40OGE1LjMzIDUuMzMgMCAwIDAgMTAuNjcgMCA1LjMzIDUuMzMgMCAwIDAtMTAuNjcgMCIgb3BhY2l0eT0iLjQiLz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImtpdGUtcGFpbnQwX2xpbmVhcl8yXzE0MDQiIHgxPSI5LjE1IiB4Mj0iMzYuNzUiIHkxPSIyOC44IiB5Mj0iLTMuNiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM5Yjg1NjQiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNkYmQ1YzciLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48L2c+PC9zdmc+Cg==";

export type KiteLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Kite, brand colour #FFFFFF. */
export function KiteLogo({ size = 48, alt = "Kite", style, ...props }: KiteLogoProps) {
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

export default KiteLogo;
