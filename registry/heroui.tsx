// HeroUI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTYuMzUgMGgxMS4zQTYuMzUgNi4zNSAwIDAgMSAyNCA2LjM1djExLjNBNi4zNSA2LjM1IDAgMCAxIDE3LjY1IDI0SDYuMzVBNi4zNSA2LjM1IDAgMCAxIDAgMTcuNjVWNi4zNUE2LjM1IDYuMzUgMCAwIDEgNi4zNSAwbTcuNzYgNi45MWgtLjkzdjYuN2EzIDMgMCAwIDEtLjM3IDEuNDZxLS4zNy42My0xLjAyIDEtLjY3LjM2LTEuNTUuMzYtLjkgMC0xLjU2LS4zNmEyLjYgMi42IDAgMCAxLTEuMDItMSAzIDMgMCAwIDEtLjM2LTEuNDV2LTYuN2gtLjk0djYuNzZhMy42IDMuNiAwIDAgMCAuNSAxLjg2cS41Ljg0IDEuMzUgMS4zLjg4LjQ3IDIuMDIuNDcgMS4xNiAwIDIuMDMtLjQ3YTMuNSAzLjUgMCAwIDAgMS4zNi0xLjNxLjUtLjg2LjQ5LTEuODZ6bTMuNjUgMTAuMjJWNi45MWgtLjk0djEwLjIyeiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTYuMzUgMGgxMS4zQTYuMzUgNi4zNSAwIDAgMSAyNCA2LjM1djExLjNBNi4zNSA2LjM1IDAgMCAxIDE3LjY1IDI0SDYuMzVBNi4zNSA2LjM1IDAgMCAxIDAgMTcuNjVWNi4zNUE2LjM1IDYuMzUgMCAwIDEgNi4zNSAwbTcuNzYgNi45MWgtLjkzdjYuN2EzIDMgMCAwIDEtLjM3IDEuNDZxLS4zNy42My0xLjAyIDEtLjY3LjM2LTEuNTUuMzYtLjkgMC0xLjU2LS4zNmEyLjYgMi42IDAgMCAxLTEuMDItMSAzIDMgMCAwIDEtLjM2LTEuNDV2LTYuN2gtLjk0djYuNzZhMy42IDMuNiAwIDAgMCAuNSAxLjg2cS41Ljg0IDEuMzUgMS4zLjg4LjQ3IDIuMDIuNDcgMS4xNiAwIDIuMDMtLjQ3YTMuNSAzLjUgMCAwIDAgMS4zNi0xLjNxLjUtLjg2LjQ5LTEuODZ6bTMuNjUgMTAuMjJWNi45MWgtLjk0djEwLjIyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNi4zNSAwaDExLjNBNi4zNSA2LjM1IDAgMCAxIDI0IDYuMzV2MTEuM0E2LjM1IDYuMzUgMCAwIDEgMTcuNjUgMjRINi4zNUE2LjM1IDYuMzUgMCAwIDEgMCAxNy42NVY2LjM1QTYuMzUgNi4zNSAwIDAgMSA2LjM1IDBtNy43NiA2LjkxaC0uOTN2Ni43YTMgMyAwIDAgMS0uMzcgMS40NnEtLjM3LjYzLTEuMDIgMS0uNjcuMzYtMS41NS4zNi0uOSAwLTEuNTYtLjM2YTIuNiAyLjYgMCAwIDEtMS4wMi0xIDMgMyAwIDAgMS0uMzYtMS40NXYtNi43aC0uOTR2Ni43NmEzLjYgMy42IDAgMCAwIC41IDEuODZxLjUuODQgMS4zNSAxLjMuODguNDcgMi4wMi40NyAxLjE2IDAgMi4wMy0uNDdhMy41IDMuNSAwIDAgMCAxLjM2LTEuM3EuNS0uODYuNDktMS44NnptMy42NSAxMC4yMlY2LjkxaC0uOTR2MTAuMjJ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type HerouiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** HeroUI, brand colour #000000. */
export function HerouiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "HeroUI", style, ...props }: HerouiLogoProps) {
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

export default HerouiLogo;
