// Milanote logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzMTMwM2EiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBjNi42MjcgMCAxMiA1LjM3MyAxMiAxMnMtNS4zNzMgMTItMTIgMTJTMCAxOC42MjcgMCAxMiA1LjM3MyAwIDEyIDBtMCAxMi45NDNMMTUuMDU3IDE2SDguOTQzWm00LTR2Ni4xMTRMMTIuOTQzIDEyWm0tOCA2LjExNFY4Ljk0M0wxMS4wNTcgMTJabTguOTE3IDIuMjI3YS42Ny42NyAwIDAgMCAuMzY3LS4zNjdsLS4wMDMuMDA5YS43LjcgMCAwIDAgLjA1Mi0uMjZWNy4zMzRhLjY2Ny42NjcgMCAwIDAtMS4xMzgtLjQ3MUwxMiAxMS4wNTcgNy44MDUgNi44NjJhLjY2Ny42NjcgMCAwIDAtMS4xMzguNDcxdjkuMzM0YS42NjcuNjY3IDAgMCAwIC42NjYuNjY2aDkuMzM0cS4xMzkgMCAuMjYtLjA1MmwtLjAxLjAwNHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBjNi42MjcgMCAxMiA1LjM3MyAxMiAxMnMtNS4zNzMgMTItMTIgMTJTMCAxOC42MjcgMCAxMiA1LjM3MyAwIDEyIDBtMCAxMi45NDNMMTUuMDU3IDE2SDguOTQzWm00LTR2Ni4xMTRMMTIuOTQzIDEyWm0tOCA2LjExNFY4Ljk0M0wxMS4wNTcgMTJabTguOTE3IDIuMjI3YS42Ny42NyAwIDAgMCAuMzY3LS4zNjdsLS4wMDMuMDA5YS43LjcgMCAwIDAgLjA1Mi0uMjZWNy4zMzRhLjY2Ny42NjcgMCAwIDAtMS4xMzgtLjQ3MUwxMiAxMS4wNTcgNy44MDUgNi44NjJhLjY2Ny42NjcgMCAwIDAtMS4xMzguNDcxdjkuMzM0YS42NjcuNjY3IDAgMCAwIC42NjYuNjY2aDkuMzM0cS4xMzkgMCAuMjYtLjA1MmwtLjAxLjAwNHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGM2LjYyNyAwIDEyIDUuMzczIDEyIDEycy01LjM3MyAxMi0xMiAxMlMwIDE4LjYyNyAwIDEyIDUuMzczIDAgMTIgMG0wIDEyLjk0M0wxNS4wNTcgMTZIOC45NDNabTQtNHY2LjExNEwxMi45NDMgMTJabS04IDYuMTE0VjguOTQzTDExLjA1NyAxMlptOC45MTcgMi4yMjdhLjY3LjY3IDAgMCAwIC4zNjctLjM2N2wtLjAwMy4wMDlhLjcuNyAwIDAgMCAuMDUyLS4yNlY3LjMzNGEuNjY3LjY2NyAwIDAgMC0xLjEzOC0uNDcxTDEyIDExLjA1NyA3LjgwNSA2Ljg2MmEuNjY3LjY2NyAwIDAgMC0xLjEzOC40NzF2OS4zMzRhLjY2Ny42NjcgMCAwIDAgLjY2Ni42NjZoOS4zMzRxLjEzOSAwIC4yNi0uMDUybC0uMDEuMDA0eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
