// FIGHT logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmY0MDAxIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNOTggNjAuNHEtNC4zLjgtNC41IDQuN2wtLjMgMi41LS44IDQuMmE1OCA1OCAwIDAgMS0xLjMgN3EtLjIgMS4zLS42IDIuNWE0OCA0OCAwIDAgMC0yLjQgMTEuNmwtLjYgMy44LS43IDMuNmE4MiA4MiAwIDAgMC0yLjcgMTFjLS45IDUuNC0xLjUgNi43LTMuMyA3LjgtLjkuNC0xLjQuNC05LjQuMy04LjMtLjItOC42LS4yLTEwIC4zLTMgMS4yLTQuMiAyLjgtNC42IDUuOWwtLjYgMi42Yy0uOSAyLjQtLjMgNC41IDEuNCA1LjQuOS41IDEuMS41IDQgLjJsMy4xLS4yYTM4OTggMzg5OCAwIDAgMCA4Ni41LS4zcTItLjggMi41LTMuOGMuMi0xIC42LTIuNSAxLTMuM3ExLjktNC42LTEuMy02LjNjLTEtLjUtMS41LS41LTEzLjItLjUtMTMuNSAwLTEzIDAtMTMuOC0xLjgtMS0yLjIuNC04IDIuOC0xMC44IDEuOC0yLjIgMC0yIDI1LjUtMiAxNC43IDAgMjMuMiAwIDI0LjUuMiAyLjYuNCAzLjQuMiA0LjYtMXMzLTUuMyAzLTYuOHEwLS45LjItMS42YTUzIDUzIDAgMCAwIDIuNi0xMi4zbC44LTQuN2ExMDMgMTAzIDAgMCAxIDMuNC0xMi4xYzEtMi45LjgtMy44LS41LTUuM2wtMS0xaC00Ni4yYy0zNSAwLTQ2LjcgMC00OC4xLjJtLTQxLjEgODEuMmMtMi42LjgtNC40IDMuOC01IDcuOC0uNiA1LjcuNSA3LjMgNC44IDYuNmExMDAgMTAwIDAgMCAxIDE1LjQuMWMxLjkgMS4zIDIuNCA0LjMgMS40IDcuOGwtLjUgMi4zLS43IDNhNjggNjggMCAwIDAtMi43IDEyLjJjMCAuNy0uMyAyLS42IDIuOHEtMS41IDQgMS43IDUuMmMxLjQuNiAzNy44LjYgMzguNiAwcTItMS4xIDIuMi00Yy41LTQgMS02LjQgMi41LTExLjMuMy0uOC41LTIgLjYtMi41bDEuMy03LjhhMTcgMTcgMCAwIDEgMi4zLTdjMS0xLjcgMy4yLTEuOSAxNi43LTEuOGwxMSAuMSAxLS42Yy44LS42IDEuMi0xLjIgMi0yLjggMi42LTUuNCAyLjUtOS44LS4yLTEwLjNhMzk4OCAzOTg4IDAgMCAwLTkxLjguMiIvPjwvc3ZnPgo=";

export type FightTokenLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** FIGHT, brand colour #FF4001. */
export function FightTokenLogo({ size = 48, alt = "FIGHT", style, ...props }: FightTokenLogoProps) {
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

export default FightTokenLogo;
