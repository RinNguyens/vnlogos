// OVERTAKE logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im92ZXJ0YWtlLWcwIiB4MT0iMCIgeDI9IjAiIHkxPSIxLjgiIHkyPSIyNDcuOCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzAxMThmZSIvPjxzdG9wIG9mZnNldD0iLjIiIHN0b3AtY29sb3I9IiMwNDE4ZjQiLz48c3RvcCBvZmZzZXQ9Ii40IiBzdG9wLWNvbG9yPSIjMGExOWRmIi8+PHN0b3Agb2Zmc2V0PSIuNiIgc3RvcC1jb2xvcj0iIzEwMTljZCIvPjxzdG9wIG9mZnNldD0iLjgiIHN0b3AtY29sb3I9IiMxNzFhYjgiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxYTFhYWUiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI292ZXJ0YWtlLWcwKSIgZD0iTTAgMGgyNTB2MjUwSDB6Ii8+PHBhdGggZmlsbD0iI2Y1ZjZmYyIgZD0iTTkzLjQgNjMuMXEtMSAuNC0xMy40IDEwLjlhNjkgNjkgMCAwIDAtOC42IDcuOGMtLjYgMS0uNiA4NSAwIDg2LjNxLjMuOSAzLjkgMy45bDEwIDguNWMxLjQgMSAzLjMgMi43IDQuNSAzLjcgMS4xIDEgMi42IDIgMy4yIDIuM2wxLjEuNiAzMSAuMWMyMS42IDAgMzEuMyAwIDMyLS4yYTIyNyAyMjcgMCAwIDAgMjIuMS0xOC41bC41LS44VjEyNWMwLTQxLjMgMC00Mi43LS40LTQzLjQtLjYtMS0xLjktMi0xMC44LTkuNWwtNi4yLTUuMmMtMS44LTEuNS0zLjctMy00LjQtMy40bC0xLjMtLjZoLTMxLjJjLTI1LjUtLjEtMzEuNCAwLTMyIC4ybTEzIDcuMyAxMi4yIDQuOCAyLjggMUwxNTMgODguNWMyLjMuOSAzLjEgMS40IDMuNyAyLjUuNS43LjUgMi41LjUgNDYgMCA0OS40IDAgNDYuMy0xLjQgNDYuN2EyMzEgMjMxIDAgMCAxLTI0LjMtOWwtMzctMTQuNmMtMS4xLTEuMi0xLjEgMS4zLTEuMS00Ny4yVjY3LjVsLjYtLjZxLjctLjcgMS0uN2MuMyAwIDUuNCAyIDExLjMgNC4yIi8+PC9zdmc+Cg==";

export type OvertakeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** OVERTAKE, brand colour #0318F7. */
export function OvertakeLogo({ size = 48, alt = "OVERTAKE", style, ...props }: OvertakeLogoProps) {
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

export default OvertakeLogo;
