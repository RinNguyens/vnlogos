// Bluwhale logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMDcyODg3IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTE4LjggNTYuMy0zLjYuNWE2OCA2OCAwIDAgMC01Ny4zIDQzLjZjLS44IDIuMS0uOCAyLjEgNS43IDIuMSAxMC42IDAgMTktMSAyNC0zcTcuMS0yLjkgOS42LTguMi44LTEuOCAxLjItMmwxLjMgMi4yYzMuNiA3LjcgMTQuMyAxMS4yIDMzLjYgMTEgNi43LS4yIDYuNCAwIDUuMS0zLjNhNzEgNzEgMCAwIDAtMjEuMS0yOGMtMS43LTEuNC0zLTIuNy0zLTIuOC4zLS45IDguNS0xLjIgMTMuNi0uNmE1NSA1NSAwIDAgMSA0NyA2NC44IDU1IDU1IDAgMCAxLTIxLjQgMzMuNCAxMiAxMiAwIDAgMC0yLjcgMi4zYy4xLjMgMS4zLjYgNi4zIDEuNWw2LjkgMS4zIDQuNC44IDEwIDEuOCAzLjUuNyAxNSAyLjdxMy41LjcgMy44LjFjLjItLjMtLjgtMS42LTktMTEuN2wtNy40LTkuNWMtLjQtLjYtLjMtLjguOC0zLjJhNjggNjggMCAwIDAtMS44LTU4LjkgNjggNjggMCAwIDAtNjQuNi0zNy42bTI0IDIzLjNxLS4zLjIuNSAxLjVhNDUgNDUgMCAwIDEgNi4zIDI3LjggNDEgNDEgMCAwIDEtMjguOCAzN2MtNS41IDEuNS02LjcgMS42LTM2IDEuNi0yOCAwLTI2LjggMC0yNi44IDEuMiAwIC44IDIgMy41IDQgNS42QTUxIDUxIDAgMCAwIDkxIDE2NS45bDQuOC42YzQuOS43IDE5LjYgMSAyNC40LjZhNDYgNDYgMCAwIDAgNDMuMS0zMy4xIDU1IDU1IDAgMCAwIDEuNi0yNGwtLjUtMi42Yy0xLjYtOC41LTcuMi0xOC0xMy43LTIzLjItMy40LTIuNy03LjYtNS4xLTgtNC42bS03MCA5Mi44Yy0uNCAxLjIgOC45IDguNyAxNS41IDEyLjVhNzEgNzEgMCAwIDAgMjEuMyA3LjcgNzcgNzcgMCAwIDAgMjcuOS0uNiA3MyA3MyAwIDAgMCAyMS4zLTguOWMzLjEtMiAzLjEtMi0xLjMtMy0xMS43LTIuMy0xMi43LTIuMy0zNS4xLTIuNi0yMy4yLS4yLTI5LS42LTM3LjgtMi40bC0zLjUtLjdjLTItLjQtNS40LTEuNC03LTItMS0uMy0xLjEtLjMtMS4zIDAiLz48L3N2Zz4K";

export type BluwhaleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Bluwhale, brand colour #072887. */
export function BluwhaleLogo({ size = 48, alt = "Bluwhale", style, ...props }: BluwhaleLogoProps) {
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

export default BluwhaleLogo;
