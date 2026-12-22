// Pi Network logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cmFkaWFsR3JhZGllbnQgaWQ9InBpLW5ldHdvcmstYmciIGN4PSIuNSIgY3k9Ii41IiByPSIuNyI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjNTYzMDczIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjM2YyODY3Ii8+PC9yYWRpYWxHcmFkaWVudD48cGF0aCBmaWxsPSJ1cmwoI3BpLW5ldHdvcmstYmcpIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48Y2lyY2xlIGN4PSIxMjQuNSIgY3k9IjEyNC41IiByPSI3Ny41IiBmaWxsPSJub25lIiBzdHJva2U9IiNmMWI2NjEiIHN0cm9rZS13aWR0aD0iMTIiLz48cGF0aCBmaWxsPSIjZjFiNjYxIiBkPSJNMTA0LjMgODIuMWEyIDIgMCAwIDAtMS41IDFjLS4yLjQtLjIuNy0uMiA1LjIgMCA2LjgtLjggNi4xIDcuMyA2LjIgOC41IDAgNy44LjYgNy44LTYgMC01LjYtLjEtNi0xLjYtNi40em0yNS45IDBjLTEuNy40LTEuNy42LTEuOCA2IDAgNSAwIDUuMy43IDUuOHMxIC42IDcuMi42YzggMCA3LjMuNSA3LjMtNi40IDAtNi42LjctNi03LjMtNnpNMTU0IDkyLjVjLS45LjQtMSAuNS0xIDMuOHMtLjEgMy40LTEgMy45Yy0uNC4yLTIuMi4yLTI5LjUuMi0xNiAwLTI5LjQuMS0zMCAuMmExNSAxNSAwIDAgMC0xMy4yIDkuNGMtMSAzLTEuMiA0LjktMS4yIDEwIDAgNC42IDAgNC43LjcgNS4yLjUuMyAxMyAuNCAxMy42IDAgLjgtLjUuOC0uNy44LTQuNiAwLTUuMi0uMy00LjkgNS00LjkgMy41IDAgMy43LjEgNCAxIC4zLjMuMyAxLjguMyAyNS40bC4xIDI2LjRjLjMgMi44IDEuMiAzLjEgNSAxLjggOS40LTMuMSA5LjMtMyA5LjktNC40LjItLjQuMi0xLjcuMy0yNC43IDAtMjMuMSAwLTI0LjMuMi0yNC43LjQtLjcuNy0uNyA1LS43IDQuNiAwIDQuNyAwIDUuMi45LjIuNS4yLjguMyAyNi43IDAgMjkgMCAyNi41LjkgMjcuM3MxLjEuOCAxMS41LTIuOXEyLS43IDIuNS0xLjdjLjMtLjcuMy0uNy4zLTI0LjggMC0yMS43IDAtMjQuMi4zLTI0LjcuMy0uOC4zLS45IDUtMSA2LjkgMCA5LjItLjYgMTIuNS0yLjhhMTUgMTUgMCAwIDAgNS4xLTYuMWMxLTIuNSAxLjQtNC44IDEuNC05LjYgMC01LjMuOC00LjgtNy40LTQuOC01LjYgMC02LjIgMC02LjYuMiIvPjwvc3ZnPgo=";

export type PiNetworkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Pi Network, brand colour #412968. */
export function PiNetworkLogo({ size = 48, alt = "Pi Network", style, ...props }: PiNetworkLogoProps) {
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

export default PiNetworkLogo;
