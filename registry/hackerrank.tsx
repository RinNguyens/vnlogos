// HackerRank logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMGVhNjQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMHYyNGgyNFYwem05Ljk1IDguMDAyaDEuODA1Yy4wNjEgMCAuMTExLjA1LjExMS4xMTF2Ny43NjdjMCAuMDYxLS4wNS4xMTEtLjExLjExMUg5Ljk1YS4xMS4xMSAwIDAgMS0uMTExLS4xMXYtMi44N0g3Ljg5NHYyLjg3YzAgLjA2LS4wNS4xMS0uMTEuMTFINS45NzZhLjExLjExIDAgMCAxLS4xMS0uMTFWOC4xMTJjMC0uMDYuMDUtLjExLjExLS4xMWgxLjgwNmMuMDYxIDAgLjExLjA1LjExLjExdjIuODY5SDkuODR2LTIuODdjMC0uMDYuMDUtLjExLjExLS4xMXptMi45OTkgMGg1Ljc3OGMuMDYxIDAgLjExMS4wNS4xMTEuMTF2Ny43NjdhLjExLjExIDAgMCAxLS4xMS4xMTJoLTUuNzhhLjExLjExIDAgMCAxLS4xMS0uMTF2LTcuNzdjMC0uMDYuMDUtLjExLjExLS4xMXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAwdjI0aDI0VjB6bTkuOTUgOC4wMDJoMS44MDVjLjA2MSAwIC4xMTEuMDUuMTExLjExMXY3Ljc2N2MwIC4wNjEtLjA1LjExMS0uMTEuMTExSDkuOTVhLjExLjExIDAgMCAxLS4xMTEtLjExdi0yLjg3SDcuODk0djIuODdjMCAuMDYtLjA1LjExLS4xMS4xMUg1Ljk3NmEuMTEuMTEgMCAwIDEtLjExLS4xMVY4LjExMmMwLS4wNi4wNS0uMTEuMTEtLjExaDEuODA2Yy4wNjEgMCAuMTEuMDUuMTEuMTF2Mi44NjlIOS44NHYtMi44N2MwLS4wNi4wNS0uMTEuMTEtLjExem0yLjk5OSAwaDUuNzc4Yy4wNjEgMCAuMTExLjA1LjExMS4xMXY3Ljc2N2EuMTEuMTEgMCAwIDEtLjExLjExMmgtNS43OGEuMTEuMTEgMCAwIDEtLjExLS4xMXYtNy43N2MwLS4wNi4wNS0uMTEuMTEtLjExeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type HackerrankLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** HackerRank, brand colour #00EA64. */
export function HackerrankLogo({ size = 48, variant = "icon", color = "currentColor", alt = "HackerRank", style, ...props }: HackerrankLogoProps) {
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

export default HackerrankLogo;
