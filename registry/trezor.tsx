// Trezor logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0zLjI4IC0zLjIzIDE2OC4zMiA0Ny4yNCI+PHRpdGxlPlRyZXpvcjwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjQuMyA5LjQ2QzI0LjMgNC4zIDE5Ljc3IDAgMTQuMjQgMFM0LjE1IDQuMyA0LjE1IDkuNDZ2My4wM0gwdjIxLjc1bDE0LjIzIDYuNTMgMTQuMjMtNi41M1YxMi41OEgyNC4zem0tMTUuMDEgMGMwLTIuNDQgMi4xNy00LjM5IDQuOTQtNC4zOXM0Ljk0IDEuOTUgNC45NCA0LjR2My4wMUg5LjI5em0xMy40NCAyMS4yNy04LjUgMy45LTguNS0zLjlWMTcuNjZoMTd6bTE3LjI5LTE4LjI0SDU3Ljl2NS4xNmgtNi4xMnYxNi42OGgtNS43M1YxNy42NmgtNi4wM1ptMzguNDQgNy4zMWMwLTQuMzktMy4wNi03LjIyLTcuNi03LjIyaC0xMC40djIxLjc1aDUuNzR2LTcuMzFoMi4xN2w0LjA1IDcuMzFoNi42M2wtNC44NC04LjFhNi42IDYuNiAwIDAgMCA0LjI0LTYuNDNtLTguMyAyLjE1SDY2LjJ2LTQuNGgzLjk1YzEuNDggMCAyLjQ3Ljg5IDIuNDcgMi4xNSAwIDEuMzctLjk5IDIuMjUtMi40NyAyLjI1bTEwLjk3LTkuNDZoMTZ2NS4wN0g4Ni44N3YzLjIyaDkuOTh2NC45N2gtOS45OHYzLjUxaDEwLjI4djUuMDdIODEuMTNabTQ4LjEyLS4zYy02LjcyIDAtMTEuNDYgNC43OC0xMS40NiAxMS4yMnM0Ljg0IDExLjIyIDExLjQ2IDExLjIyIDExLjU2LTQuNzggMTEuNTYtMTEuMjItNC44NC0xMS4yMi0xMS41Ni0xMS4yMm0wIDE3LjM2Yy0zLjM2IDAtNS42My0yLjUzLTUuNjMtNi4xNCAwLTMuNyAyLjI3LTYuMTQgNS42My02LjE0czUuNzMgMi41NCA1LjczIDYuMTQtMi4zNyA2LjE0LTUuNzMgNi4xNG0yNy42Ny0zLjMxYTYuNiA2LjYgMCAwIDAgNC4yNS02LjQ0YzAtNC4zOS0zLjA2LTcuMjItNy42LTcuMjJoLTEwLjM4djIxLjc1aDUuNzN2LTcuMzFoMi4xOGw0LjA1IDcuMzFoNi42MnptLTQuMDUtNC4zaC0zLjk1di00LjM4aDMuOTVjMS40OCAwIDIuNDcuODggMi40NyAyLjE0IDAgMS4zNy0uOTkgMi4yNS0yLjQ3IDIuMjVNOTkuOSAxMi41aDE2Ljl2NC4zOGwtOS4xOSAxMi4zaDkuMnY1LjE2SDk5Ljl2LTQuMzlsOS4xOC0xMi4yOEg5OS45eiIvPjwvc3ZnPgo=";

export type TrezorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Trezor, brand colour #000000. */
export function TrezorLogo({ size = 48, alt = "Trezor", style, ...props }: TrezorLogoProps) {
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

export default TrezorLogo;
