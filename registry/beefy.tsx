// Beefy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iIzFiMWQzMSIgcng9IjExMiIvPjxjaXJjbGUgY3g9IjI1NyIgY3k9IjI1NyIgcj0iMTU4LjEiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxNy44Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTIwNS41IDE5M2gtMzJjLTMuNSAwLTMuOC43LTYuNiAxLjgtMTAuMyAxMi4zIDMuMyAzMi43IDEzLjIgNDEuNGwxMC41IDkuMmMxLjUgMS40IDQuMiA0LjkgNS40IDYuNnY1OS41YzAgNi43IDYuMyAxOS45IDEwLjcgMjUuMSA3LjIgOC40IDIxLjYgMTcuMSAzMi45IDE3LjFoMzEuNWMxNS4yIDAgMjkuNi03LjcgMzguNi0xOS45YTUyIDUyIDAgMCAwIDguNS0yMi41di01Ny40YzAtMS4zIDIuNC01LjcgMy40LTYuNmwxMS4zLTEwLjJjMTAuNy05LjUgMjIuNy0yNi41IDE1LjUtNDAuOS0yLjgtMS45LTMuMS0zLjEtNy40LTMuMWgtMjguNGMtLjYtNC43LS4xLTEyLjMtLjctMTUuOGEyMSAyMSAwIDAgMC0yMC42LTE3LjFjLTEyLjQgMC0yMC40IDkuMy0yMS4xIDIxLjMtLjIgNC44LjIgNi0uNiAxMS02LjIgMS0xNSAxLTIxLjEgMC0xLjEtMTAuNCAxLjUtMTkuMy03LjUtMjctMy42LTMuMi05LTUuNC0xMy45LTUuMi0xMi42LjQtMjAuNiA4LjgtMjAuOCAyMS4zLS4xIDQuNy0uMSA2LjgtLjggMTEuNG0zMi4zIDE5LjZjMi4xIDkuNSAxLjMgMTguOSA0LjIgMjguMSAyLjcgOC42IDcgMTcuMiAxMi4yIDI0LjZhOTAgOTAgMCAwIDAgMzEuNiAyNS45YzQuMyAyIDggMyAxMiA1LjEgMS4yIDEyLjIgMSAyMi40LTkgMzEuMWEyOSAyOSAwIDAgMS0xNi41IDYuM2gtMzNjLTEuNCAwLTkuNi0zLjEtMTEtNC0xMi42LTguNC0xMi41LTE4LjctMTIuNS0zMi4xdi01MS4xYzAtMTAtMjEuNS0xNC45LTE2LjUtMzIgMi41LTEuMiAxLjgtMS45IDUuMS0xLjl6bTU5IDUxYy0uMyAzLjguMyAyLS45IDYuMS00LjkgNC42LTMuNyA0LjItMTAuNSA0LjJsLTUuMy00LjJjLS43LTQuOC0uOC0zLjggMC04LjUgNC00LjUgNC00LjUgOS45LTQuOSA1LjQgMy4xIDQuMyAyIDYuOCA3LjNtLTcyLjUgMS44YzEuOCA1LjUuNiAzLjkgNS4xIDcuOSA0LjkuOCAyLjQuOSA3LjUuMSA0LjctMy45IDMuNC0yIDUuMi03LjctMS4zLTcuNS0yLTcuNC04LjktOS40LTYuOSAyLjItNi44IDEuOS04LjkgOS4xIi8+PC9zdmc+Cg==";

export type BeefyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Beefy, brand colour #1B1D31. */
export function BeefyLogo({ size = 48, alt = "Beefy", style, ...props }: BeefyLogoProps) {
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

export default BeefyLogo;
