// dFusion AI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIvPjxnIGZpbGw9IiNmYjljMmQiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDgyLjA4IDg0KXNjYWxlKDEwLjgzOCkiPjxjaXJjbGUgY3g9IjE2LjEzIiBjeT0iMTUuNzIiIHI9IjMuMTciLz48cGF0aCBkPSJNMTAuNzQgMTAuMTRhMy43IDMuNyAwIDAgMSAzLjk4LS4yOEM2LjA0IDE2LjcgNS40OSAyMi42MiA3LjI2IDI0LjVjMS4zMyAxLjQgNC43OC40NiA2LjItLjI1bDIuMzUgMS41M2MtMS4yNi41OS03LjI5IDMuNzUtMTAuNTMuMDctNC4xNS00LjcxIDMuNDMtMTQuMjUgNS40Ni0xNS43MSIvPjxwYXRoIGQ9Ik0yNS4wOCA3LjkzYzIuMDEgNC42Mi00LjAxIDExLjM5LTcuNzEgMTQuMi40Ni41IDEuODcgMS4xNSAzLjc0LS4yIDIuMzQtMS42OSA5LjgtMTEuMSA1LjU4LTE1Ljc1LTMuMzgtMy43MS05LjgtLjU4LTEyLjYzIDEuNDYuNzEuMyAxLjc3IDEuMDIgMi4yNCAxLjMzIDQuOTUtMy4zNiA4LTIuMiA4Ljc4LTEuMDQiLz48cGF0aCBkPSJNMTAuMTIgMjEuMjRhMy43IDMuNyAwIDAgMS0uMjgtMy45OWM2Ljg0IDguNyAxMi43NCA5LjI1IDE0LjYyIDcuNDcgMS40LTEuMzMuNDUtNC43OC0uMjYtNi4ybDEuNTgtMi4yNmMuNTkgMS4yNiAzLjcgNy4yLjAyIDEwLjQ1LTQuNyA0LjE2LTE0LjIyLTMuNDQtMTUuNjgtNS40N003LjkxIDYuODdjNC42MS0yLjAyIDExLjM3IDQuMDIgMTQuMTggNy43My41LS40NyAxLjE1LTEuODctLjItMy43NUMyMC4yIDguNSAxMC44IDEuMDIgNi4xNyA1LjI2Yy0yLjk1IDIuNy0xLjYyIDcuMzEuMDcgMTAuNTEuNC0uNjMgMS4xMi0xLjc3IDEuNDctMi4yNS0xLjc1LTMuNy0uNzctNS45OS4yLTYuNjUiLz48cGF0aCBkPSJNMzAuNjcgMTUuODdjMCA4LjA5LTYuNTUgMTQuNjUtMTQuNjIgMTQuNjVBMTQuNjMgMTQuNjMgMCAwIDEgMS40MyAxNS44N2ExNC42MiAxNC42MiAwIDEgMSAyOS4yNCAwbS0yNy41OCAwQTEyLjk3IDEyLjk3IDAgMSAwIDE2LjA1IDIuODggMTIuOTcgMTIuOTcgMCAwIDAgMy4wOSAxNS44NyIvPjwvZz48L3N2Zz4K";

export type DfusionAiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** dFusion AI, brand colour #FB9C2D. */
export function DfusionAiLogo({ size = 48, alt = "dFusion AI", style, ...props }: DfusionAiLogoProps) {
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

export default DfusionAiLogo;
