// Ledger logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii03LjggLTcuNyAzOTguMiAxNDMuNCI+PHRpdGxlPkxlZGdlcjwvdGl0bGU+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTMyNy4zIDEyMHY4aDU1LjNWOTEuN2gtOHYyOC4yem0wLTEyMHY4aDQ3LjJ2MjguM2g4VjB6bS0yOC42IDYyLjNWNDMuNmgxMi43YzYuMSAwIDguNCAyIDguNCA3Ljd2My4zYzAgNS44LTIuMiA3LjctOC40IDcuN3ptMjAuMSAzLjRjNS44LTEuNSA5LjgtNyA5LjgtMTMuM3EwLTYuMS00LjYtMTAuNmEyMSAyMSAwIDAgMC0xNS40LTUuNWgtMTcuOHY1NS40aDh2LTIyaDExLjhjNiAwIDguNSAyLjQgOC41IDguOHYxMy4yaDh2LTEyYzAtOC43LTItMTItOC4zLTEzem0tNjYuNSAxLjhoMjQuM3YtNy4zaC0yNC4zVjQzLjZIMjc5di03LjNoLTM0Ljh2NTUuNGgzNnYtNy4zaC0yOHptLTI2LjUgMi45djMuOGMwIDgtMyAxMC42LTEwLjMgMTAuNmgtMS43Yy03LjMgMC0xMC45LTIuNC0xMC45LTEzLjRWNTYuNmMwLTExIDMuNy0xMy40IDExLTEzLjRoMS42YzcuMiAwIDkuNSAyLjcgOS42IDEwLjFoOC43Yy0uOC0xMC45LTgtMTcuNy0xOS0xNy43cS04IDAtMTMgNC44LTcuNyA3LTcuOCAyMy42IDAgMTYuMSA3LjMgMjMuNWExOCAxOCAwIDAgMCAxMi40IDVjNC44IDAgOS4xLTIgMTEuMy02aDEuMXY1LjJoNy4zVjYzSDIxMnY3LjN6bS02OS43LTI2LjhoOC42YzguMiAwIDEyLjYgMiAxMi42IDEzLjF2MTQuNmMwIDExLTQuNCAxMy0xMi42IDEzaC04LjZ6bTkuMyA0OGMxNS4xIDAgMjAuNy0xMS40IDIwLjctMjcuNiAwLTE2LjQtNi0yNy43LTIwLjgtMjcuN2gtMTd2NTUuNHptLTU1LjMtMjQuMWgyNC4zdi03LjNoLTI0LjNWNDMuNmgyNi43di03LjNIMTAydjU1LjRoMzZ2LTcuM2gtMjh6TTYzLjQgMzYuM2gtOHY1NS40aDM2LjN2LTcuM0g2My40ek0wIDkxLjdWMTI4aDU1LjN2LThIOC4xVjkxLjZ6TTAgMHYzNi4zaDhWOC4xaDQ3LjNWMHoiLz48L3N2Zz4K";

export type LedgerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Ledger, brand colour #000000. */
export function LedgerLogo({ size = 48, alt = "Ledger", style, ...props }: LedgerLogoProps) {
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

export default LedgerLogo;
