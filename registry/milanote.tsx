// Milanote logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzMTMwM2EiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBhMTIgMTIgMCAxIDEgMCAyNCAxMiAxMiAwIDAgMSAwLTI0bTAgMTIuOTRMMTUuMDYgMTZIOC45NFptNC00djYuMTJMMTIuOTQgMTJabS04IDYuMTJWOC45NEwxMS4wNiAxMlptOC45MiAyLjIyYS43LjcgMCAwIDAgLjM2LS4zNmwuMDUtLjI1VjcuMzNhLjY3LjY3IDAgMCAwLTEuMTMtLjQ3bC00LjIgNC4yLTQuMi00LjJhLjY3LjY3IDAgMCAwLTEuMTMuNDd2OS4zNGEuNjcuNjcgMCAwIDAgLjY2LjY2aDkuMzRxLjE0IDAgLjI2LS4wNXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBhMTIgMTIgMCAxIDEgMCAyNCAxMiAxMiAwIDAgMSAwLTI0bTAgMTIuOTRMMTUuMDYgMTZIOC45NFptNC00djYuMTJMMTIuOTQgMTJabS04IDYuMTJWOC45NEwxMS4wNiAxMlptOC45MiAyLjIyYS43LjcgMCAwIDAgLjM2LS4zNmwuMDUtLjI1VjcuMzNhLjY3LjY3IDAgMCAwLTEuMTMtLjQ3bC00LjIgNC4yLTQuMi00LjJhLjY3LjY3IDAgMCAwLTEuMTMuNDd2OS4zNGEuNjcuNjcgMCAwIDAgLjY2LjY2aDkuMzRxLjE0IDAgLjI2LS4wNXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDEgMSAwIDI0IDEyIDEyIDAgMCAxIDAtMjRtMCAxMi45NEwxNS4wNiAxNkg4Ljk0Wm00LTR2Ni4xMkwxMi45NCAxMlptLTggNi4xMlY4Ljk0TDExLjA2IDEyWm04LjkyIDIuMjJhLjcuNyAwIDAgMCAuMzYtLjM2bC4wNS0uMjVWNy4zM2EuNjcuNjcgMCAwIDAtMS4xMy0uNDdsLTQuMiA0LjItNC4yLTQuMmEuNjcuNjcgMCAwIDAtMS4xMy40N3Y5LjM0YS42Ny42NyAwIDAgMCAuNjYuNjZoOS4zNHEuMTQgMCAuMjYtLjA1eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MilanoteLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Milanote, brand colour #31303A. */
export function MilanoteLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Milanote", style, ...props }: MilanoteLogoProps) {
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

export default MilanoteLogo;
