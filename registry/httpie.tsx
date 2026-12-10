// HTTPie logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwNiI+PHRpdGxlPmh0dHBpZTwvdGl0bGU+PHBhdGggZD0iTTI1NiA2Ni4yOEMyNTUuNzMyIDI5LjQwOCAyMjQuOTc0IDAgMTg4LjEwMiAwSDY3Ljk2QzMxLjM2NiAwIC43MTkgMjguOTQ3LjAxIDY1LjU1M2E2Ni44OTYgNjYuODk2IDAgMCAwIDY2Ljg1IDY4LjA5N2g1My42NzZhMy44OTQgMy44OTQgMCAwIDEgMS41NTIgNy40MTJMMzkuODAzIDE3Ny4xM0MxNS40NjMgMTg3LjkyLS4xNjMgMjEyLjExMi4wMTEgMjM4LjczNmMuMjc5IDM2Ljg3OCAzMS4wMTcgNjYuMzEyIDY3LjkwMiA2Ni4zMTJIOTYuMDdjMzcuMTQ0IDAgNjguMDctMjkuNzkgNjguMDEyLTY2LjkzNS0uMDc2LTI3LjIxMy0xNi42MjQtNTEuNjctNDEuODU2LTYxLjg2YTMuODU1IDMuODU1IDAgMCAxLS4wNjUtNy4xbDk0LjExLTQxLjI2NmMyNC4zMTYtMTAuODA4IDM5LjkxNi0zNC45OTggMzkuNzMtNjEuNjA3Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwNiI+PHRpdGxlPmh0dHBpZTwvdGl0bGU+PHBhdGggZD0iTTI1NiA2Ni4yOEMyNTUuNzMyIDI5LjQwOCAyMjQuOTc0IDAgMTg4LjEwMiAwSDY3Ljk2QzMxLjM2NiAwIC43MTkgMjguOTQ3LjAxIDY1LjU1M2E2Ni44OTYgNjYuODk2IDAgMCAwIDY2Ljg1IDY4LjA5N2g1My42NzZhMy44OTQgMy44OTQgMCAwIDEgMS41NTIgNy40MTJMMzkuODAzIDE3Ny4xM0MxNS40NjMgMTg3LjkyLS4xNjMgMjEyLjExMi4wMTEgMjM4LjczNmMuMjc5IDM2Ljg3OCAzMS4wMTcgNjYuMzEyIDY3LjkwMiA2Ni4zMTJIOTYuMDdjMzcuMTQ0IDAgNjguMDctMjkuNzkgNjguMDEyLTY2LjkzNS0uMDc2LTI3LjIxMy0xNi42MjQtNTEuNjctNDEuODU2LTYxLjg2YTMuODU1IDMuODU1IDAgMCAxLS4wNjUtNy4xbDk0LjExLTQxLjI2NmMyNC4zMTYtMTAuODA4IDM5LjkxNi0zNC45OTggMzkuNzMtNjEuNjA3Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNy4yOCAwQzQuNCAwIDEuOTkyIDIuMjc5IDEuOTMzIDUuMTU1YTUuMjYzIDUuMjYzIDAgMCAwIDUuMjYgNS4zNThoNC4yMjNhLjMwNi4zMDYgMCAwIDEgLjEyMi41ODRsLTYuNDcgMi44MzVhNS4yNiA1LjI2IDAgMCAwLTMuMTM1IDQuODVDMS45NTMgMjEuNjgzIDQuMzY4IDI0IDcuMjczIDI0aDIuMjEyYzIuOTIyIDAgNS4zNTctMi4zNDUgNS4zNS01LjI2N2E1LjI2IDUuMjYgMCAwIDAtMy4yOS00Ljg2Ny4zMDMuMzAzIDAgMCAxLS4wMDctLjU1Nmw3LjQwMi0zLjI0NmE1LjI2IDUuMjYgMCAwIDAgMy4xMjgtNC44NDZDMjIuMDQ3IDIuMzE3IDE5LjYyNi4wMDMgMTYuNzI0LjAwM3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type HttpieLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** HTTPie, brand colour #73DC8C. */
export function HttpieLogo({ size = 48, variant = "icon", color = "currentColor", alt = "HTTPie", style, ...props }: HttpieLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default HttpieLogo;
