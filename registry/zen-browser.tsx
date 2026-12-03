// Zen Browser logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmNzZmNTMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTI0IDEyYzAgNi42MjctNS4zNzMgMTItMTIgMTJTMCAxOC42MjcgMCAxMiA1LjM3MyAwIDEyIDBzMTIgNS4zNzMgMTIgMTJtLTEyIDkuODQ2YzUuNDM4IDAgOS44NDYtNC40MDggOS44NDYtOS44NDZTMTcuNDM4IDIuMTU0IDEyIDIuMTU0IDIuMTU0IDYuNTYyIDIuMTU0IDEyIDYuNTYyIDIxLjg0NiAxMiAyMS44NDZNMjAgMTJhOCA4IDAgMSAxLTE2IDAgOCA4IDAgMCAxIDE2IDBtLTggNi40NjJhNi40NjIgNi40NjIgMCAxIDAgMC0xMi45MjQgNi40NjIgNi40NjIgMCAwIDAgMCAxMi45MjRtMC0xLjg0N2E0LjYxNSA0LjYxNSAwIDEgMCAwLTkuMjMgNC42MTUgNC42MTUgMCAwIDAgMCA5LjIzTTE1LjY5MiAxMmEzLjY5MiAzLjY5MiAwIDEgMS03LjM4NCAwIDMuNjkyIDMuNjkyIDAgMCAxIDcuMzg0IDAiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMTJjMCA2LjYyNy01LjM3MyAxMi0xMiAxMlMwIDE4LjYyNyAwIDEyIDUuMzczIDAgMTIgMHMxMiA1LjM3MyAxMiAxMm0tMTIgOS44NDZjNS40MzggMCA5Ljg0Ni00LjQwOCA5Ljg0Ni05Ljg0NlMxNy40MzggMi4xNTQgMTIgMi4xNTQgMi4xNTQgNi41NjIgMi4xNTQgMTIgNi41NjIgMjEuODQ2IDEyIDIxLjg0Nk0yMCAxMmE4IDggMCAxIDEtMTYgMCA4IDggMCAwIDEgMTYgMG0tOCA2LjQ2MmE2LjQ2MiA2LjQ2MiAwIDEgMCAwLTEyLjkyNCA2LjQ2MiA2LjQ2MiAwIDAgMCAwIDEyLjkyNG0wLTEuODQ3YTQuNjE1IDQuNjE1IDAgMSAwIDAtOS4yMyA0LjYxNSA0LjYxNSAwIDAgMCAwIDkuMjNNMTUuNjkyIDEyYTMuNjkyIDMuNjkyIDAgMSAxLTcuMzg0IDAgMy42OTIgMy42OTIgMCAwIDEgNy4zODQgMCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ZenBrowserLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Zen Browser, brand colour #F76F53. */
export function ZenBrowserLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Zen Browser", style, ...props }: ZenBrowserLogoProps) {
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

export default ZenBrowserLogo;
