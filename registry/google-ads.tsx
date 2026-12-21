// Google Ads logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOTIgMTkyIj48dGl0bGU+R29vZ2xlIEFkczwvdGl0bGU+PHBhdGggZmlsbD0ibm9uZSIgZD0iTTAgMGgxOTJ2MTkySDB6Ii8+PHBhdGggZmlsbD0iI2ZiYmMwNCIgZD0iTTExLjkzIDEyNy45OTggNzAuNTk1IDI2LjM5bDUwLjgwOCAyOS4zMzUtNTguNjY1IDEwMS42MDh6Ii8+PHBhdGggZmlsbD0iIzQyODVmNCIgZD0iTTE4MC4wNyAxMjcuOTkgMTIxLjQgMjYuMzhjLTguMS0xNC4wMy0yNi4wNC0xOC44NC00MC4wNy0xMC43NFM2Mi40OSA0MS42OCA3MC41OSA1NS43MWw1OC42NyAxMDEuNjFjOC4xIDE0LjAzIDI2LjA0IDE4LjgzIDQwLjA3IDEwLjc0IDE0LjAzLTguMSAxOC44My0yNi4wNCAxMC43NC00MC4wNyIvPjxjaXJjbGUgY3g9IjM3LjM0IiBjeT0iMTQyLjY2IiByPSIyOS4zMyIgZmlsbD0iIzM0YTg1MyIvPjwvc3ZnPgo=";

export type GoogleAdsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Google Ads, brand colour #4285F4. */
export function GoogleAdsLogo({ size = 48, alt = "Google Ads", style, ...props }: GoogleAdsLogoProps) {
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

export default GoogleAdsLogo;
