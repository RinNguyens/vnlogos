// Longhorn logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgLTAuMiAzNTcuMiAyOTUuMSI+PHRpdGxlPkxvbmdob3JuPC90aXRsZT48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMzA1IDYwLjNhMTcuNyAxNy43IDAgMCAwLTIwIDE0LjlsLTIuNiAxNy43LTEwMy44IDIwLjdMNzQuOCA5M2wtMi42LTE3LjdhMTcuNyAxNy43IDAgMCAwLTM1IDUuMWw0LjUgMzBhMTggMTggMCAwIDAgMTQgMTQuOGw3My4xIDE0LjYgMTAgNjEuM2EzNS40IDM1LjQgMCAwIDAgMzUuMyAzMy43aDlhMzUuNCAzNS40IDAgMCAwIDM1LjMtMzMuNWwxMS4zLTYxLjZ2LS4ybDcxLjgtMTQuM2ExOCAxOCAwIDAgMCAxNC0xNC44bDQuNS0zMGExNy43IDE3LjcgMCAwIDAtMTUtMjBNMTgzLjQgMTk2LjJsLS4zIDMuMWgtOWwtLjItMi44LTgtNDkuNCA5LjMgMS44YTE4IDE4IDAgMCAwIDYuOSAwbDEwLjMtMloiLz48cGF0aCBmaWxsPSIjNWYyMjRhIiBkPSJtMTc4LjYgMTQ5LjMtMy40LS40LTkuNC0xLjggOCA0OS40LjMgMi44aDlsLjMtMy4xIDktNDkuMy0xMC4zIDJ6Ii8+PHBhdGggZmlsbD0iIzVmMjI0YSIgZD0iTTMxMy45IDYuOUg0My40QTM2LjQgMzYuNCAwIDAgMCA3IDQzLjJ2MjA4LjRhMzYuNCAzNi40IDAgMCAwIDM2LjMgMzYuM2gyNzAuNWEzNi40IDM2LjQgMCAwIDAgMzYuMy0zNi4zVjQzLjJhMzYuNCAzNi40IDAgMCAwLTM2LjMtMzYuM202IDczLjQtNC40IDMwYTE4IDE4IDAgMCAxLTE0IDE0LjhsLTcxLjggMTQuM3YuMmwtMTEuMyA2MS42YTM1LjQgMzUuNCAwIDAgMS0zNS4zIDMzLjVoLTlhMzUuNCAzNS40IDAgMCAxLTM1LjMtMzMuN2wtMTAtNjEuMy03My0xNC42YTE4IDE4IDAgMCAxLTE0LjEtMTQuOGwtNC40LTMwYTE3LjcgMTcuNyAwIDAgMSAzNS01LjFsMi41IDE3LjcgMTAzLjggMjAuN0wyODIuNCA5M2wyLjYtMTcuN2ExNy43IDE3LjcgMCAxIDEgMzUgNSIvPjwvc3ZnPgo=";

export type LonghornLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Longhorn, brand colour #5F224A. */
export function LonghornLogo({ size = 48, alt = "Longhorn", style, ...props }: LonghornLogoProps) {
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

export default LonghornLogo;
