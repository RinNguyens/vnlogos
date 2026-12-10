// Planfix logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bGluZWFyR3JhZGllbnQgaWQ9InBsYW5maXgtYSIgeDE9IjU0LjE4NCIgeDI9IjQ0My4zMTQiIHkxPSItNDYwLjc4MyIgeTI9IjUxLjk1NyIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCgxIDAgMCAtMSAwIDY0KSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3R5bGU9InN0b3AtY29sb3I6IzBlYjhjNSIvPjxzdG9wIG9mZnNldD0iMSIgc3R5bGU9InN0b3AtY29sb3I6I2I0ZTEzMyIvPjwvbGluZWFyR3JhZGllbnQ+PHBhdGggZD0iTTQzOC4zIDUxMC45IDI1Ni42IDQzMyA3NC45IDUxMC45Yy05IDMuMi0xOS0xLjUtMjIuMi0xMC41LS43LTEuOS0xLTMuOS0xLTUuOVYyNC42QzUxLjcgMTAuOSA2Mi42IDAgNzQuOSAwSDQzN2MxMi4zIDAgMjMuMiAxMC45IDIzLjIgMjQuNnY0NzBjMS4zIDEyLjItMTAuOSAyMC40LTIxLjkgMTYuMyIgc3R5bGU9ImZpbGw6dXJsKCNwbGFuZml4LWEpIi8+PHBhdGggZD0iTTM2OC42IDk1LjZIMTc2Yy0xMS45LS4yLTIxLjcgOS40LTIxLjkgMjEuM3YyMzkuN2MwIDEyLjEgOS44IDIxLjkgMjEuOSAyMS45czIxLjktOS44IDIxLjktMjEuOXYtODcuNGgxNzAuOGwtNjIuOC04Ni4xek0yODQgMjI1LjNoLTg2LjF2LTg2LjFIMjg0bC0zMS41IDQzLjd6IiBzdHlsZT0iZmlsbDojZmZmIi8+PGxpbmVhckdyYWRpZW50IGlkPSJwbGFuZml4LWIiIHgxPSI1NDYuMTc4IiB4Mj0iNDEuMDM4IiB5MT0iLTE0Ny41NzciIHkyPSItNDg2Ljg1OCIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCgxIDAgMCAtMSAwIDY0KSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iLjAxIiBzdHlsZT0ic3RvcC1jb2xvcjojM2ZiNTRhIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdHlsZT0ic3RvcC1jb2xvcjojMDBhYWNkIi8+PC9saW5lYXJHcmFkaWVudD48cGF0aCBkPSJNNDYwLjIgNDk0LjVWMTg0LjRsLTkxLjUtODguOC02Mi44IDg3LjQgNjIuOCA4Ni4xSDE5Ny45djg3LjRjLjIgMTEuOS05LjQgMjEuNy0yMS4zIDIxLjloLS42Yy02LjEtLjItMTEuOS0yLjYtMTYuNC02LjhsNzEgNzIuNCAyNC42LTEwLjlMNDM3IDUxMC45YzEyLjMgNC4xIDI0LjUtNC4xIDIzLjItMTYuNCIgc3R5bGU9Im9wYWNpdHk6LjQ1O2ZpbGw6dXJsKCNwbGFuZml4LWIpIi8+PC9zdmc+Cg==";

export type PlanfixLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Planfix, brand colour #0EB8C5. */
export function PlanfixLogo({ size = 48, alt = "Planfix", style, ...props }: PlanfixLogoProps) {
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

export default PlanfixLogo;
