// Linux Mint logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkxpbnV4IE1pbnQ8L3RpdGxlPjxjaXJjbGUgY3g9IjEyOCIgY3k9IjEyOCIgcj0iMTE4IiBmaWxsPSIjNjliNTNmIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyOCAwQzU3LjMwOCAwIDAgNTcuMzA4IDAgMTI4czU3LjMwOCAxMjggMTI4IDEyOCAxMjgtNTcuMzA4IDEyOC0xMjhTMTk4LjY5MiAwIDEyOCAwbTAgMjBjNTkuNjQ3IDAgMTA4IDQ4LjM1MyAxMDggMTA4cy00OC4zNTMgMTA4LTEwOCAxMDhTMjAgMTg3LjY0NyAyMCAxMjggNjguMzUzIDIwIDEyOCAyMCIvPjxwYXRoIGZpbGw9IiNmOGY4ZjgiIGQ9Ik03OC41IDYyLjVWMTUzYzAgMTAuNzcyIDguNDMgMTkuMzE3IDE5LjE1MyAxOS40OTdsLjM0Ny4wMDNoNjBjMTAuNzcyIDAgMTkuMzE3LTguNDMgMTkuNDk3LTE5LjE1M2wuMDAzLS4zNDd2LTUwYzAtNS4zNjUtNC4xMzUtOS41LTkuNS05LjUtNS4yNzMgMC05LjM1NyAzLjk5NC05LjQ5NiA5LjIyNGwtLjAwNC4yNzZ2NTAuNWgtMjFWMTAzYzAtNS4zNjUtNC4xMzUtOS41LTkuNS05LjUtNS4yNzMgMC05LjM1NyAzLjk5NC05LjQ5NiA5LjIyNGwtLjAwNC4yNzZ2NTAuNWgtMjFWMTAzYzAtMTYuNzI2IDEzLjc3NC0zMC41IDMwLjUtMzAuNSA3LjAzOCAwIDEzLjczNCAyLjUxNSAxOS4xNzkgNi45OTdsLjM5Ni4zMzEuNDI1LjM2OC40MzQtLjM3NmM1LjI1LTQuNDYgMTEuNzEtNy4wNjQgMTguNTM4LTcuMzAybC41MjYtLjAxNC41MDItLjAwNGMxNi41NTkgMCAzMC4yMjQgMTMuNSAzMC40OTYgMzBsLjAwNC41djUwYzAgMjIuMDI3LTE3Ljg4OCA0MC4xMzUtMzkuODM0IDQwLjQ5NWwtLjY2Ni4wMDVIOThjLTIyLjAyNyAwLTQwLjEzNS0xNy44ODgtNDAuNDk1LTM5LjgzNEw1Ny41IDE1M1Y2Mi41eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNS40MzggNS45MDZ2OC40MzhjMCAyLjA2IDEuNjkgMy43NSAzLjc1IDMuNzVoNS42MjVjMi4wNiAwIDMuNzUtMS42OSAzLjc1LTMuNzVWOS42NTZhMi44MjcgMi44MjcgMCAwIDAtMi44MTMtMi44MTIgMi44IDIuOCAwIDAgMC0xLjg3NS43MzdBMi44IDIuOCAwIDAgMCAxMiA2Ljg0NGEyLjgyNyAyLjgyNyAwIDAgMC0yLjgxMiAyLjgxMnY0LjY4OGgxLjg3NVY5LjY1NmMwLS41MjkuNDA4LS45MzcuOTM3LS45MzdzLjkzOC40MDguOTM4LjkzN3Y0LjY4OGgxLjg3NVY5LjY1NmMwLS41MjkuNDA4LS45MzcuOTM3LS45MzdzLjkzOC40MDguOTM4LjkzN3Y0LjY4OGExLjg2IDEuODYgMCAwIDEtMS44NzUgMS44NzVIOS4xODhhMS44NiAxLjg2IDAgMCAxLTEuODc1LTEuODc1VjUuOTA2Wk0xMiAwQzUuMzg0IDAgMCA1LjM4NCAwIDEyczUuMzg0IDEyIDEyIDEyIDEyLTUuMzg0IDEyLTEyUzE4LjYxNiAwIDEyIDBtMCAxLjg3NUExMC4xMSAxMC4xMSAwIDAgMSAyMi4xMjUgMTIgMTAuMTEgMTAuMTEgMCAwIDEgMTIgMjIuMTI1IDEwLjExIDEwLjExIDAgMCAxIDEuODc1IDEyIDEwLjExIDEwLjExIDAgMCAxIDEyIDEuODc1Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type LinuxMintLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Linux Mint, brand colour #86BE43. */
export function LinuxMintLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Linux Mint", style, ...props }: LinuxMintLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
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

export default LinuxMintLogo;
