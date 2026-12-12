// UOB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMTQgNjAiPjxwYXRoIGQ9Ik01OS4yOSAyNi42OGMtLjMyIDAtLjYyLS4wMS0uOTMtLjAxaC02LjI5di0yNUM1Mi4wOS4xOCA1MC4yIDAgNDkuMDYgMGgtLjYxYy0xLjE0IDAtMy4wMi4xOC0zIDEuNjd2MjVINDAuM3YtMjVDNDAuMzIuMTggMzguNDMgMCAzNy4yOSAwaC0uNjFjLTEuMTQgMC0zLjAyLjE4LTMgMS42NyAwIC4zMi0uMDEuNjItLjAxLjk0djI0LjA2aC01LjE1di0yNUMyOC41NC4xOCAyNi42NSAwIDI1LjUxIDBoLS42MWMtMS4xNCAwLTMuMDIuMTgtMy4wMSAxLjY3djI1aC01LjE1di0yNUMxNi43Ni4xOCAxNC44NyAwIDEzLjczIDBoLS42MWMtMS4xNCAwLTMuMDIuMTgtMyAxLjY3IDAgLjMyLS4wMS42Mi0uMDEuOTR2MjQuMDZIMy43OHMtLjA3IDAtLjE1LjAxaC0uNzhjLTEuNDktLjAyLTEuNjUgMS44Ny0xLjY1IDMuMDJ2LjYyYzAgLjExIDAgLjIuMDEuMzMuMTQgMi43IDEuMTUgMi42OCAxLjYzIDIuNjhoNy4yM1Y1Ny40czAgLjA3LjAxLjE1di43OWMtLjAyIDEuNSAxLjg2IDEuNjYgMyAxLjY2aC42MWMuMTEgMCAuMjEgMCAuMzQtLjAyIDIuNjktLjE0IDIuNjctMS4xNiAyLjY3LTEuNjR2LTI1aDUuMTV2MjUuMDFjLS4wMSAxLjUgMS44NyAxLjY2IDMuMDEgMS42NmguNjFjLjExIDAgLjIgMCAuMzQtLjAyIDIuNjktLjE0IDIuNjctMS4xNiAyLjY3LTEuNjR2LTI1aDUuMTV2MjQuMDdzMCAuMDcuMDEuMTV2Ljc5Yy0uMDIgMS41IDEuODYgMS42NiAzIDEuNjZoLjYxYy4xMSAwIC4yIDAgLjMzLS4wMiAyLjctLjE0IDIuNjctMS4xNiAyLjY3LTEuNjR2LTI1aDUuMTV2MjUuMDFjLS4wMiAxLjUgMS44NyAxLjY2IDMgMS42NmguNjFjLjExIDAgLjIgMCAuMzQtLjAyIDIuNjktLjE0IDIuNjctMS4xNiAyLjY3LTEuNjR2LTI1aDcuMjNjMS40OS4wMiAxLjY2LTEuODggMS42Ni0zLjAydi0uNjJjMC0xLjE1LS4xNy0zLjA0LTEuNjYtMy4wMloiIHN0eWxlPSJmaWxsOiNmNTMzM2YiLz48cGF0aCBkPSJNMTQzLjI5IDQuNGMtMTUuODkgMC0yMi45OCA3Ljg2LTIyLjk4IDI1LjQ3czcuMzggMjUuNjMgMjIuNTcgMjUuNzRoLjc0YzE1LjIyLS4wOCAyMi42Mi04LjUgMjIuNjItMjUuNzRTMTU5LjE2IDQuNCAxNDMuMjkgNC40bS4wNCA0My42NmgtLjEyYy05LjEyIDAtMTIuNjgtNS4xMi0xMi42OC0xOC4yN3MzLjQxLTE3Ljg0IDEyLjU4LTE3Ljg0aC4zYzkuMTggMCAxMi41OSA0LjgzIDEyLjU5IDE3Ljg0cy0zLjU1IDE4LjI3LTEyLjY3IDE4LjI3bS02My44NSAzLjY1YzMuMjIgMi41IDcuNjEgMy41NiAxNC42NiAzLjU2aC40NWM3LjExIDAgMTEuNTEtMS4wNiAxNC43LTMuNTYgNC42NC0zLjU0IDUuNDItNy43MSA1LjQyLTE1LjcyVjcuMjdjLjAxLS40Mi4wMi0uOTQtLjQ0LTEuNDEtLjczLS43NC0yLjM2LTEuMTItNC44NS0xLjEycy00LjA4LjM4LTQuODEgMS4xMmMtLjQ3LjQ3LS40NiAxLS40NSAxLjQyVjM3LjNjMCA1IDAgNi4wNC0yLjIxIDcuODctMi4wNCAxLjY3LTUuMTIgMS44OC03LjU3IDEuODhzLTUuNTMtLjIxLTcuNTctMS44OGMtMi4yLTEuODItMi4yLTIuODQtMi4yLTcuNzZWNy4yN2MwLS40Mi4wMS0uOTQtLjQ1LTEuNDItLjczLS43NC0yLjM1LTEuMTItNC44Mi0xLjEycy00LjEuMzgtNC44MyAxLjEyYy0uNDcuNDctLjQ2IDEtLjQ1IDEuNDJWMzZjMCA4IC43OCAxMi4xNyA1LjQyIDE1LjcxTTIwNS45MyA3LjcyYy0yLjYzLTEuOTYtNS43Ni0yLjY1LTExLjk3LTIuNjVoLTIwLjQzYy0uOTMgMC0xLjY4Ljc2LTEuNjggMS42OHY0Ni40OWMwIC45NC43NiAxLjcgMS42OCAxLjdoMjEuNDNjNS44MiAwIDkuODgtLjE5IDEzLjI3LTIuNzUgMy43OS0yLjk1IDQuNTgtNy43OCA0LjU4LTExLjMyIDAtNC42Ny0xLjU2LTguMzYtNC4zOS0xMC40LTEuMjMtLjkyLTIuNjgtMS40Ny00LjA3LTEuOTZsLS45My0uMzMuODktLjQzYzQuMTctMiA1LjctNC43OCA1LjY0LTEwLjI2LS4wNC0yLjU3LS42MS03LjI1LTQuMDItOS43OVptLTIzLjY4IDQuMzJoMTEuNDFjNS45MSAwIDYuMzggMy4wMSA2LjM4IDYuOTQgMCA0LjctMi4xNSA2LjctNy4xNyA2LjdoLTEwLjYyem0xMS4xOCAzNS43NmgtMTEuMTlWMzIuNzVoMTJjNi42NSAwIDcuOTkgMi45MSA3Ljk5IDcuNiAwIDYuMzItMi4zMSA3LjQ1LTguOCA3LjQ1IiBzdHlsZT0iZmlsbDojMDA1Y2I5Ii8+PC9zdmc+Cg==";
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
