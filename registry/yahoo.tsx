// Yahoo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHZpZXdCb3g9Ii01LjQgLTUuMyAyNzUuMyA4NCI+PHRpdGxlPllhaG9vPC90aXRsZT48cGF0aCBmaWxsPSIjN2QyZWZmIiBkPSJNOTQuOSAwdjU4LjNoMTQuNHYtMjJjMC0zLjIgMS44LTYuMiA1LjItNi4yczUgMyA1IDYuMXYyMi4xaDE0LjJWMzIuN2MwLTkuMy01LjItMTUuOC0xMy45LTE1LjgtNy4xIDAtMTAuNSA0LjgtMTAuNSA0LjhWMFptMTUyLjYgMC0xNS4zIDM2LjZoMTcuMkwyNjQuNiAwWm0tMTgyIDE3Yy0xMS44IDAtMTkuMyAxMC40LTE5LjMgMjEgMCAxMS45IDguMiAyMS4zIDE5IDIxLjMgOC4yIDAgMTEuMi01IDExLjItNXY0aDEzLjhWMTcuOEg3Ni40djMuNlM3MyAxNyA2NS40IDE3bTkyLjcgMGEyMSAyMSAwIDAgMC0yMS43IDIxLjMgMjEgMjEgMCAwIDAgMjEuNyAyMS4xYzExLjUgMCAyMS42LTguMiAyMS42LTIxIDAtMTMuOS0xMC41LTIxLjUtMjEuNi0yMS41bTQ1LjUgMEEyMSAyMSAwIDAgMCAxODIgMzguMmEyMSAyMSAwIDAgMCAyMS43IDIxLjFjMTEuNSAwIDIxLjYtOC4yIDIxLjYtMjEgMC0xMy45LTEwLjYtMjEuNS0yMS43LTIxLjVNMCAxNy44bDE3LjMgNDAuOEwxMSA3My40aDE1LjRsMjMuMS01NS41SDM0LjJsLTkuMyAyMy40TDE1LjcgMThabTY4LjQgMTJhOCA4IDAgMCAxIDguMyA4LjJjMCA0LjItMyA4LjQtOC4zIDguNGE4LjMgOC4zIDAgMCAxLTguMy04LjJjMC00LjYgMy4yLTguNCA4LjMtOC40bTg5LjkuMWE4LjIgOC4yIDAgMCAxIDAgMTYuNCA4IDggMCAwIDEtOC04LjJjMC00LjIgMi44LTguMiA4LTguMm00NS42IDBhOC4yIDguMiAwIDAgMSAwIDE2LjQgOCA4IDAgMCAxLTgtOC4yYzAtNC4yIDIuOC04LjIgOC04LjJNMjM2LjcgNDBhOS41IDkuNSAwIDEgMCAwIDE5IDkuNSA5LjUgMCAwIDAgMC0xOSIvPjwvc3ZnPgo=";

export type YahooLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Yahoo, brand colour #7D2EFF. */
export function YahooLogo({ size = 48, alt = "Yahoo", style, ...props }: YahooLogoProps) {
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

export default YahooLogo;
