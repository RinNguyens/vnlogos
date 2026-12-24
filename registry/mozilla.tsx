// Mozilla logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHZpZXdCb3g9Ii0xOTkuMyAtMzguMiAxMDQwLjUgMjgwIj48dGl0bGU+TW96aWxsYTwvdGl0bGU+PHBhdGggZD0ibS0xMjMuNSA3MS44IDE5IDkzLjZoNi44bDE5LTkzLjZoNTUuNXYxNDcuNGgtMzAuM1Y5Ny43aC02LjhsLTI2LjQgMTIxLjVoLTI4LjdsLTI2LjQtMTIxLjVoLTYuOHYxMjEuNUgtMTc5VjcxLjhabTE3NCAzMS4yYzM0LjkgMCA1NS4yIDIxIDU1LjIgNTkuMnMtMjAuMiA1OS4yLTU1LjMgNTkuMi01NS4zLTIxLTU1LjMtNTkuMkMtNC44IDEyNCAxNS40IDEwMyA1MC40IDEwM20wIDk0LjhjMTUuNyAwIDIzLjItOC41IDIzLjItMjcuM3YtMTYuN2MwLTE4LjgtNy40LTI3LjQtMjMuMy0yNy40UzI3IDEzNSAyNyAxNTMuOHYxNi43Yy4xIDE4LjggNy42IDI3LjMgMjMuMyAyNy4zbTY3LjYtLjYgNTcuOS03MGgtNTd2LTIyaDkzdjIybC01Ny44IDcwaDU5djIyaC05NVptMTEwLjYtOTJoNDIuN3YxMTRoLTMwLjN2LTkyaC0xMi40Wm0xMi40LTMzLjRoMzAuM3YyMmgtMzAuM3ptNTAuNCAwSDMzNHYxNDcuNGgtMzAuM1Y5My44aC0xMi40em02Mi44IDBIMzk3djE0Ny40aC0zMC4zVjkzLjhoLTEyLjR6bTEwOCAzMS4yYzE2LjggMCAyOCA4LjQgMzEuMiAyM2g2Ljh2LTIwLjhoMzZ2MjJoLTEyLjN2NzBoMTIuNHYyMmgtMTcuM2MtMTIuMiAwLTE4LjgtNi43LTE4LjgtMTguOXYtMS45aC02LjhjLTMuMyAxNC42LTE0LjQgMjIuOS0zMS4yIDIyLjktMjYuNyAwLTQ1LjUtMjIuNy00NS41LTU5LjJzMTguOC01OSA0NS41LTU5bTkgOTQuOGMxNS4zIDAgMjIuMy04LjUgMjIuMy0yNy4zdi0xNi43YzAtMTguOC03LTI3LjQtMjIuNC0yNy40cy0yMi4zIDguNi0yMi4zIDI3LjR2MTYuN2MwIDE4LjggNyAyNy4zIDIyLjMgMjcuM20xNzcuOCAyMS40aC0zMC4zdi0yMzdINjQ5ek02NzMuNiAxMDNoMTIwdi02LjhMNzE1LjQgNjhWNDRsNzguMi0yOC40di03SDcwMXYtMjYuNGgxMjB2NDguM2wtNjMuNyAyMnY2LjdsNjMuNyAyMnY0OC4zSDY3My42Wm0wLTk0LjRINzAxdjI3LjNoLTI3LjR6Ii8+PC9zdmc+Cg==";

export type MozillaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Mozilla, brand colour #000000. */
export function MozillaLogo({ size = 48, alt = "Mozilla", style, ...props }: MozillaLogoProps) {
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

export default MozillaLogo;
