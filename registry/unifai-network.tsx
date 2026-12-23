// UnifAI Network logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InVuaWZhaS1uZXR3b3JrLWcwIiB4MT0iNjYuNyIgeDI9Ii03NS40IiB5MT0iLTc5LjUiIHkyPSI4OS44IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjYTM5Y2Y1Ii8+PHN0b3Agb2Zmc2V0PSIuMiIgc3RvcC1jb2xvcj0iIzk5OThmNSIvPjxzdG9wIG9mZnNldD0iLjQiIHN0b3AtY29sb3I9IiM4ZjkzZjUiLz48c3RvcCBvZmZzZXQ9Ii42IiBzdG9wLWNvbG9yPSIjODQ4ZWY1Ii8+PHN0b3Agb2Zmc2V0PSIuOCIgc3RvcC1jb2xvcj0iIzdhODlmNiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzZlODRmNiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiMxODFiMjQiIGQ9Ik0wIDBoMjUwdjI1MEgweiIvPjxwYXRoIGZpbGw9InVybCgjdW5pZmFpLW5ldHdvcmstZzApIiBkPSJNNDAuNiAzMy43cS00LjIuOC02LjMgNWwtLjcgMS40djE4LjNjLjEgMjEuMyAwIDIwLjIgMi40IDIyLjYgMi41IDIuNiAxLjMgMi41IDIyLjUgMi41bDE4LjQuMSAxLjUtLjZxMS41LS41IDIuOS0yYzIuNS0yLjUgMi4zLTEuNCAyLjMtMjIuNlY0MGwtLjctMS41cS0xLjQtMy00LjItNC4zbC0xLjYtLjdINTkuNXptMTMzLjEgMGE4IDggMCAwIDAtNi4xIDQuN2wtLjcgMS41LS4yIDE1LjRjMCA5LS4yIDE1LjgtLjQgMTYuNmEzNCAzNCAwIDAgMS0yMy4yIDI2LjZjLTUgMS41LTUuNCAxLjUtMjEuNSAxLjctMTMuNy4xLTE0LjguMS0xNiAuNmE5IDkgMCAwIDAtNC42IDQuM2wtLjcgMS41djE4LjVjMCAyMS4zLS4yIDIwIDIuNCAyMi43IDIuNyAyLjYgMS40IDIuNSAyMi45IDIuNGgxOC41bDEuMi0uNnEyLjUtMS4zIDQtMy45bC44LTEuNi4yLTE1LjJjLjEtMTYuNy4xLTE2LjMgMS43LTIxLjVhMzQgMzQgMCAwIDEgMjUuNS0yM2MxLjYtLjQgMy44LS41IDE3LjMtLjcgMTAuNyAwIDE1LjYtLjIgMTYuMS0uNGE5IDkgMCAwIDAgNS40LTUuMWMuNi0xLjMuNi0xLjUuNi0xOC4yLjEtMTAuMiAwLTE3LjctLjEtMTguN3EtLjctNS00LjgtNi45bC0xLjYtLjhoLTE3Ljh6bTguMiA2Ni41YTE3IDE3IDAgMCAwLTE0LjMgMTEuN2wtLjcgMi0uMiAxOS41YTI3NiAyNzYgMCAwIDEtLjQgMjAuNiAxOCAxOCAwIDAgMS04LjQgMTAuNmMtNCAyLTIuMyAyLTMyLjcgMi0zMC4yIDAtMjguNSAwLTMyLjQtMS45LTQtMi03LjMtNi04LjUtMTAuNi0uNS0xLjgtLjUtMi43LS41LTI0IDAtMjMuMyAwLTIzLjQtMS4xLTI1LjVhOSA5IDAgMCAwLTMuNS0zLjVsLTEuMy0uNy0xOC44LS4xYy0yMC41IDAtMTkuNy0uMS0yMiAxLjVhOCA4IDAgMCAwLTMgNC4xYy0uNiAyLS42IDU2IDAgNjAuM2E1OCA1OCAwIDAgMCA1MS43IDUwYzQuNC41IDc0LjguMiA3OS40LS4zYTU4IDU4IDAgMCAwIDUxLjItNTAuNmMuNi00LjQuOC01Ni40LjItNTguNS0uOC0zLTIuMS00LjYtNS02bC0xLjQtLjZ6Ii8+PC9zdmc+Cg==";

export type UnifaiNetworkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** UnifAI Network, brand colour #7D8BF6. */
export function UnifaiNetworkLogo({ size = 48, alt = "UnifAI Network", style, ...props }: UnifaiNetworkLogoProps) {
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

export default UnifaiNetworkLogo;
