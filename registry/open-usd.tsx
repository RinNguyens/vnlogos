// Open USD logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAzMDAgMzAwIj48Y2lyY2xlIGN4PSIxNTAiIGN5PSIxNTAiIHI9IjE1MCIgZmlsbD0iIzM5MDkyMiIvPjxwYXRoIGZpbGw9IiNmM2U5ZTMiIGQ9Ik0yNDcuNiA4MS4zIDIyMCA3Mi4xYTUgNSAwIDAgMS0zLjMtMy40bC05LjItMjcuNmE1IDUgMCAwIDAtNS0zLjZoLTEwNWE1IDUgMCAwIDAtNSAzLjZsLTkuMiAyNy42YTUgNSAwIDAgMS0zLjMgMy40bC0yNy42IDkuMmE1IDUgMCAwIDAtMy43IDV2MTI3LjRjMCAyLjMgMS41IDQuMyAzLjcgNUw4MCAyMjhxMi41LjkgMy4zIDMuNGw5LjIgMjcuNmE1IDUgMCAwIDAgNSAzLjZoMTA1YzIuMiAwIDQuMi0xLjUgNS0zLjZsOS4yLTI3LjZhNSA1IDAgMCAxIDMuMy0zLjRsMjcuNi05LjJhNSA1IDAgMCAwIDMuNy01Vjg2LjNjMC0yLjMtMS41LTQuMy0zLjctNSIvPjxwYXRoIGZpbGw9IiMzOTA5MjIiIGQ9Ik0xOTIuMiAxNjAuNWEzMiAzMiAwIDAgMC0xMC4zLTEyIDcyIDcyIDAgMCAwLTE3LjItOC43bC0xNy4xLTZxLTktMy0xMy44LTcuOWExNyAxNyAwIDAgMS00LjgtMTIuM0ExOCAxOCAwIDAgMSAxNDAgOTdhMjcgMjcgMCAwIDEgMTEuNi0yLjVxMTAuNyAwIDE4IDcuNSA3LjIgNy41IDEwLjQgMjAuMmwxLjcuMiAxMC43LTE3YTM1IDM1IDAgMCAwLTEwLjktMTAuNkE1NyA1NyAwIDAgMCAxNTUgODZWNjYuMmgtOC42djIwcS02LjYuNC0xMi4yIDIuMi04IDIuNC0xMy43IDYuOWEzMCAzMCAwIDAgMC0xMS45IDI0LjcgMjkgMjkgMCAwIDAgMTMuOCAyNS40UTEyOSAxNTAgMTM5IDE1NGwxNS42IDUuNGEzNCAzNCAwIDAgMSAxNSA5LjJxNSA1LjkgNSAxNC42YTIxIDIxIDAgMCAxLTEyIDE5LjhxLTUuNiAyLjgtMTIuOSAyLjhjLTcuMyAwLTkuNi0xLjItMTQtMy41cS02LjYtMy41LTExLTEwLjctNC42LTcuMS03LjItMThIMTE2bC0xMS42IDE3LjhhMzggMzggMCAwIDAgMTAuNyAxMi4xcTcgNS4yIDE1LjkgOCA3LjMgMi4zIDE1LjUgMi42VjIzNGg4LjZ2LTIwcTctLjUgMTMuMi0yLjRhNDMgNDMgMCAwIDAgMTQuNi03LjZxNi4yLTUgOS41LTEyIDMuNC02LjkgMy40LTE1LjMgMC05LjMtMy41LTE2LjIiLz48L3N2Zz4K";

export type OpenUsdLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Open USD, brand colour #390922. */
export function OpenUsdLogo({ size = 48, alt = "Open USD", style, ...props }: OpenUsdLogoProps) {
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

export default OpenUsdLogo;
