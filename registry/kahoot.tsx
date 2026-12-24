// Kahoot! logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHZpZXdCb3g9Ii0xMS45IC0xMS42IDYxMC40IDIyMy4yIj48dGl0bGU+S2Fob290ITwvdGl0bGU+PGRlZnM+PGNsaXBQYXRoIGlkPSJrYWhvb3QtYSIgY2xpcFBhdGhVbml0cz0idXNlclNwYWNlT25Vc2UiPjxwYXRoIGQ9Ik0wIDE1MGg0NDBWMEgwWiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGNsaXAtcGF0aD0idXJsKCNrYWhvb3QtYSkiIHRyYW5zZm9ybT0ibWF0cml4KDEuMzMzMzMgMCAwIC0xLjMzMzMzIDAgMjAwKSI+PHBhdGggZmlsbD0iIzQ2MTc4ZiIgZD0ibTEwNCAzMS40LjUgMzAuM2MtMTYuNCAyLjQtMTYuNy0xOS42LTE2LjctMTkuNkM4OS40IDI3LjkgMTA0IDMxLjQgMTA0IDMxLjRtLTI2LjQgNjguN3MzOS43IDE3LjUgNDQuNC0xNGwtLjYtNjcuN0g5MS4zUzc4LjEgMTcuOSA3NCAzMi41YzAgMC0xMC4yIDM3LjIgMzAgNDQuM2wuMSA5LjFzLTcuNiA4LjEtMjEuMSAwek00NDAgMTMwLjIgNDI0LjIgMjkuNSAzOTkgMTM4Wm0tNzYuNi4yLS4zLTI4LjQgMjIuMy0xLjVWODYuNmwtMjEuNy0xLjIgMS44LTQycy4xLTMuMyA2LjktMy4zIDEzLjEgMy43IDEzLjEgMy43VjIyLjRjLjMtNi41LTktOS4zLTktOS4zLTI5LjgtNC40LTI3LjYgMTUuMS0yNy42IDE1LjFsLTEgNTQuM2gtMTRsLTMuMyAyMi44IDE3LjMtLjZ2MzIuMXptNTEuOC0xMDguNmgxMy40bDUuMS0xNC43LTEyLTcuMS0xMi4yIDguNHptLTI2OSA3OWMyMS42IDYuOCAzMy4xIDYuNyAzNi4yLTI0LjdsNy43LTUzLjdoLTIwLjRsLTEuMyAzMS4xLTEuOSAyMi4xYy0uNSAxNS41LTE0LjYgMTEuNi0xOC45IDkuN2wxLjEtNjIuOC0xOS41LjctMy4yIDEyMS42IDE5LjggNS4yWm0tNjMuNyAxMi42TDU0IDgyLjEgNzIuOSAxNEg1Mi40TDM3LjMgNjYuMiAyMyA1Mi40bC4yLTM4LjQtMjMuMi44djEwOS43bDIzLjIgNS45VjgzLjdsMzkuMiAzNy40ek0yOTggNDAuM2MxMC4zLTEuMiAxOS4xIDguMiAxOC41IDIwcy01LjQgMTkuMy0xNS4xIDE5LjUtMTUuNi0xMC45LTE0LjUtMjMuOGMuOS05LjggNy0xNS4yIDExLjEtMTUuN20yLjMgNTUuM2EzNy42IDM3LjYgMCAwIDAgMzYtMzUuMSAzNyAzNyAwIDAgMC0zMy45LTM4LjFjLTE5LjktMi0zNiAxMy43LTM2IDM1LjFzMTUuMiAzOC40IDMzLjkgMzguMU0yNDAuMiA1OGMtLjgtOS45LTctMTUuMy0xMS4xLTE1LjctMTAuMy0xLjItMTkuMSA4LjEtMTguNSAyMHM1LjQgMTkuMyAxNS4xIDE5LjUgMTUuNi0xMC45IDE0LjUtMjMuOG0tMTMuNCAzOS41YTM3LjcgMzcuNyAwIDAgMS0zNi0zNS4xIDM3IDM3IDAgMCAxIDMzLjktMzguMWMxOS45LTIgMzYgMTMuOCAzNiAzNS4xcy0xNS4yIDM4LjQtMzMuOSAzOC4xIi8+PC9nPjwvc3ZnPgo=";

export type KahootLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Kahoot!, brand colour #46178F. */
export function KahootLogo({ size = 48, alt = "Kahoot!", style, ...props }: KahootLogoProps) {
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

export default KahootLogo;
