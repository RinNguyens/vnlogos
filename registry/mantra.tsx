// MANTRA logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im1hbnRyYS1nMCIgeDE9IjE4My41IiB4Mj0iLTQyLjgiIHkxPSItNjYuOCIgeTI9IjE1LjYiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmZjk3ZDciLz48c3RvcCBvZmZzZXQ9Ii4yIiBzdG9wLWNvbG9yPSIjZmY5N2Q2Ii8+PHN0b3Agb2Zmc2V0PSIuNCIgc3RvcC1jb2xvcj0iI2ZmOTZkOCIvPjxzdG9wIG9mZnNldD0iLjYiIHN0b3AtY29sb3I9IiNmY2E0YmQiLz48c3RvcCBvZmZzZXQ9Ii44IiBzdG9wLWNvbG9yPSIjZjhiNzk3Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZjhiYTkyIi8+PC9saW5lYXJHcmFkaWVudD48Y2xpcFBhdGggaWQ9Im1hbnRyYS1jIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSJ1cmwoI21hbnRyYS1nMCkiLz48ZyBjbGlwLXBhdGg9InVybCgjbWFudHJhLWMpIj48cGF0aCBmaWxsPSIjMzAyZTJkIiBkPSJNMTE2LjYgODcuNmMtNC42IDQuNS04LjMgOC40LTguMyA4LjUgMCAuNCAxNi41IDE2LjkgMTYuOCAxNi45LjIgMCA0LTMuOCA4LjctOC40bDguMy04LjMtOC41LTguNS04LjYtOC41ek01NC44IDEwNGMtNi4xIDYuMi04IDguNC03LjkgOC43LjIuMyAzOS42IDM4LjkgNDYgNDVhNDUuNSA0NS41IDAgMCAwIDY0LjMtLjFjNy44LTcuNSA0Ni00NSA0Ni00NS4xLjEtLjMtMTYtMTYuOC0xNi4zLTE2LjctLjIgMC0xMSAxMC41LTI0LjIgMjMuNC0yNS4zIDI0LjgtMjUuNSAyNS0yOS41IDI2LjYtNyAyLjctMTUuMyAxLjctMjEuMS0yLjdBMTAxNCAxMDE0IDAgMCAxIDg3IDExOUw2My4yIDk1LjhjLS4yIDAtNCAzLjctOC41IDguMiIvPjwvZz48L3N2Zz4K";

export type MantraLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** MANTRA, brand colour #FF97D6. */
export function MantraLogo({ size = 48, alt = "MANTRA", style, ...props }: MantraLogoProps) {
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

export default MantraLogo;
