// HackerOne logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjEzNi40IDQxLjUgMjM5LjIgNDI4LjkiPjx0aXRsZT5IYWNrZXJPbmU8L3RpdGxlPjxwYXRoIGZpbGw9Im5vbmUiIGQ9Ik0wIDBoNTEydjUxMkgweiIvPjxwYXRoIGQ9Ik0xNTIuOSA1NS4ycS04IDUuMy04IDEzLjJ2Mzc0LjNxMCA3LjQgOC40IDEzLjIgOCA2LjEgMjAgNi4yIDExLjItLjEgMTkuOS02LjIgOC43LTYgOC44LTEzLjJWNjguNHEuMi04LTguNC0xMy4yYTM4IDM4IDAgMCAwLTIwLjQtNS4zcS0xMi4yIDAtMjAuMyA1LjNtMTY0LjYgMTQ4LjZMMjQxIDI1MS40cS01LjMgNC42LTQuNSAxNC41dDguOSAxOC41YTM0IDM0IDAgMCAwIDE4LjYgMTFjNi42IDEuNCAxMiAxIDE1LjUtMi42bDMwLTE5djE2OHEwIDcuMyA4IDEzLjN0MjAgNi4xcTEyLS4xIDIwLjctNi4xIDguOC02IDguOS0xMy4zVjIxN3EwLTgtOC40LTEzLjNhMzggMzggMCAwIDAtMjAuOC01LjJxLTEzLjIgMC0yMC40IDUuMiIvPjwvc3ZnPgo=";

export type HackeroneLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** HackerOne, brand colour #000000. */
export function HackeroneLogo({ size = 48, alt = "HackerOne", style, ...props }: HackeroneLogoProps) {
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

export default HackeroneLogo;
