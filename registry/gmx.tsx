// GMX logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjE2LjMgMTUuOCAyMTUgMjE1Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImdteC1nMCIgeDE9IjI1LjgiIHgyPSItODYuMiIgeTE9Ii0zMC43IiB5Mj0iMTAyLjgiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMwMGNkY2YiLz48c3RvcCBvZmZzZXQ9Ii4yIiBzdG9wLWNvbG9yPSIjMDdhNWVjIi8+PHN0b3Agb2Zmc2V0PSIuNCIgc3RvcC1jb2xvcj0iIzIwODRlYiIvPjxzdG9wIG9mZnNldD0iLjYiIHN0b3AtY29sb3I9IiMzYjU4ZWYiLz48c3RvcCBvZmZzZXQ9Ii44IiBzdG9wLWNvbG9yPSIjNTAxY2YyIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNTAwMGY3Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNnbXgtZzApIiBkPSJNMTIyLjUgNDYuM2E1MiA1MiAwIDAgMC00LjMgNmwtMi42IDMuNy0zIDQuNC00IDUuNy0xNC4xIDIwLjQtNS41IDgtNi4zIDktMyA0LjMtNC4zIDYuMy01LjYgOC4xLTMgNC4zLTIuNiAzLjktMi43IDMuOC00LjcgNi45LTIuNiAzLjctMi41IDMuNi0yLjUgMy42LTIgMi44LTIuMyAzLjQtMi41IDMuNy04LjEgMTEuNy01LjcgOC4yLTIuMiAzLjItMi4yIDMuMS0zIDQuNGMtNS4yIDcuNC01LjMgNy42LTQuNiA4LjMuNi42IDE0OS4yLjYgMTQ5LjYgMCAuNC0uMy4yLS42LTMuMi01LjZsLTMtNC4yLTUuMS03LjUtMy00LjMtMi41LTMuNy0yLjUtMy41LTcuNy0xMS4yLTIuOS00LjMtOC0xMS42LTItM2MtLjktMS40LTEuNi0xLjItMy4xIDFsLTUuNiA4LjItMi43IDMuOC0zIDQuMy02LjQgOS4zLTEuOSAyLjhjLTEgMS41LS43IDEuNC0xMS40IDEuNC05LjcgMC05LjggMC05LjktLjZxMC0uNi43LTEuNGExNzUgMTc1IDAgMCAwIDcuMS0xMC4zbDYuMS04LjggNS4xLTcuMyA4LjQtMTIuMiA4LTExLjUgNS4xLTcuNWMyLjEtMyAyLjYtMyA0LjcgMGwyLjQgMy41IDIuNSAzLjUgMi40IDMuNiAyLjkgNC4xIDIuNCAzLjYgNS41IDcuOCA0IDYgNC4zIDYuMiAzLjggNS41IDMuNiA1LjEgOS43IDE0IDIuNiAzLjkgMTQuMyAyMC41LjguOGgyMC45bDIxLjMtLjFjLjQtLjIuNS0xLjcuMS0ybC0xLjMtMS43LTIuMy0zLjQtNC40LTYuMy0yLjUtMy43LTcuMy0xMC42LTQtNS43LTMuNi01LjItMTItMTcuNC0yLjItMy4yLTIuNy0zLjktMi40LTMuNS0xMC0xNC40LTcuNC0xMC44LTUuMy03LjctMi41LTMuNi0zLjItNC42LTMuNS01LjItMy00LjItMi41LTMuNi0yLTMtMy40LTQuOS00LjQtNi41LTQuMi02LTUuOC04LjUtMi4xLTNjLTIuNS0zLjYtMy4yLTQtNC41LTIuMiIvPjwvc3ZnPgo=";

export type GmxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** GMX, brand colour #1296EC. */
export function GmxLogo({ size = 48, alt = "GMX", style, ...props }: GmxLogoProps) {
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

export default GmxLogo;
