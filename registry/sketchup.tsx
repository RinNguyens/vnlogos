// SketchUp logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii02LjMgMC43NiAyODkuMDcgMzEyLjUyIj48dGl0bGU+U2tldGNoVXA8L3RpdGxlPjxwYXRoIGQ9Ik0yNzYuMTgsNzIuMTNMMTc4LjUxLDE1Ljg0cy0xNS40Ny05LjA0LTQwLjE0LTkuMDQtNDAuNiw5LjMyLTQwLjYsOS4zMkw3LjMxLDY3Ljg4bDEzNy42Miw3OS4xdjE1OS44M2w5MC41NS01MS43MXMxNi4xOC04LjkyLDI4LjUtMzAuMTdjMTAuODUtMTguNywxMi4yLTM2Ljc5LDEyLjItMzYuNzl2LTExNmgwWk0xMjguOTIsOTguMTVzMjAuMTktMy43MywzNy4yNiw2LjExYzE3LjA3LDkuODQsMjcuMTQsMTUuNjQsMjcuMTQsMTUuNjQsMCwwLC4wMywxMy43Mi4wMywzNC4yMSwwLDE2LjQxLTEzLjg5LDMzLjQzLTEzLjg5LDMzLjQzbC4wMy02MC4yMS01MC41Ni0yOS4xN1pNMjA4Ljk1LDIzMC4xOWwtMjkuNDksMTYuOTJ2LTE1Ljg2bDIyLjkzLTEzLjEzYzIxLjg1LTE1Ljc2LDI1LjQ2LTM4Ljk2LDI1LjQ2LTQ3LjAzbC0uMDktNzEuMzEtNjIuNTUtMzYuMDFzLTkuNTItNi4yMy0yNi42LTYuMjMtMjYuNDEsNS43NS0yNi40MSw1Ljc1bC0yMS45OCwxMi42NC0xMy44Ny04LjAyLDMwLjM3LTE3LjM2czExLjg5LTYuNiwzMS44MS02LjZjMTguMjgsMCwzMi41MSw3LjEzLDMyLjUxLDcuMTNsNzAuNjYsNDAuODItLjA5LDc3LjgzYy40MywxMS45Ny01LjEzLDQxLjIyLTMyLjY3LDYwLjQ1WiIgZmlsbD0iIzAwNjNhMyIvPjxwYXRoIGQ9Ik0uMzcsMTE5LjY0bDk2LjQ2LDU1LjM2LS4wOSwxNi41LTU0Ljg2LTMxLjQ4LTM0LjU1LDE5LjYyLDg5LjM2LDUxLjQ5LjA1LDE1Ljg5TDEuMDMsMTkxLjk0Yy4yNCw2LjQ1LDYuMDksMjYuMzQsMTcuMyw0MS43MiwxMS4zNSwxNS41OCwyNC4zNCwyMi4yLDI0LjM0LDIyLjJsODguNDcsNTAuOTN2LTE1MS44N0wuNDYsNzkuODdsLS4wOSwzOS43N1oiIGZpbGw9IiMwMDYzYTMiLz48L3N2Zz4=";

export type SketchupLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** SketchUp, brand colour #0063A3. */
export function SketchupLogo({ size = 48, alt = "SketchUp", style, ...props }: SketchupLogoProps) {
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

export default SketchupLogo;
