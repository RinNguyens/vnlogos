// Api3 logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImFwaTMtYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzFmMjY3YiIvPjxnIGNsaXAtcGF0aD0idXJsKCNhcGkzLWMpIj48cGF0aCBmaWxsPSIjZmFmYWZhIiBkPSJNMTI0LjcgNDkuNWMtLjQuNC0xIDEuMy00LjkgOC4xbC02IDEwLjUtNiAxMC40LTE0IDI0LTE5LjUgMzMuOS01IDguN0w1OSAxNjIuNmwtOC41IDE0LjhxLS43IDEuMi0uNCAxLjVjLjUuNSAxNDkuOC41IDE1MCAwYTYyIDYyIDAgMCAwLTQuMy04TDE4NS41IDE1MyAxNzUgMTM0LjhsLTYuNS0xMS4zLTMuNy02LjRMMTUwIDkxLjVsLTYuNS0xMS4yLTMuNy02LjUtNC4yLTcuMi0zLjktNi43Yy02LjctMTEuNy02LjQtMTEuMi03LTEwLjRtMiAyMC4xTDEzOSA5MWwxMC43IDE4LjUgMy44IDYuNWEzNiAzNiAwIDAgMSA0LjMgOHEtLjIuNy0yLS43YTQ2IDQ2IDAgMCAwLTQ0LjMtMy4zYy0xLjUuNi0xLjQuNi0xLjguMS0uNy0uNi0uNi04LjcgMC0xM2ExMjAgMTIwIDAgMCAxIDE1LjUtMzkuM2MuMiAwIC44LjkgMS40IDEuOE05OS44IDExNmMuMyAxNC41IDYuNyAyNyAxOC42IDM2LjEgMyAyLjMgMyAyLjMgMS43IDMuNi00LjkgNC43LTE0IDguOC0yNC42IDExLjItOS4zIDItMjguOCAzLjgtMjkuMiAyLjYtLjItLjQgMS0yLjUgNi40LTExLjlsMjEuOS0zNy45YzQtNi44IDQuNi03LjkgNC45LTcuOHEuMy4xLjMgNC4xbTMzIDkuNWMuOSAxLS44IDEwLjctMi43IDE1LjhhMTcgMTcgMCAwIDEtMi44IDUuNGMtLjcuMy00LjctMi45LTgtNi4yLTMuNy0zLjctNy40LTkuMy02LjctMTAuMyAxLjUtMi42IDE4LjQtNi41IDIwLjItNC43bTEzLjcgMy41cTE2IDcuNiAzMi44IDMzLjFjMy41IDUuMyA0LjcgNy4yIDQuNSA3LjYtLjIuNi02Ny40LjYtNjcuNCAwcS4xLS40IDEuOC0xLjRhNDYgNDYgMCAwIDAgMjMuNy0zN2MuNS00LjMuNS00LjMgNC42LTIuMyIvPjwvZz48L3N2Zz4K";

export type Api3LogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Api3, brand colour #1F267B. */
export function Api3Logo({ size = 48, alt = "Api3", style, ...props }: Api3LogoProps) {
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

export default Api3Logo;
