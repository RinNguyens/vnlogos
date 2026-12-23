// River logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9InJpdmVyLWcwIiBjeD0iMTU5IiBjeT0iNjgiIHI9IjEzMi43IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMzFlNmZmIi8+PHN0b3Agb2Zmc2V0PSIuMiIgc3RvcC1jb2xvcj0iIzJkY2NmZiIvPjxzdG9wIG9mZnNldD0iLjQiIHN0b3AtY29sb3I9IiMyOWIwZmYiLz48c3RvcCBvZmZzZXQ9Ii42IiBzdG9wLWNvbG9yPSIjMjU5M2ZmIi8+PHN0b3Agb2Zmc2V0PSIuOCIgc3RvcC1jb2xvcj0iIzIxNzZmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzFlNWZmZiIvPjwvcmFkaWFsR3JhZGllbnQ+PGNsaXBQYXRoIGlkPSJyaXZlci1jIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1Ii8+PGcgY2xpcC1wYXRoPSJ1cmwoI3JpdmVyLWMpIj48cGF0aCBmaWxsPSJ1cmwoI3JpdmVyLWcwKSIgZD0iTTk2LjEgNjdjLTMuMyAxLjMtMi41IDEyIDEuNCAxOC42IDYuMiAxMC40IDIxLjMgMTMuNSAzMS44IDYuNCAxOC43LTEyLjUgMzcuNS0xMi4yIDUxLjEuOCAzIDMgMy4xIDMgMi41LTFhMjkgMjkgMCAwIDAtMjAuMi0yMy41Yy01LjEtMS41LTMuNC0xLjQtMzYtMS41LTE2LjcgMC0zMC4zIDAtMzAuNi4ybS0yMSA5YTI5IDI5IDAgMCAwLTcuOCAxNS40Yy0uNiAzLjgtLjcgMTktLjIgMjNhMjkuMiAyOS4yIDAgMCAwIDM1LjEgMjUuNWM3LjQtMS41IDEyLjctNC42IDIyLjctMTMuNCA2LjktNi4xIDExLTguNyAxNy4zLTEwLjhhMzYgMzYgMCAwIDEgMzguNCA5LjhsMi42IDIuNXYtNi41YTMzIDMzIDAgMCAwLTIuMS0xMy43IDI3IDI3IDAgMCAwLTI3LTE3LjJjLTcuMy4yLTEyLjMgMi42LTIyIDEwLjNsLTYuNCA0LjhBMzAuOCAzMC44IDAgMCAxIDc3LjIgNzljMC0yLjctLjItNC43LS4yLTQuNy0uMSAwLTEgLjgtMS45IDEuOG03NC4zIDQ4LjNjLTguNSAxLTEzLjQgNC4zLTIxLjcgMTRhNDIgNDIgMCAwIDEtMTYuOSAxMy41IDM5IDM5IDAgMCAxLTQxLjEtNy44IDEyIDEyIDAgMCAwLTIuNy0yLjJjLS4zLjQgMCAxNS40LjQgMTcuNSAyIDEwLjMgOS41IDE5LjEgMTkuNSAyMi40IDQuNiAxLjYgMy4xIDEuNiAzNy45IDEuNiAzMSAwIDMxLjggMCAzNC4yLS42YTI5LjYgMjkuNiAwIDAgMC05LjYtNTguNCIvPjwvZz48L3N2Zz4K";

export type RiverLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** River, brand colour #000000. */
export function RiverLogo({ size = 48, alt = "River", style, ...props }: RiverLogoProps) {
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

export default RiverLogo;
