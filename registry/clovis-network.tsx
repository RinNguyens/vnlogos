// Clovis Network logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImNsb3Zpcy1uZXR3b3JrLWcwIiB4MT0iMCIgeDI9IjAiIHkxPSI0IiB5Mj0iMjQ1LjUiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM2ZmNiYjEiLz48c3RvcCBvZmZzZXQ9Ii4yIiBzdG9wLWNvbG9yPSIjNThiZmIxIi8+PHN0b3Agb2Zmc2V0PSIuNCIgc3RvcC1jb2xvcj0iIzQyYjFiMSIvPjxzdG9wIG9mZnNldD0iLjYiIHN0b3AtY29sb3I9IiMyY2E1YjEiLz48c3RvcCBvZmZzZXQ9Ii44IiBzdG9wLWNvbG9yPSIjMTc5OGIxIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDE4YmIzIi8+PC9saW5lYXJHcmFkaWVudD48Y2xpcFBhdGggaWQ9ImNsb3Zpcy1uZXR3b3JrLWMiPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiIGZpbGw9InVybCgjY2xvdmlzLW5ldHdvcmstZzApIi8+PGcgY2xpcC1wYXRoPSJ1cmwoI2Nsb3Zpcy1uZXR3b3JrLWMpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTIyIDQ1LjYtMTcuMyA5LjhjLTIuNSAxLjQtMi41IDEuOC0uMiAzbDYyLjggMzUuMmMuMyAwIDMuOS0xLjggOC4zLTQuMyAxNC43LTguMyAxNC41LTguMSAxMy41LTktLjItLjMtMy4xLTItNi4zLTMuOEwxNTcgNjJsLTEzLTcuNWMtMy42LTItOS4yLTUuMS0xMi4zLTctMy42LTItNi4xLTMuMi02LjUtMy4ycy0xLjguNi0zLjEgMS4zbS0zNS40IDIwLTEzLjUgNy43LTEyLjUgNy02LjUgNC0uOSAxdjExLjljMCA3LjYuMSAxMiAuMyAxMi4zLjUuOCAxLjEuNiA1LjUtMS44TDc3IDk3LjVjLjMtLjIgMi40LTEuNSAxNy44LTEwLjFsMTgtMTAuMmMzLjYtMiA0LjEtMi41IDMuNC0zLjJhMjYzIDI2MyAwIDAgMC0yMi0xMi4yYy0uNCAwLTMuNCAxLjUtNy41IDMuOG0tMTUuMyA0NC05IDUtNi40IDMuNmMtMi43IDEuNi0yLjQtMS0yLjQgMjQuNVYxNjVsLjcuN2MuNC40IDIuOSAxLjkgNS40IDMuM2w5LjcgNS40YzYgMy40IDYgMy40IDYuNSAyLjkuNi0uNy45LTY4LjkuMy02OS42cy0uMi0uNy00LjggMS45bTEwMS4yIDQzLjZMMTUwIDE2NS44bC0xMS4xIDYuMy00LjcgM2MtLjUuNiAwIDEgOCA1LjRsMTAuMiA1LjhhMTcgMTcgMCAwIDAgMy43IDEuN2MuNCAwIDMuMy0xLjUgNy42LTQgMy44LTIgMTAuOC02IDE1LjYtOC43bDEyLjItNi45YzMuNi0yIDQuMS0yLjUgMy41LTMuM2wtNS43LTMuNC0xMC40LTUuOWMtNC43LTIuNy01LjUtMy02LjQtMi42bS04Ny44IDQuN2MtLjMuNC0uMyAyLjUtLjIgMTIuNXYxMi4xbC43LjcgOS44IDUuNyAyOC4zIDE2YzEuOSAxIDEuMyAxLjMgMTUtNi41IDctNCA4LjMtNC43IDguNS01LjIuNS0uNyAxLjYgMC0xNC42LTkuMmwtMTEuMi02LjQtMTQuNS04LjItMTQuNC04LjFhNTcgNTcgMCAwIDAtNi45LTMuOHoiLz48L2c+PC9zdmc+Cg==";

export type ClovisNetworkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Clovis Network, brand colour #2BA4B1. */
export function ClovisNetworkLogo({ size = 48, alt = "Clovis Network", style, ...props }: ClovisNetworkLogoProps) {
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

export default ClovisNetworkLogo;
