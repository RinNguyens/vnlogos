// Bedrock logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjE1Ljc1IDEzLjc1IDIxNy41IDIxNy41Ij48ZyBmaWxsPSJub25lIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNi43NiAxNS4wMylzY2FsZSg1LjM3MzQ1KSI+PHBhdGggZmlsbD0idXJsKCNiZWRyb2NrLXBhaW50MF9saW5lYXJfOTE2M18zMDM2MjEpIiBkPSJNMy41IDI0LjEzIDAgMjkuM2wuMjMgMS45MSA0LjU1IDMuNTVTOS43IDM4LjYyIDEyLjM3IDM5Yy44OC4xMiA5LjIyLTYuMzIgMTQuNzYtOS4yIDQuNS0yLjMzIDcuMTItMy4yMiA3LjEyLTMuMjJMNDAgMjcuNyAyOS4wMyAxNy4zM3MtNy45IDQuODMtOS44IDYuOC02Ljg4IDUuNS02Ljg4IDUuNUw2Ljk3IDI4eiIvPjxwYXRoIGZpbGw9InVybCgjYmVkcm9jay1wYWludDFfbGluZWFyXzkxNjNfMzAzNjIxKSIgZD0ibTcuMzcgMTQuNzUtMy4zIDQuODcgMy4yIDMuNzMgNC45MiAxLjUxIDguMDctNi43N0wyNSAxNS4zOGwzLjMyLTEuNDgtNS4wNi00LjFzLTYuMzIuNC04LjYyIDMuMjJjMCAwLTQuNDIgNC4yNC01LjEzIDMuN3oiLz48cGF0aCBmaWxsPSJ1cmwoI2JlZHJvY2stcGFpbnQyX2xpbmVhcl85MTYzXzMwMzYyMSkiIGQ9Im0xNS4zMiAxLTcuNDYgOS45OHMxLjM3IDIuMDQgMi4xNCAxLjYxYy44Ni0uNDggNC4wMi0zLjc0IDUuNDMtNC40IDIuODMtMS4zMyAxLjU3LS45MyA0LjgzLTEuNzdsMi4zLjR6Ii8+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZWRyb2NrLXBhaW50MF9saW5lYXJfOTE2M18zMDM2MjEiIHgxPSI0MCIgeDI9IjEwLjc5IiB5MT0iNDQuNTIiIHkyPSItMi41OCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iLjMzIiBzdG9wLWNvbG9yPSIjM2ZiMGZmIi8+PHN0b3Agb2Zmc2V0PSIuNzIiIHN0b3AtY29sb3I9IiM5MjM2ZWEiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmMjlhNmIiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYmVkcm9jay1wYWludDFfbGluZWFyXzkxNjNfMzAzNjIxIiB4MT0iNDAiIHgyPSIxMC43OSIgeTE9IjQ0LjUyIiB5Mj0iLTIuNTgiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9Ii4zMyIgc3RvcC1jb2xvcj0iIzNmYjBmZiIvPjxzdG9wIG9mZnNldD0iLjcyIiBzdG9wLWNvbG9yPSIjOTIzNmVhIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZjI5YTZiIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImJlZHJvY2stcGFpbnQyX2xpbmVhcl85MTYzXzMwMzYyMSIgeDE9IjQwIiB4Mj0iMTAuNzkiIHkxPSI0NC41MiIgeTI9Ii0yLjU4IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIuMzMiIHN0b3AtY29sb3I9IiMzZmIwZmYiLz48c3RvcCBvZmZzZXQ9Ii43MiIgc3RvcC1jb2xvcj0iIzkyMzZlYSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2YyOWE2YiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvZz48L3N2Zz4K";

export type BedrockLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Bedrock, brand colour #598AF8. */
export function BedrockLogo({ size = 48, alt = "Bedrock", style, ...props }: BedrockLogoProps) {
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

export default BedrockLogo;
