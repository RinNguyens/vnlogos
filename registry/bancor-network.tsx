// Bancor Network logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImJhbmNvci1uZXR3b3JrLWcwIiB4MT0iMzUuNCIgeDI9IjE5MC45IiB5MT0iNDIuMiIgeTI9IjIyNy41IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjNTRkMWFjIi8+PHN0b3Agb2Zmc2V0PSIuMiIgc3RvcC1jb2xvcj0iIzQ0Y2NiNiIvPjxzdG9wIG9mZnNldD0iLjQiIHN0b3AtY29sb3I9IiMzM2M2YzEiLz48c3RvcCBvZmZzZXQ9Ii42IiBzdG9wLWNvbG9yPSIjMjJjMWNjIi8+PHN0b3Agb2Zmc2V0PSIuOCIgc3RvcC1jb2xvcj0iIzExYmNkNyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzBmYmJkOSIvPjwvbGluZWFyR3JhZGllbnQ+PGNsaXBQYXRoIGlkPSJiYW5jb3ItbmV0d29yay1jIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSJ1cmwoI2JhbmNvci1uZXR3b3JrLWcwKSIvPjxnIGNsaXAtcGF0aD0idXJsKCNiYW5jb3ItbmV0d29yay1jKSI+PHBhdGggZD0ibTEwMS40IDU0LjctMjAgMTEuNWMtLjMuMy0uNi4xIDIwLjggMTIuM2wxOSAxMC44IDEuOC0xIDE5LjgtMTEuNCAxOC40LTEwLjdjLjUtLjQuMy0uNi01LjctNGwtOS4yLTUuMi0xNC4xLTgtMTAuNi01LjdjLS4zIDAtOS4zIDUtMjAuMiAxMS40TTc0IDc3Ljh2NDYuM2w0LjMgMi42YTk3MCA5NzAgMCAwIDAgMzUuNCAyMC40Yy4xLS4yLjItMTAgLjItMjMuM2wtLjEtMjMuMS02LjktNEM3MS4yIDc1LjcgNzQuMiA3Ny40IDc0IDc3LjhtNzUuNyAxMUwxMzAgMTAwLjZjLS41LjUtLjUuNy0uNSAyMy40cTAgMjMuMS4zIDIzLjFjLjIuMiAzOC4zLTIyIDM5LjMtMjIuOC40LS4zLjQtMS44LjQtMjMuNSAwLTEyLjYgMC0yMy0uMi0yMy4xLS4xLS4xLTguOSA1LTE5LjUgMTEuMW03LjEgNTguNC0yNy4yIDE2LjFjLS4zLjUtLjIgNDYuMSAwIDQ2LjNzMTIuNS03IDI3LjQtMTUuN2wyNy4yLTE2di0yMy4yYzAtMTIuNy0uMS0yMy4yLS4yLTIzLjMtLjIgMC0xMi40IDctMjcuMiAxNS44bS04Mi43LTdjLS40LjMtLjIgNDYuMi4xIDQ2LjUgMSAuOCAzOS4zIDIzIDM5LjUgMjIuOS4xIDAgLjItOS44LjItMjMuMnYtMjMuMmwtMS0uNUw3NC40IDE0MHoiLz48L2c+PC9zdmc+Cg==";

export type BancorNetworkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Bancor Network, brand colour #2AC3C7. */
export function BancorNetworkLogo({ size = 48, alt = "Bancor Network", style, ...props }: BancorNetworkLogoProps) {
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

export default BancorNetworkLogo;
