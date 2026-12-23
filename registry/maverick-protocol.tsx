// Maverick Protocol logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjNjQwMGZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTc4LjIgODguOC0xMy43IDE0YTY2MiA2NjIgMCAwIDEtNDAuMiA0MC4zYy0uNC0uMi0uNC0xLjItLjUtMTIuNyAwLTEyIDAtMTIuNC0uNS0xMi44czEuMS0xLjMtMTQuMiA2LjVMOTIgMTMzbC0xMiA2Yy0xLjcgMS02LjkgMy43LTE5LjcgMTAuMi0xMSA1LjUtMTEuOCA2LTExLjcgNi41IDAgLjQgNi41LjQgNzAuMi41IDcwIDAgNzAuMiAwIDcwLjctLjQuNS0uNi41LS45LjUtMzlWNzguNmwtLjYtLjNjLS41LS4yLTEuMi41LTExLjIgMTAuNiIvPjwvc3ZnPgo=";

export type MaverickProtocolLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Maverick Protocol, brand colour #6400FF. */
export function MaverickProtocolLogo({ size = 48, alt = "Maverick Protocol", style, ...props }: MaverickProtocolLogoProps) {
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

export default MaverickProtocolLogo;
