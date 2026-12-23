// NEO logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjM2Ljg4IDM1LjUgMTc4LjI1IDE3OC4yNSI+PHBhdGggZD0iTTAgNjQuNnYyNDYuNWwxNjAgNTcuNFYxMjBsMTczLjEtNjMuOEwxNzYgMHoiIHN0eWxlPSJmaWxsOiMwMGU1OTkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ1LjIzIDM1LjI0KXNjYWxlKC40ODYzMykiLz48cGF0aCBkPSJNMTczLjEgMTI3LjF2MTM0LjhsMTYwIDU3LjRWNjcuOXoiIHN0eWxlPSJmaWxsOiMwMGFmOTIiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ1LjIzIDM1LjI0KXNjYWxlKC40ODYzMykiLz48L3N2Zz4K";

export type NeoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** NEO, brand colour #00E599. */
export function NeoLogo({ size = 48, alt = "NEO", style, ...props }: NeoLogoProps) {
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

export default NeoLogo;
