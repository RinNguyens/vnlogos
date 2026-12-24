// Tailscale logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjk3IC0wLjk3IDQ5Ljk0IDQ5Ljk0Ij48dGl0bGU+VGFpbHNjYWxlPC90aXRsZT48ZyBmaWxsPSIjMWYxZTFlIj48ZyBjbGlwLXBhdGg9InVybCgjdGFpbHNjYWxlLWEpIj48cGF0aCBkPSJNMjguOCAwYzYuNzIgMCAxMC4wOCAwIDEyLjY1IDEuM2ExMiAxMiAwIDAgMSA1LjI0IDUuMjVDNDggOS4xMiA0OCAxMi40OCA0OCAxOS4ydjkuNmMwIDYuNzIgMCAxMC4wOC0xLjMgMTIuNjVhMTIgMTIgMCAwIDEtNS4yNSA1LjI0QzM4Ljg4IDQ4IDM1LjUyIDQ4IDI4LjggNDhoLTkuNmMtNi43MiAwLTEwLjA4IDAtMTIuNjUtMS4zYTEyIDEyIDAgMCAxLTUuMjQtNS4yNUMwIDM4Ljg4IDAgMzUuNTIgMCAyOC44di05LjZDMCAxMi40OCAwIDkuMTIgMS4zIDYuNTVhMTIgMTIgMCAwIDEgNS4yNS01LjI0QzkuMTIgMCAxMi40OCAwIDE5LjIgMHoiLz48L2c+PGRlZnM+PGNsaXBQYXRoIGlkPSJ0YWlsc2NhbGUtYSI+PHBhdGggZD0iTTAgMGg0OHY0OEgweiIvPjwvY2xpcFBhdGg+PC9kZWZzPjwvZz48ZyBmaWxsPSIjZmZmIj4vKiBtaWRkbGUgdGhyZWUgZG90cyAqLzxjaXJjbGUgY3g9IjE1IiBjeT0iMjQiIHI9IjMiLz48Y2lyY2xlIGN4PSIyNCIgY3k9IjI0IiByPSIzIi8+PGNpcmNsZSBjeD0iMzMiIGN5PSIyNCIgcj0iMyIvPi8qIGJvdHRvbSByb3cgZG90ICovPGNpcmNsZSBjeD0iMjQiIGN5PSIzMyIgcj0iMyIvPjwvZz48ZyBmaWxsPSIjZmZmIiBvcGFjaXR5PSIuNCI+LyogdG9wIHJvdyAqLzxjaXJjbGUgY3g9IjE1IiBjeT0iMTUiIHI9IjMiLz48Y2lyY2xlIGN4PSIyNCIgY3k9IjE1IiByPSIzIi8+PGNpcmNsZSBjeD0iMzMiIGN5PSIxNSIgcj0iMyIvPi8qIGJvdHRvbSB0d28gZG90cyAqLzxjaXJjbGUgY3g9IjE1IiBjeT0iMzMiIHI9IjMiLz48Y2lyY2xlIGN4PSIzMyIgY3k9IjMzIiByPSIzIi8+PC9nPjwvc3ZnPgo=";

export type TailscaleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Tailscale, brand colour #1F1E1E. */
export function TailscaleLogo({ size = 48, alt = "Tailscale", style, ...props }: TailscaleLogoProps) {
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

export default TailscaleLogo;
