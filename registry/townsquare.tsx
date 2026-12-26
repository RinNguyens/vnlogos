// TownSquare logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA5MCA5MCI+PHBhdGggZmlsbD0idXJsKCN0b3duc3F1YXJlLXBhaW50MF9yYWRpYWxfNDIzN18xMTM5NDUpIiBkPSJNNDUgOTBhNDUgNDUgMCAxIDAgMC05MCA0NSA0NSAwIDAgMCAwIDkwIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTMxLjUyIDIxLjM5YzAtLjkzLjMtMS4yOCAxLjIxLTEuNHE0LjYtLjY3IDkuMTYtMS40OGMuOC0uMTMgMS4wNS4wOCAxLjA0LjlxLS4wMyA0LjU5IDAgOS4xOSAwIDEuNjIgMS41NyAxLjYyaDEwLjk2YzEuMTYgMCAxLjE4LjA0IDEuMTggMS4ycS0uMDEgMy42OC4wMiA3LjM0YzAgLjc0LS4yNi45Ny0uOTguOTctMy45Mi0uMDItNy44NCAwLTExLjc2LS4wMi0uNjQgMC0xIC4xNS0xIC44OGwuMSAxNC42N2MwIC42Ny4xNCAxLjM1LjI4IDIuMDEuNjcgMy4wNyAyLjMgNC40MiA1LjQzIDQuNTJxMy42Mi4xMSA3LjA2LTEuMDFjLjYtLjIuOTItLjEyIDEuMDQuNTdxLjYyIDMuNjYgMS4zIDcuMzFjLjEuNTQtLjA0LjgyLS41NSAxLjAxLTUuMjggMi0xMC43IDIuNDQtMTYuMTUgMS4wNy01LjMxLTEuMzMtOC4zOC00Ljk1LTkuMy0xMC4zMXEtLjUxLTMuMDYtLjU2LTYuMTVjLS4xNy0xMSAuMDMtMjEuODItLjA1LTMyLjkiLz48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9InRvd25zcXVhcmUtcGFpbnQwX3JhZGlhbF80MjM3XzExMzk0NSIgY3g9IjAiIGN5PSIwIiByPSIxIiBncmFkaWVudFRyYW5zZm9ybT0icm90YXRlKDIxNy41OSA0Ny45NiAyMi43NilzY2FsZSg4MC40NjkpIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIuMTQiIHN0b3AtY29sb3I9IiM5ODc3ZmYiLz48c3RvcCBvZmZzZXQ9Ii41MyIgc3RvcC1jb2xvcj0iI2E4NThmZiIvPjwvcmFkaWFsR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPgo=";

export type TownsquareLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** TownSquare, brand colour #A858FF. */
export function TownsquareLogo({ size = 48, alt = "TownSquare", style, ...props }: TownsquareLogoProps) {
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

export default TownsquareLogo;
