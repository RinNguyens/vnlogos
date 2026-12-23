// Mind Network logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im1pbmQtbmV0d29yay1nMCIgeDE9IjAiIHgyPSIwIiB5MT0iODEuNSIgeTI9IjE2OC4yIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjN2JkZWFiIi8+PHN0b3Agb2Zmc2V0PSIuMiIgc3RvcC1jb2xvcj0iIzc3ZGZiOCIvPjxzdG9wIG9mZnNldD0iLjQiIHN0b3AtY29sb3I9IiM3NGUyYzUiLz48c3RvcCBvZmZzZXQ9Ii42IiBzdG9wLWNvbG9yPSIjNzBlNGQyIi8+PHN0b3Agb2Zmc2V0PSIuOCIgc3RvcC1jb2xvcj0iIzZkZTZkZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzZhZWFlZSIvPjwvbGluZWFyR3JhZGllbnQ+PGNsaXBQYXRoIGlkPSJtaW5kLW5ldHdvcmstYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzA2MGMwYiIvPjxnIGNsaXAtcGF0aD0idXJsKCNtaW5kLW5ldHdvcmstYykiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik04Ny42IDgyLjVhMzkxNSAzOTE1IDAgMCAwLTQxLjMgNDEuM2wtMS4zIDEuNHYyMmMwIDIxIDAgMjIgLjUgMjIuNHMyLjUuNCAyNS4zLjRoMjQuOGw5LjctOS42YzUuMy01LjMgOS44LTkuNyAxMC05LjdsLjcuNGMuMy4zIDIwLTE5LjIgMjAuNi0yMC41LjQtLjcuNC0yLjUuNC0xMy41IDAtMTIuNSAwLTEyLjYtLjYtMTIuMnEtLjQuMy0xIC4yYy0uNC0uMS0uNC0uNS0uNC0xMi4yIDAtMTEuNCAwLTEyLjEtLjQtMTIuNXMtMi40LS40LTIyLjQtLjRoLTIyeiIvPjxwYXRoIGZpbGw9InVybCgjbWluZC1uZXR3b3JrLWcwKSIgZD0iTTE2MS4zIDgwLjRjLS40LjEtNi4yIDUuOC0xMyAxMi41YTE0MCAxNDAgMCAwIDEtMTMuMyAxMi40djEyLjRjMCAxMC41IDAgMTIuMS0uNCAxMi45YTM3MCAzNzAgMCAwIDEtMjAuNyAyMC44cS0yLjMgMi41LS40LjdjMi43LTIuNiAyLjgtMi41IDIuOCA4LjIgMCA4LjMgMCA4LjkuNCA5LjNzMi41LjQgMjUuMi40aDI0LjhsLjctLjZhMjMzMSAyMzMxIDAgMCAwIDM4LjUtMzguN2MuMy0uNC4zLTYuNC4zLTI1LjIgMC0yMy42IDAtMjQuNy0uNC0yNWE1NTIgNTUyIDAgMCAwLTQ0LjYtLjIiLz48L2c+PC9zdmc+Cg==";

export type MindNetworkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Mind Network, brand colour #060C0B. */
export function MindNetworkLogo({ size = 48, alt = "Mind Network", style, ...props }: MindNetworkLogoProps) {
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

export default MindNetworkLogo;
