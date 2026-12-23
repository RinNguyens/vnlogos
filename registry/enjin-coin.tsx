// Enjin Coin logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImVuamluLWNvaW4tYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzc4NjZkNSIvPjxnIGNsaXAtcGF0aD0idXJsKCNlbmppbi1jb2luLWMpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTA2LjQgNTYuOEM3MCA1OC40IDQ5IDczLjUgNDcgOTkuNmMtLjMgNC4zLS4zIDQ2LjUgMCA1MC44IDEuOCAyMS45IDE2LjggMzYgNDMuMyA0MSA5LjIgMS43IDguMSAxLjcgNDUuMiAxLjggMzIuOCAwIDQwLjUgMCA0Ny40LS43IDExLjgtMS4yIDE3LjYtMy40IDE5LjQtNy41LjgtMS43IDEtNy45LjItMTAuOC0xLTQuMi0zLTYuMS03LjItNy42LTEuNC0uNC0zLjUtLjUtNDQuOC0uNi00Ny42LS4yLTQ0LjggMC01MS4xLTEuNy05LjEtMi4yLTE2LTcuMi0xOS4zLTEzLjZhMTggMTggMCAwIDEtMi04Ljh2LTNsNTctLjJjNTQuMSAwIDU3LjEtLjEgNTguNS0uNXE5LjMtMyA5LjQtMTMuNC0uMS05LjktOS4yLTEzYy0xLjQtLjQtMy45LS40LTU4LjYtLjVsLTU3LS4yVjEwOGMuMi0xMi4xIDkuMS0yMC4zIDI1LjQtMjMuMyAyLjctLjUgMy45LS41IDQ2LjQtLjcgNDMuMS0uMSA0My43LS4yIDQ1LjMtLjcgNS44LTEuNyA3LjktNS41IDcuNi0xMy43IDAtMy4yIDAtMy42LS43LTQuOS0yLjYtNS4yLTExLjMtNy4zLTMzLjEtOC05LjMtLjItNTYuNi0uMi02Mi43IDAiLz48L2c+PC9zdmc+Cg==";

export type EnjinCoinLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Enjin Coin, brand colour #7866D5. */
export function EnjinCoinLogo({ size = 48, alt = "Enjin Coin", style, ...props }: EnjinCoinLogoProps) {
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

export default EnjinCoinLogo;
