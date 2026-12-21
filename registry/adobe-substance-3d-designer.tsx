// Adobe Substance 3D Designer logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MiA0MiI+PHRpdGxlPkFkb2JlIFN1YnN0YW5jZSAzRCBEZXNpZ25lcjwvdGl0bGU+PHBhdGggZmlsbD0iIzFlMzEwMSIgZD0iTTM0LjQ3IDBINy41M0E3LjUzIDcuNTMgMCAwIDAgMCA3LjUzdjI2Ljk0QTcuNTMgNy41MyAwIDAgMCA3LjUzIDQyaDI2Ljk0QTcuNTMgNy41MyAwIDAgMCA0MiAzNC40N1Y3LjUzQTcuNTMgNy41MyAwIDAgMCAzNC40NyAwIi8+PHBhdGggZmlsbD0iIzk5ZTgzZiIgZD0iTTEzLjU1IDExLjE1YzUuNiAwIDEwLjI2IDMuMTUgMTAuMjYgOS40MiAwIDUuOTgtNC41NCA5Ljk0LTEwLjQgOS45NEg1LjgyVjExLjE1ek0xMS4yIDI1LjloMi42YzIuNDMgMCA0LjE5LTEuOTYgNC4xOS01LjE0IDAtMy40Ny0xLjY1LTUuMDMtNC4zNi01LjAzSDExLjJ6bTE0LjA0IDMuNjYuMDMtNC40OGExMC40IDEwLjQgMCAwIDAgNS4xNSAxLjY0cTEuNDgtLjAyIDEuNDctLjhjMC0uNTgtLjY0LS44MS0xLjg1LTEuMTktMi4zNC0uNy00LjkxLTEuNjUtNC45MS00LjcxIDAtMy4xMiAyLjU3LTQuODUgNi4zLTQuODUgMS43NiAwIDMuMi4yNiA0LjQ4LjhsLS4wMyA0LjI4Yy0xLjAxLS42LTMtMS4xNS00LjMtMS4xNS0uOTYgMC0xLjM0LjI4LTEuMzQuNzIgMCAuNTIuNDcuNjYgMS44NSAxLjEgMi42OS44IDQuOTQgMS42NyA0Ljk0IDQuODIgMCAzLTIuNDUgNS4wMy02LjMgNS4wM2ExMS4zIDExLjMgMCAwIDEtNS40OS0xLjIxIi8+PC9zdmc+Cg==";

export type AdobeSubstance3dDesignerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Adobe Substance 3D Designer, brand colour #99E83F. */
export function AdobeSubstance3dDesignerLogo({ size = 48, alt = "Adobe Substance 3D Designer", style, ...props }: AdobeSubstance3dDesignerLogoProps) {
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

export default AdobeSubstance3dDesignerLogo;
