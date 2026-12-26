// Dirol logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iIzExMSIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0zMTYuNSAzMjEuNUExNDMgMTQzIDAgMCAwIDM0NSAyNzZhMTUzIDE1MyAwIDAgMCAxMC4zLTU1LjhoLTY2LjFjMCAxOS44LTcuNCAzNy43LTE5LjQgNTAuN3MtMjguNSAyMS00Ni44IDIxdi03MS43aC02Ni4ydjE0My4zSDIyM3EyNyAwIDUxLjYtMTEuMyAyMy44LTExIDQyLTMwLjdtLTE1OS45LTE3M2MwIDM5LjYgMjkuNyA3MS43IDY2LjIgNzEuN3YtNzEuN3oiLz48L3N2Zz4K";

export type DirolLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Dirol, brand colour #111111. */
export function DirolLogo({ size = 48, alt = "Dirol", style, ...props }: DirolLogoProps) {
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

export default DirolLogo;
