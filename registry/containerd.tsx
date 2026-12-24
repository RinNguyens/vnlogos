// containerd logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHJvbGU9ImltZyIgZW5hYmxlLWJhY2tncm91bmQ9Im5ldyAwIDAgMjE2IDIxNiIgdmlld0JveD0iMzAuOSAtMC4xNiAxNTMuNTEgMjE2LjM5Ij48dGl0bGU+Y29udGFpbmVyZDwvdGl0bGU+PHBhdGggZD0iTTM1LjEgNHYyMDhoMTQ1LjFWNEgzNS4xem0xMjEgMTgzLjhINTkuM1Y5NS45SDEyN1Y2MmgyOXYxMjUuOHoiLz48cGF0aCBkPSJNODguMyAxMjAuMUgxMjd2NDMuNUg4OC4zeiIvPjwvc3ZnPg==";

export type ContainerdLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** containerd, brand colour #000000. */
export function ContainerdLogo({ size = 48, alt = "containerd", style, ...props }: ContainerdLogoProps) {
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

export default ContainerdLogo;
