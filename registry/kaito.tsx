// KAITO logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImthaXRvLWcwIiB4MT0iNi40IiB4Mj0iMTY0IiB5MT0iMTEuMSIgeTI9IjI4NCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzE1M2Q0MCIvPjxzdG9wIG9mZnNldD0iLjIiIHN0b3AtY29sb3I9IiMwZTI5MmIiLz48c3RvcCBvZmZzZXQ9Ii40IiBzdG9wLWNvbG9yPSIjMDgxNjE3Ii8+PHN0b3Agb2Zmc2V0PSIuNiIgc3RvcC1jb2xvcj0iIzAxMDAwMSIvPjxzdG9wIG9mZnNldD0iLjgiIHN0b3AtY29sb3I9IiMwODE2MTciLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxMjMzMzUiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI2thaXRvLWcwKSIgZD0iTTAgMGgyNTB2MjUwSDB6Ii8+PHBhdGggZmlsbD0iIzMyZmZkYyIgZD0iTTE3My4yIDU3LjhjLTkgLjItOS45LjQtMTEuNyAxLjhxLTEuNCAxLjEtMi4zIDIuOGwtMSAxLjd2MTguMmwtMSAxLjlhODcgODcgMCAwIDEtMTQuNCAxNC41bC0xLjUuOGgtMjcuMWwtMS40LS43YTggOCAwIDAgMS0zLjctMy43bC0uNi0xLjZjLS4zLS43LS40LTMuOC0uNS0xNS4ybC0uMS0xNC40LS45LTEuNmE2IDYgMCAwIDAtMy44LTMuNGwtMS41LS42SDgzLjRjLTE1IDAtMTguNSAwLTE5LjQuMy0zLjMgMS00LjkgMi41LTUuOSA1LjdsLS43IDIuMy4zIDkuNWMuMiA1LjIuNCAxMy40LjQgMTguMi4yIDEwIC4yIDEwIDIuNCAxMiAyLjcgMi41IDIuMSAyLjUgMTguOCAyLjUgMTIuNSAwIDE0LjYgMCAxNS40LjMgMS4yLjYgMy4xIDIuNSA0IDRsLjggMS4zdjIxLjRsLS43IDEuM2MtMSAyLjItMy4zIDQuMi00LjcgNC4ybC0xLjQuM2MtLjguMy0zIC40LTE0LjcuNEg2NC4ybC0xLjQuN2E5IDkgMCAwIDAtNCA0LjJsLS41IDEuMnYxOC4yYzAgMjEuNS0uMSAyMC44IDIuOCAyMy42IDIgMiAuNiAxLjggMjIuMiAxLjhoMTkuM2wxLjMtLjVxMi45LTEuMyA0LTQuM2wuOC0xLjl2LTE0LjZjMC0xNi43IDAtMTUuNiAyLjMtMTggMi40LTIuNSAxLjgtMi40IDE3LjEtMi40IDkuMyAwIDEzLjMgMCAxNCAuMy44LjMgMTQgMTIuOCAxNSAxNC40IDEuNiAyLjIgMS43IDIuNiAxLjcgMTEuOHY4LjRsLjYgMS41YTggOCAwIDAgMCA1LjQgNWMxLjYuMyAxMy4yLjQgMTcuOC4xIDQuNS0uMyA2LjEtLjkgNy42LTIuNyAyLTIuNiAyLjEtMy40IDEuOC0xNS4zLS4zLTExLjItLjItMTAuNy0yLjYtMTMtMi4yLTIuMi0yLjQtMi4yLTEyLjYtMi4yaC04LjVsLTEuNi0uOGE5OSA5OSAwIDAgMS0xNi0xNmwtLjctMS41di0zMC43bC45LTEuN2MxLjQtMi44IDEzLTE0LjMgMTUuNS0xNS41bDEuOC0uOGg4LjRjOCAwIDguNCAwIDkuNi0uNnE0LTEuOCA1LjItNS4yYy4zLTEuMi4zLTIwLjIgMC0yMS42LS43LTIuNC0zLjEtNS4xLTUtNS41bC0xLjctLjVjLTEtLjQtMS4xLS40LTExLjUtLjEiLz48L3N2Zz4K";

export type KaitoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** KAITO, brand colour #32FFDC. */
export function KaitoLogo({ size = 48, alt = "KAITO", style, ...props }: KaitoLogoProps) {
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

export default KaitoLogo;
