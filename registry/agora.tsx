// Agora logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iIzlhOTM1MCIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yNTAuMSAxMzUuMXY5NmMwIDQtNC44IDYtNy42IDMuMmwtNDUtNDQuMiAxOC45LTQ5LjJhOSA5IDAgMCAxIDguMy01Ljh6bTY1LjIgNTctNDYgNDEuNWE0LjUgNC41IDAgMCAxLTcuNC0zLjR2LTk1aDI1LjRhOSA5IDAgMCAxIDguMyA1Ljd6TTMzNyAyNTNsLTY4LjEgNjlhNCA0IDAgMCAxLTctMi44di01NC42YzAtNSAyLjEtOS44IDUuOC0xMy4xbDUxLTQ2em0tODYuOSAxM3Y1NGE0IDQgMCAwIDEtNi44IDIuOWwtNjkuNy02NiAyMC40LTUzLjQgNTAuOSA1MGMzLjMgMy4zIDUuMiA3LjggNS4yIDEyLjVtMCA4Ni44djI0LjFoLTEwOGE5IDkgMCAwIDEtOC40LTEyTDE3MCAyNzBsNzUuMiA3MS4xYzMuMSAzIDQuOSA3LjIgNC45IDExLjVNMzcwIDM3Ni44SDI2MnYtMjQuM2MwLTQuMiAxLjUtOC4yIDQuNS0xMS4xbDc0LTc1IDM3LjggOTguNGE5IDkgMCAwIDEtOC4zIDEyIi8+PC9zdmc+Cg==";

export type AgoraLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Agora, brand colour #9A9350. */
export function AgoraLogo({ size = 48, alt = "Agora", style, ...props }: AgoraLogoProps) {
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

export default AgoraLogo;
