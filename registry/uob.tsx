// UOB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMTQgNjAiPjxwYXRoIGQ9Im01OS4yOSAyNi42OC0uOTMtLjAxaC02LjI5di0yNUM1Mi4wOS4xOCA1MC4yIDAgNDkuMDYgMGgtLjYxYy0xLjE0IDAtMy4wMi4xOC0zIDEuNjd2MjVINDAuM3YtMjVDNDAuMzIuMTggMzguNDMgMCAzNy4yOSAwaC0uNjFjLTEuMTQgMC0zLjAyLjE4LTMgMS42N2wtLjAxLjk0djI0LjA2aC01LjE1di0yNUMyOC41NC4xOCAyNi42NSAwIDI1LjUxIDBoLS42MWMtMS4xNCAwLTMuMDIuMTgtMy4wMSAxLjY3djI1aC01LjE1di0yNUMxNi43Ni4xOCAxNC44NyAwIDEzLjczIDBoLS42MWMtMS4xNCAwLTMuMDIuMTgtMyAxLjY3bC0uMDEuOTR2MjQuMDZIMy43OGwtLjE1LjAxaC0uNzhjLTEuNDktLjAyLTEuNjUgMS44Ny0xLjY1IDMuMDJ2LjYybC4wMS4zM2MuMTQgMi43IDEuMTUgMi42OCAxLjYzIDIuNjhoNy4yM1Y1Ny40bC4wMS4xNXYuNzljLS4wMiAxLjUgMS44NiAxLjY2IDMgMS42NmguNjFsLjM0LS4wMmMyLjY5LS4xNCAyLjY3LTEuMTYgMi42Ny0xLjY0di0yNWg1LjE1djI1LjAxYy0uMDEgMS41IDEuODcgMS42NiAzLjAxIDEuNjZoLjYxbC4zNC0uMDJjMi42OS0uMTQgMi42Ny0xLjE2IDIuNjctMS42NHYtMjVoNS4xNXYyNC4wN2wuMDEuMTV2Ljc5Yy0uMDIgMS41IDEuODYgMS42NiAzIDEuNjZoLjYxbC4zMy0uMDJjMi43LS4xNCAyLjY3LTEuMTYgMi42Ny0xLjY0di0yNWg1LjE1djI1LjAxYy0uMDIgMS41IDEuODcgMS42NiAzIDEuNjZoLjYxbC4zNC0uMDJjMi42OS0uMTQgMi42Ny0xLjE2IDIuNjctMS42NHYtMjVoNy4yM2MxLjQ5LjAyIDEuNjYtMS44OCAxLjY2LTMuMDJ2LS42MmMwLTEuMTUtLjE3LTMuMDQtMS42Ni0zLjAyWiIgc3R5bGU9ImZpbGw6I2Y1MzMzZiIvPjxwYXRoIGQ9Ik0xNDMuMjkgNC40Yy0xNS44OSAwLTIyLjk4IDcuODYtMjIuOTggMjUuNDdzNy4zOCAyNS42MyAyMi41NyAyNS43NGguNzRjMTUuMjItLjA4IDIyLjYyLTguNSAyMi42Mi0yNS43NFMxNTkuMTYgNC40IDE0My4yOSA0LjRtLjA0IDQzLjY2aC0uMTJjLTkuMTIgMC0xMi42OC01LjEyLTEyLjY4LTE4LjI3czMuNDEtMTcuODQgMTIuNTgtMTcuODRoLjNjOS4xOCAwIDEyLjU5IDQuODMgMTIuNTkgMTcuODRzLTMuNTUgMTguMjctMTIuNjcgMTguMjdtLTYzLjg1IDMuNjVjMy4yMiAyLjUgNy42MSAzLjU2IDE0LjY2IDMuNTZoLjQ1YzcuMTEgMCAxMS41MS0xLjA2IDE0LjctMy41NiA0LjY0LTMuNTQgNS40Mi03LjcxIDUuNDItMTUuNzJWNy4yN2MuMDEtLjQyLjAyLS45NC0uNDQtMS40MXEtMS4xLTEuMTItNC44NS0xLjEyYy0zLjc1IDAtNC4wOC4zOC00LjgxIDEuMTItLjQ3LjQ3LS40NiAxLS40NSAxLjQyVjM3LjNjMCA1IDAgNi4wNC0yLjIxIDcuODctMi4wNCAxLjY3LTUuMTIgMS44OC03LjU3IDEuODhzLTUuNTMtLjIxLTcuNTctMS44OGMtMi4yLTEuODItMi4yLTIuODQtMi4yLTcuNzZWNy4yN2MwLS40Mi4wMS0uOTQtLjQ1LTEuNDJxLTEuMS0xLjEyLTQuODItMS4xMmMtMy43MiAwLTQuMS4zOC00LjgzIDEuMTItLjQ3LjQ3LS40NiAxLS40NSAxLjQyVjM2YzAgOCAuNzggMTIuMTcgNS40MiAxNS43MU0yMDUuOTMgNy43MmMtMi42My0xLjk2LTUuNzYtMi42NS0xMS45Ny0yLjY1aC0yMC40M2MtLjkzIDAtMS42OC43Ni0xLjY4IDEuNjh2NDYuNDljMCAuOTQuNzYgMS43IDEuNjggMS43aDIxLjQzYzUuODIgMCA5Ljg4LS4xOSAxMy4yNy0yLjc1IDMuNzktMi45NSA0LjU4LTcuNzggNC41OC0xMS4zMiAwLTQuNjctMS41Ni04LjM2LTQuMzktMTAuNGExNSAxNSAwIDAgMC00LjA3LTEuOTZsLS45My0uMzMuODktLjQzYzQuMTctMiA1LjctNC43OCA1LjY0LTEwLjI2LS4wNC0yLjU3LS42MS03LjI1LTQuMDItOS43OVptLTIzLjY4IDQuMzJoMTEuNDFjNS45MSAwIDYuMzggMy4wMSA2LjM4IDYuOTQgMCA0LjctMi4xNSA2LjctNy4xNyA2LjdoLTEwLjYyem0xMS4xOCAzNS43NmgtMTEuMTlWMzIuNzVoMTJjNi42NSAwIDcuOTkgMi45MSA3Ljk5IDcuNiAwIDYuMzItMi4zMSA3LjQ1LTguOCA3LjQ1IiBzdHlsZT0iZmlsbDojMDA1Y2I5Ii8+PC9zdmc+Cg==";
const mask = color;

export type UobLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
  /** "mono" draws the logo in one colour: `tint`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;
};

/** UOB wordmark, brand colour #0B3B8C. The colour logo is made for light backgrounds. */
export function UobLogo({ height = 24, variant = "color", tint = "currentColor", alt = "UOB", style, ...props }: UobLogoProps) {
  if (variant === "mono") {
    const m = `url("${mask}") center / contain no-repeat`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * 3.567), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={color}
      height={height}
      alt={alt}
      draggable={false}
      style={{ height, width: "auto", ...style }}
      {...props}
    />
  );
}

export default UobLogo;
