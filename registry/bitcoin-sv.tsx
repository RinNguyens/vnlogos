// Bitcoin SV logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImJpdGNvaW4tc3YtYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iI2VhYjMwMCIvPjxnIGNsaXAtcGF0aD0idXJsKCNiaXRjb2luLXN2LWMpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNOTcuMyA1Ni4zYy0uMi4yLS4zIDIuMy0uMyA3LjkgMCA2LjMgMCA3LjUtLjQgNy44LS4yLjItMyAuMy0xMC4zLjQtNiAuMS0xMCAuMy0xMC4yLjQtLjUuNC0uNSAxMy41IDAgMTMuOXEuMy4zIDMuNy4zYzUuOSAwIDguNCAxLjIgOS43IDQuNy41IDEuMy41IDEuNi41IDMzLjZsLS4xIDMyLjMtLjYgMS4yYy0xIDItMS42IDIuMi01LjYgMi4yLTMuOCAwLTQgLjEtNC4zIDEuNmwtLjQgMS44Yy0uNyAzLjItMi41IDExLjctMi41IDEyLjIgMCAxLjIgMCAxLjIgMTAuMyAxLjIgNy4xIDAgOS43IDAgOS45LjNzLjMgMi4zLjMgNy45IDAgNy43LjMgOGMuNC40IDE2LjIuNCAxNi43IDAgLjItLjMuMy0yLjQuMy04czAtNy43LjMtOGMuNC0uNCAxMC40LS40IDEwLjkgMCAuMi4zLjMgMi40LjMgOHMwIDcuNy4zIDhjLjQuNCAxNiAuNCAxNi4zIDAgLjMtLjMuMy0yLjQuMy04IDAtNS45LjEtNy44LjQtOGwzLjctLjRjNC4yLS40IDkuNy0xLjQgMTIuMi0yLjNhNDIgNDIgMCAwIDAgOS41LTVjMy0xLjUgNy42LTcgOS45LTExLjhhMjkgMjkgMCAwIDAgMC0yMi40IDMyIDMyIDAgMCAwLTE0LTE0Yy0xLjUtLjctMi43LTEuNS0yLjctMS43cS4yLS40IDIuMy0yLjFjNi4zLTUgOS4xLTEwLjUgOS40LTE4IC40LTkuMS0zLjMtMTYuMS0xMS42LTIyYTM2IDM2IDAgMCAwLTE3LjEtNS44Yy0yLjQgMC0yLjMuMy0yLjEtOC4zLjEtNS42LjEtNy42LS4xLTcuOS0uNC0uNC0xNi0uNS0xNi41IDBhMzcgMzcgMCAwIDAtLjIgOGMwIDUuNi0uMSA3LjctLjMgNy45LS41LjQtMTAuNS40LTExIDAtLjItLjItLjItMi4zLS4yLTggMC01LjYtLjEtNy43LS4zLTcuOS0uMy0uMi0yLjUtLjMtOC40LS4zcy04IDAtOC4zLjNtMzkgMzIuNmM3LjggMS44IDEyLjYgOC44IDEwLjggMTYtMS4yIDUuMi00LjIgOC4yLTEwLjIgMTAuM2EzOSAzOSAwIDAgMS0xMy4yIDEuMmMtNi45LjEtOC43LjEtOS0uMmEyNDkgMjQ5IDAgMCAxLS4xLTI3LjdjLjUtLjUgMTkuMi0uMiAyMS42LjNtMi43IDQyYzkuMiAxLjQgMTQuOCA3LjIgMTQuNCAxNWExNSAxNSAwIDAgMS0xMC4zIDEzLjVjLTMuNyAxLjQtMy42IDEuNC0xNi4zIDEuNS05IC4xLTEyIDAtMTIuMi0uMi0uNS0uNC0uNS0yOS40IDAtMjkuOXMyMS4zLS40IDI0LjQgMCIvPjwvZz48L3N2Zz4K";

export type BitcoinSvLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Bitcoin SV, brand colour #EAB300. */
export function BitcoinSvLogo({ size = 48, alt = "Bitcoin SV", style, ...props }: BitcoinSvLogoProps) {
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

export default BitcoinSvLogo;
