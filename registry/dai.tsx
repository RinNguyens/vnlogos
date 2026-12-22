// Dai logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImRhaS1nIiB4MT0iMCIgeDI9IjAiIHkxPSIwIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZjlhZTE5Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZmJjODU1Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiIGZpbGw9InVybCgjZGFpLWcpIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTc4LjcgNjYuMy0uNi4zYy0uNi42LS42LjItLjYgMTguOCAwIDE5LjQgMCAxOC0uOCAxOC42LS4zLjMtLjUuMy03LjQuNC03LjggMC03LjUgMC04IC44LS4zLjUtLjQgMTEtLjEgMTJzLjIgMSA4IDFjNy42IDAgNy40IDAgOCAuNy40LjUuNCAxMiAwIDEyLjYtLjUuOC0uMi44LTggLjktOCAwLTcuNiAwLTggMS0uMy44LS4zIDExLjMgMCAxMiAuNS45LjMuOCA4IC45IDcuMyAwIDcuNCAwIDcuOC42LjMuNC4zLjQuNCAxOC4yIDAgMTcuOSAwIDE3LjkuMyAxOC4yLjYuOC0xLjQuOCAyNi4yLjhzMjYuNyAwIDMyLS44YTU5IDU5IDAgMCAwIDQ3LjItMzQuN3EuOC0yIDItMi4yLjUtLjIgNi42LS4yYzYuNyAwIDYuOSAwIDcuMy0uN2E3OCA3OCAwIDAgMC0uMS0xMi4zYy0uNC0uOC0uNS0uOC01LjUtLjhxLTQuNCAwLTQuOC0uMi0xLS4zLS45LTEuNXYtNi4xYy4xLTUgLjItNS41LjQtNS44LjQtLjYuNi0uNyA1LjQtLjdzNSAwIDUuNC0uOGE3MiA3MiAwIDAgMCAwLTEyLjJjLS41LS43LS42LS43LTcuMS0uN3EtNS45IDAtNi41LS4yYy0uOC0uMi0xLjItLjctMi0yLjQtOS0yMS0yOC40LTMzLjktNTMuNS0zNS41LTIuNC0uMi01MC42LS4yLTUxLjEgMG01My4yIDEyLjVhNDUgNDUgMCAwIDEgMzQuNSAyMC4xYzIuMiAzLjMgMi42IDQuMyAxLjkgNS0uMy4zLS4zLjMtMzguMS4zLTQyLjMgMC0zOC41LjEtMzktLjgtLjItLjUtLjQtMjIuOC0uMi0yMy42cS4zLTEgMS0xLjNoMTguOGMxOC4zIDAgMTguMyAwIDIxIC4zbTQxIDM5LjdjLjkuNiAxIDIgMSA3LjYtLjIgNC44LS4yIDUuMi0xLjIgNi0uMy4yLS4zLjItNDAuNC4yLTQzLjMgMC00MC41IDAtNDEtLjctLjQtLjUtLjQtMTIgMC0xMi42LjQtMS0zLjgtLjkgNDEuMS0uOSA0MCAwIDQwIDAgNDAuNC4zbS00LjggMjhjLjguNS41IDEuNC0xLjYgNC42YTQ3IDQ3IDAgMCAxLTM2IDIwLjFjLTMuNS40LTM3LjkuNC0zOC41IDAtMS0uNC0xIC42LTEtMTIuMWwuMS0xMS43cS4zLTEgMS4yLTEuMWMuMi0uMSAxMy4zLS4yIDM4LS4xIDM3LjQgMCAzNy40IDAgMzcuOC4zIi8+PC9zdmc+Cg==";

export type DaiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Dai, brand colour #F9B229. */
export function DaiLogo({ size = 48, alt = "Dai", style, ...props }: DaiLogoProps) {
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

export default DaiLogo;
