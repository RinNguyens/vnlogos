// PlayStation logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDcwZDEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTguOTggMi42djE3LjU0bDMuOTIgMS4yNlY2LjdjMC0uNy4zLTEuMTUuOC0xIC42My4xOS43NS44Mi43NSAxLjUxdjUuODhjMi40NCAxLjE5IDQuMzcgMCA0LjM3LTMuMTYgMC0zLjIzLTEuMTMtNC42Ny00LjQ0LTUuODJhNDcgNDcgMCAwIDAtNS40LTEuNXptNC42NiAxNi4yNCA2LjMtMi4yOGMuNzEtLjI2LjgyLS42Mi4yNC0uODJhNCA0IDAgMCAwLTIuMzYuMTNsLTQuMiAxLjV2LTIuMzlsLjI0LS4wOHMxLjItLjQzIDIuOTEtLjYyYzEuNy0uMTggMy43OS4wMyA1LjQ0LjY2IDEuODUuNiAyLjA0IDEuNDcgMS41OCAyLjA3YTUgNSAwIDAgMS0xLjYzIDEuMDRsLTguNTQgMy4xdi0yLjI5ek0xLjgxIDE4LjZjLTEuOS0uNTUtMi4yMi0xLjY3LTEuMzUtMi4zMi44LS41OSAyLjE2LTEuMDUgMi4xNi0xLjA1bDUuNjEtMi4wMXYyLjNMNC4yIDE3Yy0uNy4yNy0uODIuNjMtLjIzLjgzLjU4LjIgMS42My4xNSAyLjM0LS4xMkw4LjI1IDE3djIuMDdsLS40LjA4Yy0xLjkzLjMzLTMuOTkuMi02LjAzLS40OHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC45OCAyLjZ2MTcuNTRsMy45MiAxLjI2VjYuN2MwLS43LjMtMS4xNS44LTEgLjYzLjE5Ljc1LjgyLjc1IDEuNTF2NS44OGMyLjQ0IDEuMTkgNC4zNyAwIDQuMzctMy4xNiAwLTMuMjMtMS4xMy00LjY3LTQuNDQtNS44MmE0NyA0NyAwIDAgMC01LjQtMS41em00LjY2IDE2LjI0IDYuMy0yLjI4Yy43MS0uMjYuODItLjYyLjI0LS44MmE0IDQgMCAwIDAtMi4zNi4xM2wtNC4yIDEuNXYtMi4zOWwuMjQtLjA4czEuMi0uNDMgMi45MS0uNjJjMS43LS4xOCAzLjc5LjAzIDUuNDQuNjYgMS44NS42IDIuMDQgMS40NyAxLjU4IDIuMDdhNSA1IDAgMCAxLTEuNjMgMS4wNGwtOC41NCAzLjF2LTIuMjl6TTEuODEgMTguNmMtMS45LS41NS0yLjIyLTEuNjctMS4zNS0yLjMyLjgtLjU5IDIuMTYtMS4wNSAyLjE2LTEuMDVsNS42MS0yLjAxdjIuM0w0LjIgMTdjLS43LjI3LS44Mi42My0uMjMuODMuNTguMiAxLjYzLjE1IDIuMzQtLjEyTDguMjUgMTd2Mi4wN2wtLjQuMDhjLTEuOTMuMzMtMy45OS4yLTYuMDMtLjQ4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type PlaystationLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** PlayStation, brand colour #0070D1. */
export function PlaystationLogo({ size = 48, variant = "icon", color = "currentColor", alt = "PlayStation", style, ...props }: PlaystationLogoProps) {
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

export default PlaystationLogo;
