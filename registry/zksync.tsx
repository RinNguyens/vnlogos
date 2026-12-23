// ZKsync logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjcuOCA4IDIzMi4zIDIzMi4zIj48ZGVmcz48Y2xpcFBhdGggaWQ9Inprc3luYy1jIj48Y2lyY2xlIGN4PSIxMjMuOSIgY3k9IjEyNC4xIiByPSIxMTYuMSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyMy45IiBjeT0iMTI0LjEiIHI9IjExNi4xIi8+PGcgY2xpcC1wYXRoPSJ1cmwoI3prc3luYy1jKSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTYxLjIgOTkuNGMtMjAuOSAyMC42LTI0LjUgMjQuMy0yNC41IDI0LjhzMy42IDQuMyAyNC41IDI0LjljMTUgMTQuOSAyNC41IDI0LjIgMjQuOCAyNC4xcy40LTIgLjUtMTguMWMuMS0xNSAuMi0xOC4xLjUtMTguNHM0LjgtMy44IDEwLjItNy44bDE3LjYtMTMgMTQuMy0xMC43cTYuNi00LjkgNi42LTUuNGMwLS4zLTIuOS0uMy0yNC4xLS4zLTIyLjYgMC0yNCAwLTI0LjYtLjQtLjUtLjUtLjUtLjUtLjYtMTIuMSAwLTEwLjUgMC0xMS42LS40LTExLjctLjMgMC05LjQgOC44LTI0LjggMjRtMTAwLjItMjRjMCAuMS0uMiA4LjMtLjIgMTguMXYxNy45bC0uNy44LTIuNCAxLjgtMTIuMyA5LjItMjIuMyAxNi42Yy03LjEgNS4zLTExLjQgOC42LTExLjQgOC45czEuOC40IDI0LjMuNWMxNy4zIDAgMjQuMy4xIDI0LjUuMy4zLjMuMyAyLjYuNCAxMiAwIDExLjQgMCAxMS42LjYgMTEuN3M0OS40LTQ4LjMgNDkuMy00OWMwLS42LTQ4LjUtNDktNDkuMS00OXoiLz48L2c+PC9zdmc+Cg==";

export type ZksyncLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** ZKsync, brand colour #000000. */
export function ZksyncLogo({ size = 48, alt = "ZKsync", style, ...props }: ZksyncLogoProps) {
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

export default ZksyncLogo;
