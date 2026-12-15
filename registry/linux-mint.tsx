// Linux Mint logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkxpbnV4IE1pbnQ8L3RpdGxlPjxjaXJjbGUgY3g9IjEyOCIgY3k9IjEyOCIgcj0iMTE4IiBmaWxsPSIjNjliNTNmIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyOCAwYTEyOCAxMjggMCAxIDAgMCAyNTYgMTI4IDEyOCAwIDAgMCAwLTI1Nm0wIDIwYTEwOCAxMDggMCAxIDEgMCAyMTYgMTA4IDEwOCAwIDAgMSAwLTIxNiIvPjxwYXRoIGZpbGw9IiNmOGY4ZjgiIGQ9Ik03OC41IDYyLjVWMTUzYzAgMTAuOCA4LjQgMTkuMyAxOS4yIDE5LjVIMTU4YzEwLjggMCAxOS4zLTguNCAxOS41LTE5LjJWMTAzYzAtNS40LTQuMS05LjUtOS41LTkuNS01LjMgMC05LjQgNC05LjUgOS4ydjUwLjhoLTIxVjEwM2MwLTUuNC00LjEtOS41LTkuNS05LjUtNS4zIDAtOS40IDQtOS41IDkuMnY1MC44aC0yMVYxMDNBMzAuNyAzMC43IDAgMCAxIDEyOCA3Mi41YzcgMCAxMy43IDIuNSAxOS4yIDdsLjQuMy40LjQuNC0uNHE4LjEtNi43IDE4LjYtNy4zaDFhMzAuNyAzMC43IDAgMCAxIDMwLjUgMzBWMTUzYzAgMjItMTcuOSA0MC4xLTM5LjggNDAuNUg5OGMtMjIgMC00MC4xLTE3LjktNDAuNS0zOS44VjYyLjV6Ii8+PC9zdmc+Cg==";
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
