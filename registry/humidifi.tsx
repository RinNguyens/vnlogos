// HumidiFi logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Imh1bWlkaWZpLWcwIiB4MT0iMS44IiB4Mj0iMjQ3LjgiIHkxPSIwIiB5Mj0iMCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzAwMWZmNCIvPjxzdG9wIG9mZnNldD0iLjIiIHN0b3AtY29sb3I9IiMwZjM5ZjUiLz48c3RvcCBvZmZzZXQ9Ii40IiBzdG9wLWNvbG9yPSIjMWM1M2Y0Ii8+PHN0b3Agb2Zmc2V0PSIuNiIgc3RvcC1jb2xvcj0iIzJhNmRmNiIvPjxzdG9wIG9mZnNldD0iLjgiIHN0b3AtY29sb3I9IiMzNzg3ZjYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM0NWEwZjgiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI2h1bWlkaWZpLWcwKSIgZD0iTTAgMGgyNTB2MjUwSDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTExOSA1NS42Yy0yLjYuNS0zLjcgMS4yLTQuOCAzLjQtLjUgMS0uNiAxLjQtLjcgNy44LS4yIDcuMy0uMyA4LTIgOS45LTEuNyAxLjctMi42IDEuOS0xMC4xIDItNS4xLjEtNyAuMy03LjQuNWE3IDcgMCAwIDAtMyAyLjljLS42IDEuMy0uNiAxLjQtLjcgOC0uMiA3LjQtLjMgNy44LTEuOCA5LjUtMS44IDItMi40IDIuMi05LjUgMi4yLTUuOCAwLTYuMyAwLTcuNy41cS0yLjcgMS0zLjggMy44Yy0uNSAxLjQtLjUgMS41LS41IDMwLjMgMCAzMi4xIDAgMzAuNSAxLjcgMzIuNiAxLjggMiAyLjUgMi4zIDkuNyAyLjNoNi4zbDEuNy43YTYgNiAwIDAgMSAzLjMgMy4zYy4zLjcuNCAxLjcuNSA3LjcuMiA3LjcuMyA4IDIuMSA5LjcgMS43IDEuNi0uNSAxLjUgMzEuOSAxLjcgMjIuMi4xIDI5LjggMCAzMC43LS4xcTIuNy0uNyA0LTNsLjctMS40LjItNi44Yy4xLTcuNC4yLTcuNyAxLjctOS40IDEuOS0yLjIgMi41LTIuMyAxMC4zLTIuNGw2LjktLjIgMS4yLS43YzEuNC0xIDIuMi0xLjkgMi44LTQgLjYtMS42LjYtMS43LjUtMzAuM3YtMjguN2wtLjgtMS41Yy0xLjctMy43LTIuOC00LjItMTEuMS00LjItNy4xIDAtNy41IDAtOS40LTEuNy0xLjgtMS42LTItMi41LTIuMi0xMC0uMS02LjMtLjEtNi43LS43LTcuNy0xLjYtMy4yLTIuMi0zLjQtMTAuNC0zLjUtOC42LS4yLTkuNy0uNi0xMS40LTQuMmwtLjctMS42VjYwLjZsLS43LTEuNWMtMS42LTMuMi0yLjctMy43LTkuOC0zLjdxLTUuNC0uMS03IC4ybTEzLjkgMjMuNmMxLjYuOCAyLjIgMS4zIDMgMi45bC43IDEuM3Y2LjNjLjEgNy4zLjIgOCAyIDkuOHMyLjMgMiA5LjMgMiA4IC4yIDkuOCAyYzIuMiAyLjEgMi0uNyAyIDMzdjMwbC0uNyAxLjRjLS44IDEuNy0xLjUgMi4zLTMuNCAzLjEtMS4xLjUtMS42LjUtMzAuNy41SDk1LjFsLTEuMy0uN2E2IDYgMCAwIDEtMy4yLTMuMmwtLjYtMXYtNjAuMmwuNy0xLjJxMS4zLTIgMy43LTMuMWMxLjItLjYgMS41LS42IDcuNS0uNiA2LjkgMCA3LjctLjIgOS40LTJzMS44LTIuNiAxLjgtOS41di02bC44LTEuNWE2IDYgMCAwIDEgMy0zLjJsMS4xLS43aDEzLjZ6Ii8+PC9zdmc+Cg==";

export type HumidifiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** HumidiFi, brand colour #062AF4. */
export function HumidifiLogo({ size = 48, alt = "HumidiFi", style, ...props }: HumidifiLogoProps) {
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

export default HumidifiLogo;
