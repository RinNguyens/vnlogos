// Google AdSense logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOTIgMTkyIj48dGl0bGU+R29vZ2xlIEFkU2Vuc2U8L3RpdGxlPjxwYXRoIGZpbGw9Im5vbmUiIGQ9Ik0wIDBoMTkydjE5MkgweiIvPjxwYXRoIGZpbGw9IiNmYmJjMDQiIGQ9Ik0xMTkgNTRhMjcuNyAyNy43IDAgMCAwLTEwLTM4IDI5IDI5IDAgMCAwLTM5IDEwbC01NSA5NiA0OCAyN3oiLz48cGF0aCBmaWxsPSIjMzRhODUzIiBkPSJNNjMgMTQ5Yy03LjcgMTMuNC0yNC43IDE4LjgtMzggMTFzLTE3LjctMjQuNi0xMC0zOCAyNC43LTE4LjcgMzgtMTEgMTcuNyAyNC42IDEwIDM4Ii8+PHBhdGggZmlsbD0iIzQyODVmNCIgZD0iTTE3MCA2NGEyOCAyOCAwIDAgMC0zOCAxMGwtMjggNDhhMjggMjggMCAwIDAgMTAgMzggMjggMjggMCAwIDAgMzgtMTBsMjgtNDlhMjYuNyAyNi43IDAgMCAwLTEwLTM3Ii8+PC9zdmc+Cg==";

export type GoogleAdsenseLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Google AdSense, brand colour #FBBC04. */
export function GoogleAdsenseLogo({ size = 48, alt = "Google AdSense", style, ...props }: GoogleAdsenseLogoProps) {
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

export default GoogleAdsenseLogo;
