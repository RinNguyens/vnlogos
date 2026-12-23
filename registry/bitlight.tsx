// Bitlight logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmY1MzA5IiBkPSJtMTI1LjYgMjYuNi04LjIgNC45LTEyLjcgNy40LTcuMiA0LjNjLTEuMy44LTIuNiAxLjYtMi44IDEuOS0uNi42LS43IDExNi4xIDAgMTE2LjcuMy4zLjQuMiA5LTVsMjEuOS0xMy40YzEuOC0uOSAxLjctNC4xIDEuNyA0MCAwIDM1LjguMSAzOS42LjUgNDBzNC41LTIuMiAyMS0xMy40bDQuNC0yLjlxNS43LTMuNiA2LTQuNGE2Mzk3IDYzOTcgMCAwIDAtLjUtMTE4LjFjLS4yLS4xLTIgLjgtNCAyTDEzNy4zIDk3bC03LjcgNC42Yy0yLjQgMS4zLTIuMiA1LjEtMi4zLTM3LjQgMC0yNy0uMS0zNy40LS4zLTM3LjZxLS41LS43LTEuNCAwIi8+PHBhdGggZmlsbD0iI2YxZjFmMSIgZD0ibTE4NSAyOS40LTkuMiA1LjctOC4yIDQuOS04LjYgNS4zLTExIDYuNy04LjggNS4zLTQgMi43Yy0uMS4zLS4yIDUuNS0uMSAxNC4yIDAgMTIuNyAwIDEzLjcuNSAxMy44LjMgMCA2LjgtMy44IDI3LjctMTYuM3EyLjgtMS42IDMuMy0xLjZjLjMuMS40IDQuOC40IDQ0LjQgMCAzNy44IDAgNDQuMy4zIDQ0LjQuNS4yIDEuMy0uMyA1LjItMi43bDE2LjctMTAuNGMuNS0uNi41LTExOC4xIDAtMTE4LjUtLjItLjItMS4zLjMtNC4yIDIuMU04MSA5Mi44IDYxIDEwNWwtLjUuNXY1OWMwIDUyLjIgMCA1OS4yLjQgNTkuMy4yLjEgMS44LS43IDMuOC0ybDkuMy01LjcgMTAuMy02LjIgOS41LTUuOCAxMS02LjcgOS01LjYgMy43LTIuM2MuMy0uNS40LTMwLjIgMC0zMC41cS0uNC0uMy0zLjEgMS41bC0xMCA2LjItMTEuNSA3YTM3IDM3IDAgMCAxLTcuOCA0LjNjLS4zIDAtLjMtNy44LS4zLTQzLjMgMC00Mi44IDAtNDMuOS0uOC00My44eiIvPjwvc3ZnPgo=";

export type BitlightLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Bitlight, brand colour #FF5309. */
export function BitlightLogo({ size = 48, alt = "Bitlight", style, ...props }: BitlightLogoProps) {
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

export default BitlightLogo;
