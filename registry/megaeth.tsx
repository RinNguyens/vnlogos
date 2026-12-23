// MegaETH logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjcuMTIgNi42MiAyMzUuNzUgMjM1Ljc1Ij48ZGVmcz48Y2xpcFBhdGggaWQ9Im1lZ2FldGgtYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI0LjUiIHI9IjExNy44OCIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNC41IiByPSIxMTcuODgiIGZpbGw9IiMzMDJjMmQiLz48ZyBjbGlwLXBhdGg9InVybCgjbWVnYWV0aC1jKSI+PHBhdGggZmlsbD0iI2RmZDlkOSIgZD0iTTExNy4yNSAyNS4yN2MtNDQuOSAzLjMtODIuMzIgMzcuMi05MC4yMiA4MS43My0xLjU4IDguOTUtMS45MyAyMS4yNS0uODMgMjkuNCAyLjYgMTkuMSA5LjQ1IDM1LjQ4IDIwLjczIDQ5LjYzIDE2LjkgMjEuMTcgNDAuMTIgMzQuMDIgNjcuNDUgMzcuMjcgMy42NS40MiAxNy4zLjQyIDIxIDAgMzAuMi0zLjU1IDU2LjAyLTE5LjMzIDcyLjU1LTQ0LjMgMjAuMy0zMC42OCAyMS43NS03MS4yMiAzLjcyLTEwMy4xMi0xOS4yMi0zMy45Ni01NS42LTUzLjQ2LTk0LjQtNTAuNjFNMTAzIDU1Yy4xNS4yNyAxLjgzIDQuOTcgMy43NSAxMC40MiAxLjkgNS40OCA1LjIzIDE0Ljk2IDcuMzcgMjEuMDggMi4xNiA2LjEyIDQuNzYgMTMuNDcgNS43NiAxNi4zOCA1LjQgMTUuNDQgNS43IDE2LjIyIDUuOTcgMTUuMzQgMTQuMy00My4xNSAyMS02My4xNyAyMS4yLTYzLjQyLjItLjIzIDMuMzgtLjMgMTQuOTMtLjI1bDE0LjY0LjA3LjA4IDUyLjczYy4wMyAyOS4wMy0uMDIgNTIuODMtLjE1IDUyLjk1LS4xLjEtLjkzLS4zLTEuOC0uOWE5NyA5NyAwIDAgMC0xNC43NS03Ljc4IDI1IDI1IDAgMCAxLTIuNjctMS4xOWMtLjI1LS4xOC0uMzMtNy4zMy0uMzMtMzQuMjMgMC0yNC40My0uMDctMzMuOTgtLjI3LTMzLjktLjE1LjA1LS41My44Mi0uODUgMS43LS4zLjktMy43MyAxMC41LTcuNjMgMjEuMzhhNzIwNiA3MjA2IDAgMCAwLTguNjcgMjQuMzdjLS45IDIuNTUtMi40MyA2Ljg3LTMuMzggOS42M2E4NiA4NiAwIDAgMS0yIDUuM2MtLjE3LjIyLTEuNzMuMjUtNi4wMi4xNC0zLjY4LS4xLTYuOS0uMDItOC43OC4xNS0yLjQuMjMtMy4wNS4yMy0zLjMtLjAyLS4zLS4zMy0xLjQ1LTMuNDUtNy45Mi0yMS40NS0xLjg4LTUuMTUtNS44OC0xNi4yNS04LjkzLTI0LjYyLTMuMDItOC40MS01LjU3LTE1LjQxLTUuNjMtMTUuNTgtLjU0LTEuNi0uNjIgMS44NS0uNjcgMzMuNjJsLS4wNyAzMy45LTEuNzYuNzVhOTggOTggMCAwIDAtMTUuMTcgOC4wNWMtMS4zMy44OC0yLjQ3IDEuNTMtMi41NSAxLjQ1LS4yLS4yMi0uMi0xMDYuMTkuMDItMTA2LjQuMDgtLjEgNi43My0uMTcgMTQuNzMtLjE3IDE0LjI4IDAgMTQuNiAwIDE0Ljg1LjVtMy4yOCAxMTAuNWM5Ljg3IDMuMDIgMTEuMDcgMTYuNiAxLjg3IDIxLjEyLTkuODcgNC45MS0yMC4yMi01LjM3LTE1LjM3LTE1LjI3YTExLjUgMTEuNSAwIDAgMSAxMy41LTUuODVtNDMuOTIuMmM4Ljg4IDIuNzcgMTAuOCAxNC42MiAzLjI3IDIwLjE4LTUuNTQgNC4wNy0xMy43OSAyLjE1LTE2Ljg3LTMuOTUtNC42LTkuMDUgMy45My0xOS4yMyAxMy42LTE2LjIzIi8+PC9nPjwvc3ZnPgo=";

export type MegaethLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** MegaETH, brand colour #DFD9D9. */
export function MegaethLogo({ size = 48, alt = "MegaETH", style, ...props }: MegaethLogoProps) {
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

export default MegaethLogo;
