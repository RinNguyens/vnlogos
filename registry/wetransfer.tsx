// WeTransfer logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjcgMTYuOCA2NS4yIDMxLjMiPjx0aXRsZT5XZVRyYW5zZmVyPC90aXRsZT48cGF0aCBkPSJNNTEuNCA0Ni44cTctLjIgOS45LTMuNGMxLTEuMSAyLjEtMi44IDEuMy00LjFxLTEuMS0xLjctMy4zLS43dC00LjggMS4xYTcgNyAwIDAgMS00LjYtMS42IDYgNiAwIDAgMS0xLjgtNC41cTAtLjYuOC0uMWE5IDkgMCAwIDAgNS42IDEuNWM0LjYgMCA4LjctMy4xIDguNy03LjkgMC01LjEtNC44LTguOC0xMi04LjgtOC4xIDAtMTQuNCA1LjItMTQuNCAxNC0uMSA4LjMgNS40IDE0LjUgMTQuNiAxNC41bS0zMy41LTguNnExLjIgMCAyIDEuNGwyLjYgNC4xYzEgMS42IDEuOCAyLjcgMy43IDIuN3MyLjgtLjggMy43LTIuOUE1OSA1OSAwIDAgMCAzNSAyMy40YzAtMi40LS44LTMuOC0zLjQtNC4zcS02LjgtMS4xLTEzLjgtMS02LjkgMC0xMy44IDFDMS40IDE5LjYuNiAyMSAuNiAyMy40cy41IDUuMyAxLjcgMTAuMXExLjMgNS4xIDMuNCAxMGMuOSAyLjEgMS44IDIuOSAzLjcgMi45czIuNy0xLjEgMy43LTIuN2wyLjYtNC4xcTEuMi0xLjQgMi4yLTEuNCIvPjwvc3ZnPgo=";

export type WetransferLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** WeTransfer, brand colour #000000. */
export function WetransferLogo({ size = 48, alt = "WeTransfer", style, ...props }: WetransferLogoProps) {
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

export default WetransferLogo;
