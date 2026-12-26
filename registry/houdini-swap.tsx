// Houdini Swap logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjEwMiAxMDIgMzA4IDMwOCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJob3VkaW5pLXN3YXAtYSIgeDE9IjI1NiIgeDI9IjI1NiIgeTE9IjEwMiIgeTI9IjQxMCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2MwOTBmZiIvPjxzdG9wIG9mZnNldD0iLjUiIHN0b3AtY29sb3I9IiM3YzU4ZGIiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMzMjFiYjIiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48Y2lyY2xlIGN4PSIyNTYiIGN5PSIyNTYiIHI9IjE1NCIgZmlsbD0idXJsKCNob3VkaW5pLXN3YXAtYSkiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjY1IDE2My4zYy43LTMgMy44LTMgNC44IDAgNS43IDE3LjkgMjQuMSA0MC41IDQ5LjcgNDQuMSAyLjUuNSAyLjUgMyAwIDMtMjYuNi0zLTQ4LjEtMi41LTU0LjggMTQuOS0yIDUuNi0zLjEgMTAuMi00LjYgMTUuMy0uNSAyLjEtMi42IDIuMS0zLjEgMC0xLTguMi0xLTE1LjMtMy0yMi41LTIuMS03LjctNi43LTkuMi0xNy41LTkuNy0yOS4xLTEuNi00NC41IDMuMS00NC41IDIwIDAgMjIuNSAxNS45IDQzIDkuNyA4MC44bC04LjcgMi4xYzcuNy0yOS43LTMxLjctNTAuMi0zMS43LTg2IDAtMzEuOCA0My41LTQ3LjEgODkuNi00Ni4xIDkuMiAwIDExLjgtNi4xIDE0LjEtMTUuOW0tMTUuOSAxOTQuNmMtLjggMy4xLTMuOSAzLjEtNC45IDAtNS42LTE3LjktMjQtNDAuNS00OS42LTQ0LTIuNi0uNi0yLjYtMy4xIDAtMy4xIDI2LjYgMy4xIDQ4LjEgMi41IDU0LjctMTQuOSAyLjEtNS42IDMuMS0xMC4yIDQuNy0xNS4zLjUtMi4xIDIuNS0yLjEgMyAwIDEgOC4yIDEgMTUuMyAzLjEgMjIuNSAyIDcuNyA2LjcgOS4yIDE3LjQgOS43IDI5LjIgMS42IDQ0LjUtMyA0NC41LTE5LjkgMC0yMi42LTE1LjgtNDMtOS43LTgwLjlsOC43LTIuMWMtNy43IDI5LjcgMzEuOCA1MC4yIDMxLjggODYgMCAzMS44LTQzLjYgNDcuMS04OS42IDQ2LjEtOS4yIDAtMTEuOCA2LjItMTQuMSAxNS45Ii8+PC9zdmc+Cg==";

export type HoudiniSwapLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Houdini Swap, brand colour #7C58DB. */
export function HoudiniSwapLogo({ size = 48, alt = "Houdini Swap", style, ...props }: HoudiniSwapLogoProps) {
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

export default HoudiniSwapLogo;
