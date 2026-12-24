// Ultralytics logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0xMC4zNCAtMTAuMjEgNTMxLjE1IDQ1Ny4wNCI+PHRpdGxlPlVsdHJhbHl0aWNzPC90aXRsZT48cGF0aCBmaWxsPSJ1cmwoI3VsdHJhbHl0aWNzLWEpIiBkPSJtMjcwLjk1IDExOS45Ni0uMDYgNjEuMTFjLjIgODMuNC02Ny44NyAxNTEuNDYtMTUxLjAyIDE1MS4zNi0zMy4wMy0uMDUtNjMuMS0xMC4xLTg3LjQ2LTI3LjY3IDQzLjcxIDc4LjU2IDEyNy41NCAxMzEuNjIgMjIyLjg2IDEzMS42NyAxMzguNDctLjEyIDI1Mi45NC0xMTIuODQgMjU1LjEyLTI1MS4zOGwtLjAzLS41OGMuMTMtMy4xOSAwLTYyLjI2LjE2LTY0Ljg4QzUxMC4zNSA1My44NiA0NTYuNTktLjE1IDM5MC44NC4wMmMtNjYuMDYtLjEtMTIwLjEgNTMuNjQtMTE5Ljg5IDExOS45NCIvPjxwYXRoIGZpbGw9IiMwYjIzYTkiIGQ9Ik0xMTkuNzMgNjEuNUM1My43MSA2MS41IDAgMTE1LjIgMCAxODEuMmMwIDY1Ljk5IDUzLjcxIDExOS42OCAxMTkuNzMgMTE5LjY4czExOS43NC01My43IDExOS43NC0xMTkuNjhjMC02Ni01My43Mi0xMTkuNy0xMTkuNzQtMTE5LjciLz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InVsdHJhbHl0aWNzLWEiIHgxPSIxNDQuNDciIHgyPSI0MTguNTQiIHkxPSI0MzIuMzIiIHkyPSIxMjguNjEiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjMDlkYmYwIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMGIyM2E5Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PC9zdmc+Cg==";

export type UltralyticsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Ultralytics, brand colour #0B23A9. */
export function UltralyticsLogo({ size = 48, alt = "Ultralytics", style, ...props }: UltralyticsLogoProps) {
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

export default UltralyticsLogo;
