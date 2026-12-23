// STBL logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InN0YmwtZzAiIHgxPSIwIiB4Mj0iMCIgeTE9IjQ5LjMiIHkyPSIyMDAuMiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2Q2YjFmZCIvPjxzdG9wIG9mZnNldD0iLjIiIHN0b3AtY29sb3I9IiNkMmFkZmMiLz48c3RvcCBvZmZzZXQ9Ii40IiBzdG9wLWNvbG9yPSIjYzhhMGY2Ii8+PHN0b3Agb2Zmc2V0PSIuNiIgc3RvcC1jb2xvcj0iI2JlOTRlZCIvPjxzdG9wIG9mZnNldD0iLjgiIHN0b3AtY29sb3I9IiNiNDg4ZTciLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNhYjdjZTAiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSIjMTcxNzE3IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSJ1cmwoI3N0YmwtZzApIiBkPSJNNzggNjguMWE4NjEgODYxIDAgMCAwLTIxLjMgMjEuN2MtMS44IDIuNy0xLjcuOC0xLjcgMzUuMXYzMC44bC42IDIuMmExNCAxNCAwIDAgMCA5LjQgOS43YzEuNC41IDEuNC41IDM4LjUuNyAzMy44IDAgMzcuMS4xIDM3LjIuNWE3NTIgNzUyIDAgMCAxLTI4LjUgMjguOGMtMy43IDMuNi00LjIgNC4yLTQgNC41czIuNi40IDIxLjYuNGgyMS4zbDUuMi01LjJhOTY0IDk2NCAwIDAgMCAzNy0zNy40YzEuOC0zIDEuNy0xLjIgMS43LTM1LjEgMC0zMCAwLTMwLjYtLjUtMzIuNWExNSAxNSAwIDAgMC05LjctMTAuMWwtMS40LS42aC0zN2MtMzEuMi0uMS0zNi45LS4yLTM3LS40LS4xLS40IDQuNS01IDI2LjctMjcgNC4zLTQuMyA2LTYgNS44LTYuMy0uMS0uNC0yLS40LTIxLjgtLjRIOTguNXptMjkgMTYuNmMuMS40LjIgNy40LjIgMTUuNnEwIDE0LjkuMyAxNS4xYy4zLjMgOC41LjMgNDMuMy4zIDM5LjMgMCA0MyAwIDQzLjEuNS4xLjMtMS4yIDEuNy00LjggNS4zbC0zNi40IDM2Yy03LjggNy43LTkuMiA5LTkuNiA4LjgtLjMtLjMtLjMtMi40LS4zLTE2IDAtMTQuNyAwLTE1LjUtLjUtMTUuOXMtMy43LS40LTQzLjItLjRjLTI2LjUgMC00Mi44IDAtNDMtLjItLjMtLjQtLjQtLjMgMTUuNS0xNmwyNC42LTI0LjJhMjE5IDIxOSAwIDAgMSAxMC4zLTkuOHEuMyAwIC41LjkiLz48L3N2Zz4K";

export type StblLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** STBL, brand colour #171717. */
export function StblLogo({ size = 48, alt = "STBL", style, ...props }: StblLogoProps) {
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

export default StblLogo;
