// HackerNoon logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAuNTYgMC41NiAyMi44OCAyMi44OCI+PHRpdGxlPkhhY2tlck5vb248L3RpdGxlPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Ik01IDZIM3YzaDJ6TTMgOUgxdjZoMnptMiA2SDN2M2gyem0xMiAzdjVINXYtNWgzdjJoNnYtMnptMi0zaC0ydjNoMnptNC00djJoLTJ2MmgtMlY5aDJ2MnptLTQtNWgtMnYzaDJ6bS0yLTV2NWgtM1Y0aC0ydjloLTJWNEg4djJINVYxeiIvPjwvc3ZnPgo=";

export type HackernoonLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** HackerNoon, brand colour #000000. */
export function HackernoonLogo({ size = 48, alt = "HackerNoon", style, ...props }: HackernoonLogoProps) {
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

export default HackernoonLogo;
