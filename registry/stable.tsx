// Stable logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InN0YWJsZS1nMCIgeDE9IjYuMyIgeDI9Ii00MS4yIiB5MT0iLTM1LjciIHkyPSIyMzMuNyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzAxMWYxZSIvPjxzdG9wIG9mZnNldD0iLjIiIHN0b3AtY29sb3I9IiMwMTIwMWUiLz48c3RvcCBvZmZzZXQ9Ii40IiBzdG9wLWNvbG9yPSIjMDEyMjFkIi8+PHN0b3Agb2Zmc2V0PSIuNiIgc3RvcC1jb2xvcj0iIzAxMjMxYyIvPjxzdG9wIG9mZnNldD0iLjgiIHN0b3AtY29sb3I9IiMwMTI3MWQiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwNDNlMmYiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI3N0YWJsZS1nMCkiIGQ9Ik0wIDBoMjUwdjI1MEgweiIvPjxwYXRoIGZpbGw9IiNlOGZiZjciIGQ9Ik0xMTkuNjIgMjcuNTJjLTI3LjUgMS40LTUzLjYyIDE0LjktNzEuMDQgMzYuNzMtMjUuOTMgMzIuNDctMjguMjggNzguNDUtNS43NSAxMTMuNDMgMS42MiAyLjU0IDEuNzcgMi42MiAzLjI5IDEuNzVsNTMuNzYtMzEuMDUgMTguNjItMTAuNzZjMi44My0xLjYyIDYuOTMtNC4wMiA5LjEyLTUuMzIgMTUuOTgtOS41MyAyNC44My0xMS43NSAzNC41LTguNjMgOS4wOCAyLjkgMTQuOTMgOS45NSAxNy4yOCAyMC44My44IDMuNjIuNjggMTEuOTctLjI1IDE1Ljg4LTUuMTIgMjItMjUuNjUgMzcuNzctNTMuNjUgNDEuMy05IDEuMTItMjQuMi4xNy0zMi44Mi0yLjA4YTUgNSAwIDAgMC0xLjY4LS4yMmMtLjQyLjI0LS4zMiAxNi43NC4xIDE3LjA5LjUyLjQ2IDYuODUgMi40NiAxMC43NSAzLjQxIDQ2LjU4IDExLjM3IDk0LjY1LTEzLjEzIDExMy4zNS01Ny43NiAxMS40NS0yNy4zIDkuNTMtNTkuMzItNS4wOC04NS0yLTMuNTItNC41Mi03LjM1LTQuOTctNy41Mi0uMTctLjA4LTMuNCAxLjY3LTcuMTcgMy44NS02LjQgMy43Mi0zNC40MyAxOS45My02NS43MyAzOC0yNS4wNSAxNC40Ny0yOS45NSAxNi41LTM4LjQgMTUuNzctMTIuMzUtMS4wNS0yMS4wNy05LjQyLTIzLjUtMjIuNS0uNjgtMy42NS0uNjItMTAuNzcuMS0xNC40Qzc0LjY3IDY5LjI3IDk0IDUzLjAyIDEyMCA0OC42NWMxMS4xOC0xLjkgMjUuMTgtMS4zOCAzNi44NSAxLjM1IDEuMTMuMjUgMi4xLjM4IDIuMjMuMjcuMS0uMS4xNS0zLjg3LjEyLTguNDJsLS4wOC04LjIzLS45NC0uNDVjLTEuOC0uODUtOS4zMy0yLjk1LTEzLjU2LTMuNzlhODkgODkgMCAwIDAtMTQuOTctMS44OGMtNC45Mi0uMjUtNC42Mi0uMjUtMTAuMDMuMDIiLz48L3N2Zz4K";

export type StableLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Stable, brand colour #01211E. */
export function StableLogo({ size = 48, alt = "Stable", style, ...props }: StableLogoProps) {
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

export default StableLogo;
