// Bitlayer logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZTM2ZTFiIiBkPSJNNzYuNCA3Ny4xYy0xLjguNC00LjEgMS4xLTUuMSAxLjctLjUuMi0uNS4zLS41IDkuOCAwIDguMy4xIDkuNS41IDkuNWwyLS43cTMuMi0xIDguMy0xLjJIODR2MTguN2wtMS40LjEtNCAuNWEyMSAyMSAwIDAgMC02LjggMS44bC0xIC41djkuNWMwIDUuMS4xIDkuNS4zIDkuNXEuMi4yIDEuMy0uNGMyLjMtMSAxMS0yLjUgMTEuNS0ybC4zIDkuNXY5LjJoMTNsLjItOS4yYzAtOC43LjEtOS4zLjUtOS4zLjgtLjIgNS42LjkgMTAuNyAyLjNsMS4zLjR2OS4yYzAgNyAwIDkuMy4zIDkuNC42LjUgMTIuMiA0IDE2LjIgNC44bDQgMSAuMSA0LjRxLjEgNC40LjQgNC42YTUyIDUyIDAgMCAwIDguNSAxLjRjLjEgMCAuMi0yIC4yLTQuMyAwLTIuNCAwLTQuMy4yLTQuNC4xIDAgMiAwIDQgLjNsNCAuNHY0LjVsLjIgNC41aDguNWwuMS00LjMuMS00LjQgMi0uM2EyMyAyMyAwIDAgMCAyMC40LTIxYzEtOC4yLTIuMi0xNC41LTguMS0xNi41LTItLjYtMi0uNy0uNS0yLjNxNS44LTYuMSA2LTE1LjRjMC05LjUtNC43LTE0LTE3LTE1LjlsLTIuOC0uNHYtNC4zcS0uMS00LjMtLjQtNC41YTU0IDU0IDAgMCAwLTcuNy0uOWgtLjZsLS4yIDQuM3Y0LjRoLTFjLTEuNi0uMi02LjYtMS4yLTYuOS0xLjQtLjItLjItLjMtMS41LS40LTQuN3YtNC4zTDEzNSA4MGwtNC40LTFjLS4xLjEtLjIgMi0uMiA0LjQgMCAyLjMtLjEgNC4zLS4yIDQuM2wtMy44LS44Yy0yLS42LTMuNy0xLTQtLjlzLS4yIDEuOC0uMiA4LjljMCA3LjMtLjEgOC44LS40IDguOWwtNS45LTEuOS01LjktMmMtLjMgMC0uMyAxLjItLjQgOS4yIDAgOC0uMSA5LjItLjUgOS4xbC0zLjMtMS01LjgtMS40LTIuNy0uNi0uMS05LjJjMC01IDAtOS4zLjItOS40YTQ4IDQ4IDAgMCAxIDEyLjEgM2MuMyAwIC4yLTE4LjQtLjEtMTguN2E2NiA2NiAwIDAgMC0xMi4zLTMuM2MtLjEgMC0uMiA0LjItLjIgOS4yIDAgNS42LS4xIDkuMS0uMiA5LjJxLS41LjEtMi40LS4xYy0xLjItLjItNC0uMy02LjEtLjNoLTR2LTkuNUw4NCA3N2gtM2MtMS42LS4xLTMuNyAwLTQuNy4ybTY3LjQgMjguOSA2LjMuOWM3IC44IDkuMyAyLjQgOS42IDYuOHEuNCA2LjYtNi41IDdjLTMgLjEtMTIuNS0xLTEzLjQtMS42LS4zLS4xLS40LTEzLjQtLjEtMTMuN2guNXptLTQ4IDkuMiAxIC4ydjkuM2MwIDkuMyAwIDkuNC0uNCA5LjNMOTAgMTM0bC01LjctLjF2LTE4LjZsLjYtLjJjLjgtLjMgOS41IDAgMTAuOS4ybTE5LjcgNS4zIDYgMi4yLjguM3Y5YzAgOC4xLS4xIDktLjUgOS0uMiAwLTMtLjgtNi4yLTEuOWwtNS44LTJ2LTlsLjEtOS4yYy4zLS4yLjItLjIgNS42IDEuNm0yOS43IDEzLjhjMS41LjMgNC42LjUgNyAuNyA4LjMuNSAxMC40IDIgMTAuNCA3LjJxLS4xIDUuNC01IDdjLTIuMy42LTE1LjEgMC0xNy41LTFsLS42LS4ydi0xNC4zbDEuNC4xeiIvPjwvc3ZnPgo=";

export type BitlayerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Bitlayer, brand colour #E36E1B. */
export function BitlayerLogo({ size = 48, alt = "Bitlayer", style, ...props }: BitlayerLogoProps) {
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

export default BitlayerLogo;
