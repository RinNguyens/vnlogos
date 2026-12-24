// Kraken logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjE1IC0wLjM2IDE4LjMxIDE0LjcyIj48dGl0bGU+S3Jha2VuPC90aXRsZT48cGF0aCBmaWxsPSIjNzEzMmY1IiBkPSJNOSAwQTguODUgOC44NSAwIDAgMCAuMiA4LjkxdjMuODJjMCAuNy41NiAxLjI3IDEuMjUgMS4yNy43IDAgMS4yNi0uNTcgMS4yNi0xLjI3VjguOWMwLS43LjU2LTEuMjcgMS4yNi0xLjI3czEuMjYuNTcgMS4yNiAxLjI3djMuODJjMCAuNy41NiAxLjI3IDEuMjUgMS4yNy43IDAgMS4yNi0uNTcgMS4yNi0xLjI3VjguOWMwLS43LjU2LTEuMjcgMS4yNS0xLjI3LjcgMCAxLjI2LjU3IDEuMjYgMS4yN3YzLjgyYzAgLjcuNTcgMS4yNyAxLjI2IDEuMjdzMS4yNi0uNTcgMS4yNi0xLjI3VjguOWMwLS43LjU2LTEuMjcgMS4yNi0xLjI3LjY5IDAgMS4yNS41NyAxLjI1IDEuMjd2My44MmExLjI1IDEuMjUgMCAxIDAgMi41MSAwVjguOUE4Ljg2IDguODYgMCAwIDAgOSAwIi8+PC9zdmc+Cg==";

export type KrakenLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Kraken, brand colour #7132F5. */
export function KrakenLogo({ size = 48, alt = "Kraken", style, ...props }: KrakenLogoProps) {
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

export default KrakenLogo;
