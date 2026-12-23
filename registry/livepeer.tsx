// Livepeer logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImxpdmVwZWVyLWMiPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiIGZpbGw9IiMzMGE0NmMiLz48ZyBjbGlwLXBhdGg9InVybCgjbGl2ZXBlZXItYykiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik04Ny4yIDY3LjdjLS43LjctLjcgMTkgMCAxOS42LjUuNyAxOC44LjcgMTkuNCAwIC43LS42LjYtMTkgMC0xOS42YTk1IDk1IDAgMCAwLTE5LjQgMG0zNy41IDIzLjZjLS40LjItLjUgMS0uNSA5Ljh2OS42bC42LjRjLjUuNCAxLjguNCA5LjYuNCA4LjggMCA5LjEgMCA5LjYtLjUuOC0uNy44LTE5IDAtMTkuNi0uNS0uNS0xOC41LS42LTE5LjMtLjFtMzcuMiAyMy42Yy0uNi42LS42IDE5LjEgMCAxOS43LjcuNyAxOC44LjYgMTkuNCAwIC43LS44LjYtMTkgMC0xOS43cy0xOC44LS42LTE5LjQgMG0tNzQuNy4zYy0uNi41LS43IDE5LS4yIDE5LjVzMTkuMy40IDE5LjcgMGMuMi0uMi4zLTIuNy4zLTkuNyAwLTguOCAwLTkuNS0uNS05LjhhODkgODkgMCAwIDAtMTkuMyAwbTM3LjMgMjMuNmMtLjQuNC0uNCAxOS4yIDAgMTkuNnMxOS4xLjUgMTkuNiAwIC42LTE5IDAtMTkuNS0xOS0uNi0xOS41LS4xbS0zNy40IDIzLjhjLS41LjUtLjUgMTkgMCAxOS41LjcuNyAxOC45LjYgMTkuNSAwIC41LS43LjYtMTkgLjEtMTkuNXMtMTkuMi0uNS0xOS43IDAiLz48L2c+PC9zdmc+Cg==";

export type LivepeerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Livepeer, brand colour #30A46C. */
export function LivepeerLogo({ size = 48, alt = "Livepeer", style, ...props }: LivepeerLogoProps) {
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

export default LivepeerLogo;
