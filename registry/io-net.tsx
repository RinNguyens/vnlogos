// io.net logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImlvLW5ldC1nMCIgeDE9IjgxLjgiIHgyPSIxOTUuNSIgeTE9IjAiIHkyPSIwIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZTdlOGU5Ii8+PHN0b3Agb2Zmc2V0PSIuMiIgc3RvcC1jb2xvcj0iI2RhZGJkZCIvPjxzdG9wIG9mZnNldD0iLjQiIHN0b3AtY29sb3I9IiNjYmNjY2UiLz48c3RvcCBvZmZzZXQ9Ii42IiBzdG9wLWNvbG9yPSIjYmJiZGJmIi8+PHN0b3Agb2Zmc2V0PSIuOCIgc3RvcC1jb2xvcj0iI2E4YWFhZCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2E3YTlhYyIvPjwvbGluZWFyR3JhZGllbnQ+PGNsaXBQYXRoIGlkPSJpby1uZXQtYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjxnIGNsaXAtcGF0aD0idXJsKCNpby1uZXQtYykiPjxwYXRoIGZpbGw9InVybCgjaW8tbmV0LWcwKSIgZD0iTTgxLjQgOTUuN2MtNi4yLjItNi4zLjItNi40LjdxMCAuNS41IDFsMTkuNyAxM2MuOC4zIDMuMS40IDM0LjQuMyAzMS44IDAgMzMuNiAwIDM0LjUuNCAyLjQgMS4yIDIuOSAyLjggMi45IDkuNiAwIDQuOCAwIDUgLjYgNS42LjYuOCAxMi41IDguNyAxMy4yIDguOSAxLjIuMyAxLjIuMiAxLjItMTEuMiAwLTguNiAwLTExLS40LTEyLjUtMS43LTgtOC4zLTE0LjItMTYuNS0xNS40LTIuNC0uMy03MS4yLS42LTgzLjctLjRNNzAgOTZsLjUuN3EuNi43LjcgMmMuMiAxLjEuNCAxLjUgMS4xIDIuM2wxIDEgLjEtMS41Yy41LTQuMi4zLTQuNS0xLjgtNC42em0yLjQgMTUuNHEtMS4xIDEtMSAyIC4xIDItMS44LjRsLTEtLjYtLjYuNi0uNi42IDEuNiAxcTQgMi43LTEuNCAyLjZoLTIuNWwxIDFjLjggMSAxIDEgMi40IDEgMi4yIDAgMi45LjUgMi45IDIgMCAxIC4xIDEuMyAxIDIuMWwxIDF2LTQuNGMuMi0yLjQuMi01LjcgMC03LjNsLS4xLTN6bTIzLjMgNy40Yy0uNS42LS40IDIxLjUuMiAyNC4yIDEuOCA3LjggOCAxMy43IDE2IDE1LjEgMi4yLjQgNiAuNCA0NiAuMyA0Ny40LS4yIDQ1LjEtLjIgNDMuNy0xLjUtLjctLjctMTYtMTEtMTguNC0xMi40bC0xLjctMWgtMzNjLTM0LjggMC0zNC4yIDAtMzUuOC0xLjJzLTEuOC0yLTEuOC04LjJjMC01LjMgMC01LjYtLjUtNi4yLS43LS44LTEzLjEtOS4yLTEzLjktOS4zcS0uNC0uMS0uOC4yIi8+PHBhdGggZmlsbD0iI2VjZWRlZSIgZD0iTTU4LjggOTYuM2MtLjUuNC0uNS44LS41IDZ2NS42bC44LjhhODQgODQgMCAwIDAgMTEuMiA3LjNxMS40LjcgMi41LS44Yy41LS43LjYtMSAuNi03LjkgMC04LjUtLjItOS43LTEuMi0xMC43bC0uNy0uNy02LjEtLjFjLTUuOSAwLTYuMiAwLTYuNy41bS0uMyAyMi4yYy0uNS44LS40IDM4LjUuMSAzOS4yLjQuNi41LjYgNy4yLjYgNi40IDAgNi45IDAgNy4zLS41cy40LTEuOC40LTE4LjZjLS4xLTIwLjYgMC0xOC44LTIuMy0yMC4zLTEuMi0uNy0xLjItLjctNi44LS44cy01LjYtLjItNS45LjQiLz48L2c+PC9zdmc+Cg==";

export type IoNetLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** io.net, brand colour #000000. */
export function IoNetLogo({ size = 48, alt = "io.net", style, ...props }: IoNetLogoProps) {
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

export default IoNetLogo;
