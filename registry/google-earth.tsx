// Google Earth logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOTIgMTkyIj48dGl0bGU+R29vZ2xlIEVhcnRoPC90aXRsZT48cGF0aCBmaWxsPSJub25lIiBkPSJNMCAwaDE5MnYxOTJIMHoiLz48cGF0aCBmaWxsPSIjMjU1ZmRiIiBkPSJNNjguNyAxMTQuM2MtMzAtMzkuNy02MC44LTkuNS01Mi44IDE4LjJhODggODggMCAwIDAgMTU0IDExLjNjLTIzLjIgMjEuNy02NS4zIDE4LTEwMS4yLTI5LjUiLz48cGF0aCBmaWxsPSIjNDI4NWY0IiBkPSJNOTUuNSA4N0M1NC4zIDI0LjQgOCA1Ny44IDggOTZxLjIgMTkuOCA4IDM2LjdjLTUuNS0yNiAyNC4zLTQ1LjkgNTItOC43IDQwLjMgNTQgNzkuOCA0NC41IDEwMS45IDIwYTg5IDg5IDAgMCAwIDEzLjQtMzYuMnYuMmMtOS41IDI5LjQtNTEuNCAzNC4yLTg3LjgtMjEiLz48cGF0aCBmaWxsPSIjOTFiZmZmIiBkPSJNMTIzLjggNTlDOTMuMiA4LjUgNTQuMyAxMyAyOCA0MEE4OCA4OCAwIDAgMCA4IDk2YzIuOC0zNyA0Ny41LTYyLjcgODggMCAzNiA1NS45IDgwLjkgNDEuMyA4Ny4yIDEyLjF2LS4zcTEtNS45LjgtMTJWOTJjLTE1LjcgMTEuMS0zNi4yIDYuOC02MC4yLTMyLjkiLz48cGF0aCBmaWxsPSIjYzRlMWZmIiBkPSJNMTI0IDY4YzI4IDQ1LjEgNTIuMyAzMy42IDYwIDI0YTg3IDg3IDAgMCAwLTMuMy0yMGMtMTMgLjMtMTYtMS45LTI4LjktMjEuNUMxMzIuMSAyMC40IDEwNy4zIDAgNjQgMTRhODggODggMCAwIDAtMzYgMjZjMjkuOC0yNy4zIDY2LjMtMjAgOTYgMjcuOSIvPjxwYXRoIGZpbGw9IiNmNWY1ZjUiIGQ9Ik0xNDkuOCA1NC40QzE2Mi43IDc0IDE3MC41IDc1IDE4MC44IDcyQTg4IDg4IDAgMCAwIDY0IDE0YzM4LjctMTIuMiA2Ni4xIDEwLjIgODUuOCA0MC40Ii8+PHBhdGggZmlsbD0iIzIxMjEyMSIgZmlsbC1vcGFjaXR5PSIuMSIgZD0iTTk2IDE4MS44QTg3LjUgODcuNSAwIDAgMCAxODQgOTZ2MUE4OCA4OCAwIDAgMSA4IDk3di0xYTg3LjUgODcuNSAwIDAgMCA4OCA4NS44Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIuMiIgZD0iTTk2IDEwLjJBODcuNSA4Ny41IDAgMCAxIDE4NCA5NnYtMWMwLTQ4LTM5LjQtODctODgtODdTOCA0NyA4IDk1djFhODcuNSA4Ny41IDAgMCAxIDg4LTg1LjgiLz48cmFkaWFsR3JhZGllbnQgaWQ9Imdvb2dsZS1lYXJ0aC1hIiBjeD0iMzQuNiIgY3k9IjIwNi40IiByPSIxNzQuOCIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCgxIDAgMCAtMSAwIDI0MSkiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0eWxlPSJzdG9wLWNvbG9yOiNmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0eWxlPSJzdG9wLWNvbG9yOiNmZmY7c3RvcC1vcGFjaXR5OjAiLz48L3JhZGlhbEdyYWRpZW50PjxjaXJjbGUgY3g9Ijk2IiBjeT0iOTYiIHI9Ijg4IiBmaWxsPSJ1cmwoI2dvb2dsZS1lYXJ0aC1hKSIgZmlsbC1vcGFjaXR5PSIuMSIvPjwvc3ZnPgo=";

export type GoogleEarthLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Google Earth. */
export function GoogleEarthLogo({ size = 48, alt = "Google Earth", style, ...props }: GoogleEarthLogoProps) {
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

export default GoogleEarthLogo;
