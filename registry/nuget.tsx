// NuGet logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDQ4ODAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIgLjM0YTIgMiAwIDEgMCAwIDQgMiAyIDAgMCAwIDAtNG05LjE4IDQuMzRhNi4xNiA2LjE2IDAgMCAwLTYuMTUgNi4xNnY2LjY2YzAgMy40IDIuNzUgNi4xNiA2LjE1IDYuMTZoNi42N2MzLjQgMCA2LjE1LTIuNzYgNi4xNS02LjE2di02LjY2YTYuMTUgNi4xNSAwIDAgMC02LjE1LTYuMTZ6TTkuNyA3LjQ4YTIuNSAyLjUgMCAxIDEgMCA1IDIuNSAyLjUgMCAwIDEgMC01bTcuOTcgNi4xNmE0IDQgMCAxIDEgMCA4IDQgNCAwIDAgMSAwLTgiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDYyYWUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIgLjM0YTIgMiAwIDEgMCAwIDQgMiAyIDAgMCAwIDAtNG05LjE4IDQuMzRhNi4xNiA2LjE2IDAgMCAwLTYuMTUgNi4xNnY2LjY2YzAgMy40IDIuNzUgNi4xNiA2LjE1IDYuMTZoNi42N2MzLjQgMCA2LjE1LTIuNzYgNi4xNS02LjE2di02LjY2YTYuMTUgNi4xNSAwIDAgMC02LjE1LTYuMTZ6TTkuNyA3LjQ4YTIuNSAyLjUgMCAxIDEgMCA1IDIuNSAyLjUgMCAwIDEgMC01bTcuOTcgNi4xNmE0IDQgMCAxIDEgMCA4IDQgNCAwIDAgMSAwLTgiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMiAuMzRhMiAyIDAgMSAwIDAgNCAyIDIgMCAwIDAgMC00bTkuMTggNC4zNGE2LjE2IDYuMTYgMCAwIDAtNi4xNSA2LjE2djYuNjZjMCAzLjQgMi43NSA2LjE2IDYuMTUgNi4xNmg2LjY3YzMuNCAwIDYuMTUtMi43NiA2LjE1LTYuMTZ2LTYuNjZhNi4xNSA2LjE1IDAgMCAwLTYuMTUtNi4xNnpNOS43IDcuNDhhMi41IDIuNSAwIDEgMSAwIDUgMi41IDIuNSAwIDAgMSAwLTVtNy45NyA2LjE2YTQgNCAwIDEgMSAwIDggNCA0IDAgMCAxIDAtOCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type NugetLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** NuGet, brand colour #004880. */
export function NugetLogo({ size = 48, variant = "icon", color = "currentColor", alt = "NuGet", style, ...props }: NugetLogoProps) {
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

export default NugetLogo;
