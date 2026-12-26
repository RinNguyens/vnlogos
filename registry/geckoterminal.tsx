// GeckoTerminal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAxMDQgMTA1Ij48cGF0aCBmaWxsPSIjNzU1NmY2IiBkPSJNNzIuNzUgMTIuN0EyMy45NyAyMy45NyAwIDAgMCAzMSAxMi42NGwtMy4zOCA2YTI0IDI0IDAgMCAxLTkuMTUgOS4xMmwtNi4wNCAzLjM4QTIzLjkgMjMuOSAwIDAgMCAuMTggNTEuNzR2LjgyYTIzLjkgMjMuOSAwIDAgMCAxMi4yMSAyMS4xMmw1Ljc4IDMuMjRhMjQgMjQgMCAwIDEgOS4xNyA5LjE2bDMuMjQgNS43OWEyMy45IDIzLjkgMCAwIDAgMjEuMTIgMTIuMjFoLjkxYTIzLjkgMjMuOSAwIDAgMCAyMC41My0xMi4xM2wzLjcyLTYuNTdhMjQgMjQgMCAwIDEgOS4xNy05LjFsNS40Ny0zLjA1YTIzLjkgMjMuOSAwIDAgMCAuMDYtNDEuNzNsLTYuMTgtMy40NmEyNCAyNCAwIDAgMS05LjE2LTkuMTZ6Ii8+PHBhdGggZmlsbD0iI2I3YTJmZiIgZD0iTTcyLjQzIDM1LjM1Yy0zLjA1LS45LTYuMjEtMi4xNi05LjQyLTMuNDMtLjE4LS44MS0uOS0xLjgyLTIuMzQtMy4wNi0yLjA5LTEuODMtNi4wMi0xLjc4LTkuNDItLjk3LTMuNzUtLjg5LTcuNDYtMS4yLTExLjAyLS4zNS0yOS4wOSA4LjA4LTEzLjA0IDI4LjYzLTIzLjcyIDQ4LjQzIDE0LjgyIDguMTkgMTMuMTIgMTYuMTggNDAuODIgMTYuOTYgMCAwLTYuODgtMjAuMzMgMTEuNDItMjkuNzUgMTQuODMtNy42NCAyNS41NS0yMS44MiAzLjY4LTI3Ljg0Ii8+PHBhdGggZmlsbD0iI2I3YTJmZiIgZD0iTTgyLjYyIDUxLjg2Yy02LjYgNC42OC0xNC4xIDguMjItMjQuNzMgOC4yMi00Ljk3IDAtNS45OC01LjMyLTkuMjctMi43MS0xLjcgMS4zNS03LjY5IDQuMzYtMTIuNDQgNC4xMy00LjgtLjIzLTEyLjQ1LTMuMDMtMTQuNi0xMy4yNS4xMiAxMC4yOC0uMiAxOS4xOS01LjA4IDI3Ljc0IDUuNzMuNzcgMTMuNDIgMTUuNzggMTYuNDYgMTkuMzIgOC41NCA5Ljk0IDE2LjIyIDkuMzEgMjQuNjkgOC4yMS0xLjc3LTEyLjQgOS45LTM1Ljg1IDE1Ljk3LTQyLjA2IDIuMy0yLjM2IDYuNy02LjIgOS05LjYiLz48cGF0aCBmaWxsPSIjYWM5NGZmIiBkPSJNNTAuNDcgMjcuODhjMi42IDEuMDQgMTIuMTEgNC4yIDE2LjIzIDUuNDUtNC4yLTYuOTctMTAuNTctNi41Ny0xNi4yMy01LjQ1Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTUzLjI2IDQwLjA3YzAgNC41My0zLjY0IDguMi04LjEzIDguMmE4LjE2IDguMTYgMCAwIDEtOC4xNC04LjIgOC4xNiA4LjE2IDAgMCAxIDguMTQtOC4yIDguMTcgOC4xNyAwIDAgMSA4LjEzIDguMiIvPjxlbGxpcHNlIGN4PSI0OC41NiIgY3k9IjQwLjAxIiBmaWxsPSIjMDAwIiByeD0iNC43NyIgcnk9IjYuNjgiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtNDguNTYgNDAuMDEtNS43My0zLjgydjcuNjR6Ii8+PC9zdmc+Cg==";

export type GeckoterminalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** GeckoTerminal, brand colour #7556F6. */
export function GeckoterminalLogo({ size = 48, alt = "GeckoTerminal", style, ...props }: GeckoterminalLogoProps) {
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

export default GeckoterminalLogo;
