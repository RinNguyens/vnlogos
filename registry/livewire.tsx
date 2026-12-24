// Livewire logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjQ4IC0wLjQ4IDI0LjQgMjAuMTQiPjx0aXRsZT5MaXZld2lyZTwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmNGQ5MiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMjIuMjUgMTcuNzJjLS40My42NS0uNzYgMS40Ni0xLjY1IDEuNDYtMS40OCAwLTEuNTYtMi4zLTMuMDUtMi4zcy0xLjQgMi4zLTIuOSAyLjNjLTEuNDggMC0xLjU2LTIuMy0zLjA1LTIuMy0xLjUgMC0xLjQxIDIuMy0yLjkgMi4zcy0xLjU3LTIuMy0zLjA2LTIuM2MtMS40OCAwLTEuNCAyLjMtMi44OSAyLjMtLjQ3IDAtLjgtLjIyLTEuMDctLjUzQTEyLjcgMTIuNyAwIDAgMSAwIDEyLjNDMCA1LjUgNS4yNSAwIDExLjcyIDBzMTEuNzMgNS41IDExLjczIDEyLjNjMCAxLjk0LS40MyAzLjc4LTEuMiA1LjQyIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMC43NyAxNC4zMmMzLjczIDAgNS4zLTIuMjMgNS4zLTUuMzggMC0zLjE2LTIuMzctNi4wNi01LjMtNi4wNi0yLjk0IDAtNS4zMiAyLjktNS4zMiA2LjA2czEuNTggNS4zOCA1LjMyIDUuMzgiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGZpbGw9IiMxNDFiMmEiIGQ9Ik05LjU0IDkuODRjMS4yIDAgMi4xNy0xLjA4IDIuMTctMi40cy0uOTctMi40LTIuMTctMi40LTIuMTcgMS4wOC0yLjE3IDIuNC45NyAyLjQgMi4xNyAyLjQiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNOS4xOCA4Yy42IDAgMS4wOC0uNSAxLjA4LTEuMTFzLS40OC0xLjExLTEuMDgtMS4xMS0xLjEuNS0xLjEgMS4xYzAgLjYyLjUgMS4xMSAxLjEgMS4xMSIvPjwvc3ZnPgo=";

export type LivewireLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Livewire, brand colour #FF4D92. */
export function LivewireLogo({ size = 48, alt = "Livewire", style, ...props }: LivewireLogoProps) {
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

export default LivewireLogo;
