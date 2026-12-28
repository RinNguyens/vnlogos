// Neverland logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im5ldmVybGFuZC1iZyIgeDE9IjI1NiIgeDI9IjI1NiIgeTE9IjAiIHkyPSI1MTIiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMxYTIwNmYiLz48c3RvcCBvZmZzZXQ9Ii41IiBzdG9wLWNvbG9yPSIjMzAxMDYwIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNDcwMTUzIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiIGZpbGw9InVybCgjbmV2ZXJsYW5kLWJnKSIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0zMDcuNyAxNDYuN2E2NSA2NSAwIDAgMCA1Ny41IDU3LjZjMTcuNyAyIDQwLjUgMy4yIDcwIDMuMi0yOS41IDAtNTIuMyAxLjMtNzAgMy4yYTY1IDY1IDAgMCAwLTU3LjUgNTcuNmMtMiAxNy43LTMuMiA0MC41LTMuMiA3MCAwLTI5LjUtMS4zLTUyLjMtMy4yLTcwYTY1IDY1IDAgMCAwLTU3LjYtNTcuNmMtMTcuNy0yLTQwLjUtMy4yLTcwLTMuMiAyOS41IDAgNTIuMy0xLjIgNzAtMy4yYTY1IDY1IDAgMCAwIDU3LjYtNTcuNmMyLTE3LjYgMy4yLTQwLjQgMy4yLTY5LjkgMCAyOS41IDEuMiA1Mi4zIDMuMiA3ME0xNjYgMzA3LjVhNDMgNDMgMCAwIDAgMzguNSAzOC40cTE3LjQgMiA0Ni42IDIuMWE0MzQgNDM0IDAgMCAwLTUwLjMgMi43IDQzIDQzIDAgMCAwLTM0LjcgMzcuOSA0MzQgNDM0IDAgMCAwLTIuMiA0Ni42IDQzNSA0MzUgMCAwIDAtMi42LTUwLjMgNDMgNDMgMCAwIDAtMzcuOS0zNC43IDQzNCA0MzQgMCAwIDAtNDYuNi0yLjIgNDM1IDQzNSAwIDAgMCA1MC4zLTIuNiA0NCA0NCAwIDAgMCAyOS0yMC42IDQzIDQzIDAgMCAwIDUuNy0xNy4zcTItMTcuNCAyLjEtNDYuNi4xIDI5LjIgMi4yIDQ2LjYiLz48L3N2Zz4K";

export type NeverlandLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Neverland, brand colour #301060. */
export function NeverlandLogo({ size = 48, alt = "Neverland", style, ...props }: NeverlandLogoProps) {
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

export default NeverlandLogo;
