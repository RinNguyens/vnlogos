// Code Climate logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE0MiI+PHRpdGxlPkNvZGUgQ2xpbWF0ZTwvdGl0bGU+PHBhdGggZmlsbD0iIzJiMmIyYiIgZD0ibTg0Ljg0MSAyOC4zIDI4Ljc3MyAyOC43NzIgMjguNzcyIDI5LjUxIDI3LjI5NyAyNy4yOTYtMjguNzcyIDI4LjAzNS0yNy4yOTctMjYuNTU5TDg0Ljg0IDg2LjU4MmwtOC4xMTUgNi42NC0zNi44ODcgMzcuNjI1LTExLjA2NyAxMS4wNjZMMCAxMTMuODc4bDEwLjMyOS0xMi41NDF6TTE3MS4xNiAwIDI1NiA4NC4xMDRsLTI4Ljc3MiAyOS41MS01Ni4wNy01Ni4wNy0xOS45MTkgMTkuOTItMjguNzcyLTI4Ljc3MnoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE0MiI+PHRpdGxlPkNvZGUgQ2xpbWF0ZTwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0ibTg0Ljg0MSAyOC4zIDI4Ljc3MyAyOC43NzIgMjguNzcyIDI5LjUxIDI3LjI5NyAyNy4yOTYtMjguNzcyIDI4LjAzNS0yNy4yOTctMjYuNTU5TDg0Ljg0IDg2LjU4MmwtOC4xMTUgNi42NC0zNi44ODcgMzcuNjI1LTExLjA2NyAxMS4wNjZMMCAxMTMuODc4bDEwLjMyOS0xMi41NDF6TTE3MS4xNiAwIDI1NiA4NC4xMDRsLTI4Ljc3MiAyOS41MS01Ni4wNy01Ni4wNy0xOS45MTkgMTkuOTItMjguNzcyLTI4Ljc3MnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTYuMTI1IDUuMjcyLTQuNTExIDQuNDc1IDIuNjg0IDIuNjU5IDEuODI3LTEuODEzIDUuMTkgNS4xNDVMMjQgMTMuMDc5ek04LjEzIDguMjY1IDAgMTYuMDY2bDIuNzcyIDIuNjYyIDUuMzU3LTUuMTQ1IDUuMzU3IDUuMTQ1IDIuNzcyLTIuNjYyeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CodeclimateLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Code Climate, brand colour #000000. */
export function CodeclimateLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Code Climate", style, ...props }: CodeclimateLogoProps) {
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

export default CodeclimateLogo;
