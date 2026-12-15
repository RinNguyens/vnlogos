// Khan Academy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxNGJmOTYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIxLjcyIDQuOTcgMTMuNDIuMzNhMy4yIDMuMiAwIDAgMC0yLjgzIDBMMi4yOCA0Ljk3YTMgMyAwIDAgMC0xLjQyIDIuNHY5LjI2YTMgMyAwIDAgMCAxLjQyIDIuNGw4LjMgNC42NGEzLjIgMy4yIDAgMCAwIDIuODMgMGw4LjMxLTQuNjRhMyAzIDAgMCAwIDEuNDItMi40VjcuMzdhMyAzIDAgMCAwLTEuNDItMi40TTEyIDQuOTJhMi41NyAyLjU3IDAgMSAxIDAgNS4xNCAyLjU3IDIuNTcgMCAwIDEgMC01LjE0bTMuMSAxMy42M2E5IDkgMCAwIDEtMy4xLjU1IDkgOSAwIDAgMS0zLjA5LS41NSA4LjUgOC41IDAgMCAxLTUuNDgtNy45OVY5LjdjNC42NC4wMiA4LjA3IDMuODMgOC4wNyA4LjUxdi4yaC45M3YtLjJjMC00LjY4IDMuNDQtOC41IDguMDYtOC41cS4wMi40My4wOC44NWE4LjUgOC41IDAgMCAxLTUuNDggNy45OSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNzIgNC45NyAxMy40Mi4zM2EzLjIgMy4yIDAgMCAwLTIuODMgMEwyLjI4IDQuOTdhMyAzIDAgMCAwLTEuNDIgMi40djkuMjZhMyAzIDAgMCAwIDEuNDIgMi40bDguMyA0LjY0YTMuMiAzLjIgMCAwIDAgMi44MyAwbDguMzEtNC42NGEzIDMgMCAwIDAgMS40Mi0yLjRWNy4zN2EzIDMgMCAwIDAtMS40Mi0yLjRNMTIgNC45MmEyLjU3IDIuNTcgMCAxIDEgMCA1LjE0IDIuNTcgMi41NyAwIDAgMSAwLTUuMTRtMy4xIDEzLjYzYTkgOSAwIDAgMS0zLjEuNTUgOSA5IDAgMCAxLTMuMDktLjU1IDguNSA4LjUgMCAwIDEtNS40OC03Ljk5VjkuN2M0LjY0LjAyIDguMDcgMy44MyA4LjA3IDguNTF2LjJoLjkzdi0uMmMwLTQuNjggMy40NC04LjUgOC4wNi04LjVxLjAyLjQzLjA4Ljg1YTguNSA4LjUgMCAwIDEtNS40OCA3Ljk5Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type KhanAcademyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Khan Academy, brand colour #14BF96. */
export function KhanAcademyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Khan Academy", style, ...props }: KhanAcademyLogoProps) {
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

export default KhanAcademyLogo;
