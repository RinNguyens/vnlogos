// Sophon logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InNvcGhvbi1nMCIgeDE9IjAiIHgyPSIwIiB5MT0iMS44IiB5Mj0iMjQ4IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjNjQ4NWEwIi8+PHN0b3Agb2Zmc2V0PSIuMiIgc3RvcC1jb2xvcj0iIzZjODlhMCIvPjxzdG9wIG9mZnNldD0iLjQiIHN0b3AtY29sb3I9IiM3MzhjYTEiLz48c3RvcCBvZmZzZXQ9Ii42IiBzdG9wLWNvbG9yPSIjN2E5MGEyIi8+PHN0b3Agb2Zmc2V0PSIuOCIgc3RvcC1jb2xvcj0iIzgzOTVhMyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzhhOThhMyIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjc29waG9uLWcwKSIgZD0iTTAgMGgyNTB2MjUwSDB6Ii8+PHBhdGggZmlsbD0iI2Y4ZmJkMyIgZD0iTTEyMy41IDg2LjVxLTIuMyAxLjEtMyA1LjVjLS4zIDEuNy0uOSAxMi44LTEuMiAyMC41LS4xIDUuNC0uMSA1LjgtLjYgNi4ycy0xLjIuNS04LjguOGMtMTAuMS4zLTE4LjEuOS0xOS44IDEuNC02LjEgMS44LTUgNy41IDEuNyA4LjYgMiAuMyAxMyAxIDIwLjUgMS4yczYuOS0uNiA3IDcuMmMuNiAxOC41IDEuMSAyMi44IDMuMSAyNC44IDIuOCAyLjggNi4xLjggNy00LjEuMy0xLjkuOS0xMS40IDEuMy0yMiAuMi00LjkuMi01IC44LTUuNHMxLjctLjQgOS41LS43YzkuMS0uMyAxNi44LS44IDE4LjYtMS4zIDUuNi0xLjUgNS44LTYuNS40LTguMi0yLjItLjctOC43LTEuMi0yMy42LTEuNy01LjYtLjEtNS43LS4yLTUuNy0yLjUgMC04LjItMS0yNC43LTEuNy0yNi44LTEtMy4zLTMuMi00LjctNS41LTMuNU05Mi41IDk4Yy0yMy41IDItNDEuOCAxMS4zLTQ1IDIyLjktMy45IDE0IDEyLjUgMjYuNiAzOS42IDMwLjUgNi42IDEgMTQuNCAxLjEgMTYgLjQgMi44LTEuNCAzLjItNC40LjktNi40LTEuNC0xLjItMS42LTEuMy03LjYtMi4zLTE3LjYtMi44LTI3LjMtNS42LTMzLjYtOS43LTguMi01LjQtOC4xLTExLjQgMC0xNi44IDYuNC00LjEgMTUuNi02LjggMzMuNi05LjcgNi44LTEuMiA4LjEtMS44IDguOS00LjQuNS0xLjctLjgtMy44LTIuOC00LjUtMS0uMy02LjMtLjMtMTAgMG01NC45IDBjLTIgLjctMy4yIDIuOS0yLjcgNC42LjkgMi42IDIuMiAzLjIgOSA0LjMgMTcuOCAyLjkgMjcuMSA1LjYgMzMuNSA5LjcgOC4yIDUuNCA4LjIgMTEuNCAwIDE2LjgtNi4zIDQtMTYgNi45LTMzLjYgOS43LTYgMS02LjIgMS03LjYgMi4zLTIuNSAyLjMtMS43IDUuNyAxLjYgNi42IDEuOC41IDEwIC4yIDE1LjMtLjYgMjQuMy0zLjUgNDAuMS0xNCA0MC4yLTI2LjUgMC0xMy42LTE5LjEtMjQuNy00Ni0yNi45LTQtLjMtOC43LS4zLTkuNyAwIi8+PC9zdmc+Cg==";

export type SophonLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Sophon, brand colour #6787A0. */
export function SophonLogo({ size = 48, alt = "Sophon", style, ...props }: SophonLogoProps) {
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

export default SophonLogo;
