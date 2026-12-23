// Grass logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjYWNmNjAxIiBkPSJNMTgyLjggNTAuMmExMyAxMyAwIDAgMC0xMSAxMi42YzAgMy41IDAgMy42IDIuOCAyLjVhNzcgNzcgMCAwIDEgMjAtMy43bDMuNS0uMnYtMS4xYy0uMS0xLjctMS42LTQuNS0zLjMtNi4yLTMtMy03LjgtNC42LTEyLTRtLTE3LjMgMTNhMjYuNSAyNi41IDAgMCAwLTIzLjMgMjNjLS40IDMuMi0uMSAzLjUgMS4yIDEuN2E4OCA4OCAwIDAgMSAyMy0xOWMyLjYtMS4zIDIuNy0xLjUgMi40LTQuMy0uMi0xLjctLjItMS43LTMuMy0xLjNtMjguNC44Yy0zLjguMy05IDEtMTIuMyAxLjktMy42LjktOC4xIDIuNC04LjMgMi44czEuMyAyLjMgMi44IDMuN2ExMy44IDEzLjggMCAwIDAgMjEtNGMuNy0xLjIgMS41LTQuMSAxLjMtNC41LS4yLS4yLS4yLS4yLTQuNS4xbS0yNy44IDcuOGE3MyA3MyAwIDAgMC0yMS43IDE5bC0yLjQgMi44djQxLjVjMCAzOC41IDAgNDEuNC40IDQxLjZsMi45LS4yYTI3IDI3IDAgMCAwIDIyLjYtMTguNmwuNy0yLjMuMS00Mi40YzAtMzQuMSAwLTQyLjQtLjItNDIuNHpNMTEyIDg4LjdjLS4yLjItLjIgNTIgMCA1Mi4xLjQuMy45LS43IDcuMi0xM2EzNjAgMzYwIDAgMCAxIDE0LTI1LjNjMS40LTIuMyAxLjQtMi4yLS4xLTQuMmEyNyAyNyAwIDAgMC0yMS05LjZtMjMuNSAxNC43Yy0xLjIgMS41LTcgMTItMTMuOSAyNS4yTDExNCAxNDNsLTIuMyA0IC4xIDE1LjNjLjIgMTYuMy4yIDE2LjMgMS41IDIwYTI3IDI3IDAgMCAwIDI1IDE3LjZjLjYtLjIuNy04NS45IDAtODkuNS0uMy0yLjMtMS4yLTUuMi0xLjktNi42LS41LTEtLjUtMS0xLS40bS0zMS40IDguMWEyNyAyNyAwIDAgMC0yMS41IDE5LjFsLS42IDItLjEgMjMuMmMwIDE3LjQgMCAyMy4yLjIgMjMuMi40IDAgMi40LTEuNSA0LjgtMy41YTk4IDk4IDAgMCAwIDE5LjUtMjQuMmwyLjItMy42di0xOC4xbC0uMS0xOC4yaC0xLjd6bTEuNiA0NS42Yy03LjIgMTEtMTUgMTkuMy0yMi41IDI0LjNsLTEuMyAxdjkuMmgyYzkuNS0uNSAxOS03IDIyLjctMTUuOCAxLjctNCAxLjgtNC45IDItMTQuMSAwLTQuOCAwLTguNC0uMi04LjR6TTczIDE1NS40YTI2IDI2IDAgMCAwLTIxLjEgMjFjLS42IDMuMi0uNSAxMi41IDAgMTIuOGE1NiA1NiAwIDAgMCAyNS03Yy4yLS4yLjYtMS41LjktMi44LjQtMi4yLjUtMy4zLjQtMTMuM3YtMTFoLTEuOGMtMSAwLTIuNSAwLTMuNC4zbS0xLjEgMzJhNjQgNjQgMCAwIDEtMTguNyA0LjNsLTEuNi4ydjRjLS4xIDQuNi0uMyA0LjMgMyAzLjkgNy45LTEgMTUtNSAxOS4yLTExLjIgMS45LTIuNyAxLjktMi43LTEuOS0xLjIiLz48L3N2Zz4K";

export type GrassLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Grass, brand colour #ACF601. */
export function GrassLogo({ size = 48, alt = "Grass", style, ...props }: GrassLogoProps) {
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

export default GrassLogo;
