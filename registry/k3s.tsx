// K3s logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmM2MWMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIxLjQ2IDIuMTcySDIuNTRBMi41NSAyLjU1IDAgMCAwIDAgNC43MTJ2MTQuNTc1YTIuNTUgMi41NSAwIDAgMCAyLjU0IDIuNTRoMTguOTJhMi41NSAyLjU1IDAgMCAwIDIuNTQtMi41NFY0LjcxM2EyLjU1IDIuNTUgMCAwIDAtMi41NC0yLjU0Wk0xMC4xNCAxNi40NjUgNS41MjQgMTkuMTVhMS4yMzUgMS4yMzUgMCAxIDEtMS4yNDItMi4xMzdMOC45IDE0LjMzYTEuMjM1IDEuMjM1IDAgMSAxIDEuMjQxIDIuMTM2em0xLjgxNy00LjA4OGgtLjAwNmExLjIzNSAxLjIzNSAwIDAgMS0xLjIzLTEuMjRsLjAyMy01LjMyYTEuMjM2IDEuMjM2IDAgMCAxIDEuMjM2LTEuMjNoLjAwNWExLjIzNSAxLjIzNSAwIDAgMSAxLjIzIDEuMjQxbC0uMDIzIDUuMzJhMS4yMzYgMS4yMzYgMCAwIDEtMS4yMzUgMS4yM3ptOC4xNyA2LjMyYTEuMjM1IDEuMjM1IDAgMCAxLTEuNjg4LjQ1M2wtNC42MjQtMi42N2ExLjIzNSAxLjIzNSAwIDEgMSAxLjIzNS0yLjE0bDQuNjI0IDIuNjdhMS4yMzUgMS4yMzUgMCAwIDEgLjQ1MiAxLjY4OHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNDYgMi4xNzJIMi41NEEyLjU1IDIuNTUgMCAwIDAgMCA0LjcxMnYxNC41NzVhMi41NSAyLjU1IDAgMCAwIDIuNTQgMi41NGgxOC45MmEyLjU1IDIuNTUgMCAwIDAgMi41NC0yLjU0VjQuNzEzYTIuNTUgMi41NSAwIDAgMC0yLjU0LTIuNTRaTTEwLjE0IDE2LjQ2NSA1LjUyNCAxOS4xNWExLjIzNSAxLjIzNSAwIDEgMS0xLjI0Mi0yLjEzN0w4LjkgMTQuMzNhMS4yMzUgMS4yMzUgMCAxIDEgMS4yNDEgMi4xMzZ6bTEuODE3LTQuMDg4aC0uMDA2YTEuMjM1IDEuMjM1IDAgMCAxLTEuMjMtMS4yNGwuMDIzLTUuMzJhMS4yMzYgMS4yMzYgMCAwIDEgMS4yMzYtMS4yM2guMDA1YTEuMjM1IDEuMjM1IDAgMCAxIDEuMjMgMS4yNDFsLS4wMjMgNS4zMmExLjIzNiAxLjIzNiAwIDAgMS0xLjIzNSAxLjIzem04LjE3IDYuMzJhMS4yMzUgMS4yMzUgMCAwIDEtMS42ODguNDUzbC00LjYyNC0yLjY3YTEuMjM1IDEuMjM1IDAgMSAxIDEuMjM1LTIuMTRsNC42MjQgMi42N2ExLjIzNSAxLjIzNSAwIDAgMSAuNDUyIDEuNjg4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type K3sLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** K3s, brand colour #FFC61C. */
export function K3sLogo({ size = 48, variant = "icon", color = "currentColor", alt = "K3s", style, ...props }: K3sLogoProps) {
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

export default K3sLogo;
