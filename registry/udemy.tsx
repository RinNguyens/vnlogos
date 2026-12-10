// Udemy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNhNDM1ZjAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDAgNS44MSAzLjU3M3YzLjU3NGw2LjE4OS0zLjU3NCA2LjE5MSAzLjU3NFYzLjU3M3pNNS44MSAxMC4xNDh2OC4xNDRjMCAxLjg1LjU4OSAzLjI0MyAxLjc0MSA0LjIzNFMxMC4xNzcgMjQgMTEuOTczIDI0czMuMjY5LS40ODIgNC40NDgtMS40NzRjMS4xNzktLjk5MSAxLjc2OC0yLjQzOSAxLjc2OC00LjMxNHYtOC4wNjRoLTMuMjQydjcuODVjMCAyLjAzNi0xLjUwOSAzLjA1NS0yLjk0OCAzLjA1NS0xLjQyOCAwLTIuOTQ3LS45OTEtMi45NDctMy4wMjd2LTcuODc4eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMCA1LjgxIDMuNTczdjMuNTc0bDYuMTg5LTMuNTc0IDYuMTkxIDMuNTc0VjMuNTczek01LjgxIDEwLjE0OHY4LjE0NGMwIDEuODUuNTg5IDMuMjQzIDEuNzQxIDQuMjM0UzEwLjE3NyAyNCAxMS45NzMgMjRzMy4yNjktLjQ4MiA0LjQ0OC0xLjQ3NGMxLjE3OS0uOTkxIDEuNzY4LTIuNDM5IDEuNzY4LTQuMzE0di04LjA2NGgtMy4yNDJ2Ny44NWMwIDIuMDM2LTEuNTA5IDMuMDU1LTIuOTQ4IDMuMDU1LTEuNDI4IDAtMi45NDctLjk5MS0yLjk0Ny0zLjAyN3YtNy44Nzh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type UdemyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Udemy, brand colour #A435F0. */
export function UdemyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Udemy", style, ...props }: UdemyLogoProps) {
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

export default UdemyLogo;
