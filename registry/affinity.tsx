// Affinity logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHZpZXdCb3g9Ii0xNC42IC0xNC45IDgxMS42IDI4My41Ij48dGl0bGU+QWZmaW5pdHk8L3RpdGxlPjxwYXRoIGZpbGw9IiMyMTFkMWQiIGQ9Ik03NDIuNCA2Mi40djU5LjhjMCAzNi0xMC44IDUyLjItMjYuOSA1Mi4yLTEzLjQgMC0yMC4yLTguMi0yMC4yLTMxLjVWNjIuNGgtMzguNnY4Ni4yYzAgMzEuMyA5LjggNTEuMSA0MC42IDUxLjEgMjIuNiAwIDQwLjItMTQuOCA0OS00OC4ybDIuOCAxdjQwLjdjMCAyNS4yLTEwIDQxLTMzIDQxLTE5LjcgMC00My0xMi01NC44LTIxdjM3LjZBMzA3IDMwNyAwIDAgMCA2OTMgMjUzYzU4IDAgODgtMjQuNyA4OC05NS43VjYyLjR6TTEyMyA4OC4yYzAtMjAtMjMuMS0yOC41LTUyLjctMjguNWExOTYgMTk2IDAgMCAwLTU3IDkuMnYzOWMyNy43LTIwIDU4LjUtMjguNyA3OC40LTI4LjcgMTIuNSAwIDIxIDMuNSAyMSA5LjdDMTEyLjggMTE0LjYgMSAxMTAuNSAxIDE2Ni4yYzAgMjEuMyAxNC43IDMzLjUgMzUuMyAzMy41IDMxLjIgMCA1NC44LTMwLjMgNzIuNS02Ny4zbDMuNiAxLjNDMTAzIDE1Ni4zIDgzLjggMTgxIDgwIDE5N2g0MC4ydi04Mi40SDExMWMtMTMuNSAyOS4zLTMzLjIgNTYuMi01My43IDU2LjItOS40IDAtMTUuNC01LjYtMTUuNC0xMi44IDAtMzAuOSA4MS0zNyA4MS02OS44bTM5Mi42LTI1LjhINTU0VjE5N2gtMzguNXpNNDUzIDU5LjdjLTIyLjcgMC00MC4yIDE0LjktNDkuMSA0OC40bC0zLjYtMS40YzMtMTIuMiA4LjMtMjYuNyA5LjItNDQuM2gtNDAuMlYxOTdINDA4di01OS44YzAtMzYgMTAuNy01Mi4yIDI2LjgtNTIuMiAxMy41IDAgMjAuMyA4LjIgMjAuMyAzMS41VjE5N2gzOC41di04Ni4yYzAtMzEuMy05LjctNTEuMS00MC41LTUxLjFtLTE3Ni40IDIuN2MtMTUuNSAwLTI2LjQtOS40LTI2LjQtMTkuNSAwLTkuOCAxMC41LTE2LjYgMjguMy0xNi42IDEyLjggMCAyOSAzLjYgNDYuMiAxMi4zVjMuMUEzMjMgMzIzIDAgMCAwIDI4OSAuOWMtNDMuOSAwLTYyLjIgMTUuNy02Mi4xIDM0LjIgMCAxMS4zIDQuNyAxOS43IDIwIDI1LjF2Mi4yaC01MS40Yy0xNy40IDAtMjYuNy0xMC45LTI2LjctMTkuMSAwLTEwLjQgOS4yLTE3IDIyLjQtMTcgOS4yIDAgMTYuOCAyLjkgMjYuMyA4VjNjLTQ5LjUtOC4zLTcyLjIgOS42LTcyIDMyIDAgMTEuMyA0LjcgMTkuNyAyMCAyNS4xdjIuMmgtMzUuMXYxMS4xaDIxLjNWMTk3aDM4LjZWNzMuNWg0Mi45VjE5N2gzOC42VjczLjVoMzZWMTk3aDM4LjZWNjIuNHpNNTM3LjQgMTVjLTEyLjcgMC0yNC4xIDcuNS0yNC4xIDE5LjMgMCA5LjMgNy41IDE1LjcgMTguNyAxNS43IDEyLjggMCAyNC03LjUgMjQtMTkuNCAwLTkuMy03LjQtMTUuNi0xOC42LTE1LjZtODUuNiA5LjMtMzguNSAxMXYyNy4xaC0xOHYxMS4xaDE4VjE5N0g2MjNWNzMuNWgyNFY2Mi40aC0yNHoiLz48L3N2Zz4K";

export type AffinityLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Affinity, brand colour #211D1D. */
export function AffinityLogo({ size = 48, alt = "Affinity", style, ...props }: AffinityLogoProps) {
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

export default AffinityLogo;
