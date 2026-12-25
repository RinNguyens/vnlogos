// Cilium logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjMuNiAtMC40IDI5My40IDMwMi41Ij48dGl0bGU+Q2lsaXVtPC90aXRsZT48cGF0aCBmaWxsPSIjY2JkZDcyIiBkPSJNNDAuNSA2Mi42aDQ0LjhsMjIuNCAzOC44LTIyLjQgMzguOUg0MC41bC0yMi40LTM4LjlaIi8+PHBhdGggZmlsbD0iIzk4Y2EzZiIgZD0iTTQwLjUgMTYyLjRoNDQuOGwyMi40IDM4LjYtMjIuNCAzOC41SDQwLjVMMTguMSAyMDFaIi8+PHBhdGggZmlsbD0iIzYzODljNiIgZD0iTTEyOCAyMTEuNWg0NC43TDE5NSAyNTBsLTIyLjQgMzguNmgtNDQuOEwxMDUuNSAyNTBaIi8+PHBhdGggZmlsbD0iI2U4MjgyYiIgZD0iTTEyOCAxMTEuN2g0NC43bDIyLjQgMzguOC0yMi40IDM4LjloLTQ0LjhsLTIyLjQtMzguOVoiLz48cGF0aCBmaWxsPSIjZjhjNTE5IiBkPSJNMTI4IDEyLjRoNDQuN0wxOTUgNTFsLTIyLjQgMzguNmgtNDQuOEwxMDUuNSA1MVoiLz48cGF0aCBmaWxsPSIjZjA3NTI1IiBkPSJNMjE0LjYgNjIuNmg0NS42bDIyLjggMzguOC0yMi44IDM4LjloLTQ1LjZsLTIyLjgtMzguOVoiLz48cGF0aCBmaWxsPSIjODE2MmFhIiBkPSJNMjE0LjYgMTYyLjRoNDUuNkwyODMgMjAxbC0yMi44IDM4LjVoLTQ1LjZMMTkxLjggMjAxWiIvPjxwYXRoIGZpbGw9IiMzNzM3MzciIGQ9Ik0xNzYuNyAxMDQuN2gtNTMuNWwtMjYuOCA0Ni4yIDI2LjggNDZoNTMuNWwyNy00NlptLTcgNzkuOWgtMzkuMmwtMjAtMzMuNiAxOS45LTM0aDM5LjNsMTkuOCAzNFptNyAxOS40aC01My41bC0yNi44IDQ2LjIgMjYuOCA0Nmg1My41bDI3LTQ2Wm0tNyA3OS44aC0zOS4ybC0yMC0zMy42IDE5LjktMzRoMzkuM2wxOS44IDM0Wm03LTI3OC40aC01My41TDk2LjQgNTEuN2wyNi44IDQ2aDUzLjVsMjctNDZabS03IDgwaC0zOS4ybC0yMC0zMy43IDE5LjktMzRoMzkuM2wxOS43IDM0Wm05NC4zIDY4LjloLTUzLjRsLTI2LjkgNDYuMyAyNi45IDQ2SDI2NGwyNy00NlptLTcgNzkuOWgtMzkuMkwxOTggMjAwLjZsMTkuOC0zNEgyNTdsMTkuOCAzNFpNMjY0IDU1aC01My40bC0yNi45IDQ2LjYgMjYuOSA0Ni4ySDI2NGwyNy00Ni4yWm0tNyA4MC40aC0zOS4yTDE5OCAxMDEuN2wxOS44LTM0LjJIMjU3bDE5LjggMzQuMlpNODkuNCAxNTQuM0gzNi4yTDkuNSAyMDAuNmwyNi43IDQ2aDUzLjJsMjctNDZabS03IDc5LjloLTM5bC0xOS43LTMzLjYgMTkuNy0zNGgzOWwxOS43IDM0Wm03LTE3OS4ySDM2LjJMOS41IDEwMS42bDI2LjcgNDYuMmg1My4ybDI3LTQ2LjJabS03IDgwLjRoLTM5bC0xOS43LTMzLjggMTkuNy0zNC4yaDM5bDE5LjcgMzQuMloiLz48L3N2Zz4K";

export type CiliumLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Cilium, brand colour #373737. */
export function CiliumLogo({ size = 48, alt = "Cilium", style, ...props }: CiliumLogoProps) {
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

export default CiliumLogo;
