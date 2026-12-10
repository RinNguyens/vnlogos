// Warp logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMWE0ZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjAzNSAyLjcyM2g5LjI1M0EyLjcxIDIuNzEgMCAwIDEgMjQgNS40MzV2MTAuNTI5YTIuNzEgMi43MSAwIDAgMS0yLjcxMiAyLjcxM0g4LjA0N1ptLTEuNjgxIDIuNkw2Ljc2NiAxOS42NzdoNS41OThsLS4zOTkgMS42SDIuNzEyQTIuNzEgMi43MSAwIDAgMSAwIDE4LjU2NVY4LjAzNmEyLjcxIDIuNzEgMCAwIDEgMi43MTItMi43MTJaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDM1IDIuNzIzaDkuMjUzQTIuNzEgMi43MSAwIDAgMSAyNCA1LjQzNXYxMC41MjlhMi43MSAyLjcxIDAgMCAxLTIuNzEyIDIuNzEzSDguMDQ3Wm0tMS42ODEgMi42TDYuNzY2IDE5LjY3N2g1LjU5OGwtLjM5OSAxLjZIMi43MTJBMi43MSAyLjcxIDAgMCAxIDAgMTguNTY1VjguMDM2YTIuNzEgMi43MSAwIDAgMSAyLjcxMi0yLjcxMloiLz48L3N2Zz4K\") center / contain no-repeat";

export type WarpLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Warp, brand colour #01A4FF. */
export function WarpLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Warp", style, ...props }: WarpLogoProps) {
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

export default WarpLogo;
