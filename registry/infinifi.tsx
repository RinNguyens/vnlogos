// infiniFi logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAzMiAzMiI+PGcgY2xpcC1wYXRoPSJ1cmwoI2luZmluaWZpLWNsaXAwXzkyM18yMDIxMCkiPjxyZWN0IHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0iIzAwMCIgcng9IjE2Ii8+PHBhdGggZmlsbD0idXJsKCNpbmZpbmlmaS1wYWludDBfbGluZWFyXzkyM18yMDIxMCkiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTYuNCAxOC45MWMzLjA3IDMuMDggNy4yMiAzLjkyIDkuMjUgMS44OXMxLjItNi4xOC0xLjg4LTkuMjYtNy4yMi0zLjkyLTkuMjYtMS44OGMtMi4wMyAyLjAzLTEuMTkgNi4xOCAxLjg5IDkuMjVtMS42Mi40MWMyLjc0IDIuMTUgNS45MSAyLjY3IDcuMDggMS4xOCAxLjE2LTEuNDktLjEyLTQuNDQtMi44Ni02LjU4LTIuNzUtMi4xNC01LjkyLTIuNjctNy4wOC0xLjE4LTEuMTYgMS41LjEyIDQuNDQgMi44NiA2LjU4IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBmaWxsPSJ1cmwoI2luZmluaWZpLXBhaW50MV9saW5lYXJfOTIzXzIwMjEwKSIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMjUuNiAxMy4yMmMtMy4wNy0zLjA3LTcuMjItMy45MS05LjI1LTEuODhzLTEuMiA2LjE4IDEuODggOS4yNmMzLjA3IDMuMDcgNy4yMiAzLjkyIDkuMjUgMS44OHMxLjItNi4xOC0xLjg4LTkuMjZtLTEuNTktLjM3Yy0yLjc0LTIuMTUtNS45MS0yLjY3LTcuMDgtMS4xOC0xLjE2IDEuNDkuMTIgNC40MyAyLjg2IDYuNTggMi43NSAyLjE0IDUuOTIgMi42NyA3LjA4IDEuMTggMS4xNi0xLjUtLjEyLTQuNDQtMi44Ni02LjU4IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTYuNzUgNi4yMmgzLjA0bC00LjQ3IDE5LjU2aC0zLjA0eiIvPjwvZz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImluZmluaWZpLXBhaW50MF9saW5lYXJfOTIzXzIwMjEwIiB4MT0iMTEuNTIiIHgyPSIxMy4yNSIgeTE9IjE4LjkyIiB5Mj0iMjEuNzQiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9Ii4wNyIgc3RvcC1jb2xvcj0iI2ZmZiIvPjxzdG9wIG9mZnNldD0iMSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJpbmZpbmlmaS1wYWludDFfbGluZWFyXzkyM18yMDIxMCIgeDE9IjE5Ljg0IiB4Mj0iMTguNzUiIHkxPSIxNC42NSIgeTI9IjEwLjQiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjZmZmIi8+PHN0b3Agb2Zmc2V0PSIxIi8+PC9saW5lYXJHcmFkaWVudD48Y2xpcFBhdGggaWQ9ImluZmluaWZpLWNsaXAwXzkyM18yMDIxMCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGgzMnYzMkgweiIvPjwvY2xpcFBhdGg+PC9kZWZzPjwvc3ZnPgo=";

export type InfinifiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** infiniFi, brand colour #000000. */
export function InfinifiLogo({ size = 48, alt = "infiniFi", style, ...props }: InfinifiLogoProps) {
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

export default InfinifiLogo;
