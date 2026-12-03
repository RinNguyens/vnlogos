// Udacity logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMmIzZTQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTggMCAwIDQuOHY5LjZDMCAyMC44IDQuOCAyNCA4LjggMjRjMS4zNDggMCAyLjc4Ni0uMzYyIDQuMS0xLjA4OGw2LjMwMy0zLjYzM0MyMS42ODcgMTguMTU1IDI0IDE1LjY0IDI0IDExLjJWLjhMMjIuNCAwIDE2IDR2MTAuNGMwIDEuNi0uMyAyLjg5OC0uNzg1IDMuOTQ4LTIuMDAyLS4yNTctNS42MTUtMS41OTctNS42MTUtNy4xNVYuODAyem0wIDEuNzZ2OS40NGMwIDUuMzQyIDMuMzQ2IDcuOSA2LjMxMyA4LjU5Ny0xLjYxOCAxLjk5LTQuMDI1IDIuNjAzLTUuNTEyIDIuNjAzLTIuNCAwLTcuMi0xLjYtNy4yLThWNS42em0xNC40LjA0djkuNGMwIDUuNDUtMy40ODIgNi44NC01LjUwNCA3LjEzMi40NDYtMS4xNC43MDQtMi40NS43MDQtMy45MzJWNC44eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOCAwIDAgNC44djkuNkMwIDIwLjggNC44IDI0IDguOCAyNGMxLjM0OCAwIDIuNzg2LS4zNjIgNC4xLTEuMDg4bDYuMzAzLTMuNjMzQzIxLjY4NyAxOC4xNTUgMjQgMTUuNjQgMjQgMTEuMlYuOEwyMi40IDAgMTYgNHYxMC40YzAgMS42LS4zIDIuODk4LS43ODUgMy45NDgtMi4wMDItLjI1Ny01LjYxNS0xLjU5Ny01LjYxNS03LjE1Vi44MDJ6bTAgMS43NnY5LjQ0YzAgNS4zNDIgMy4zNDYgNy45IDYuMzEzIDguNTk3LTEuNjE4IDEuOTktNC4wMjUgMi42MDMtNS41MTIgMi42MDMtMi40IDAtNy4yLTEuNi03LjItOFY1LjZ6bTE0LjQuMDR2OS40YzAgNS40NS0zLjQ4MiA2Ljg0LTUuNTA0IDcuMTMyLjQ0Ni0xLjE0LjcwNC0yLjQ1LjcwNC0zLjkzMlY0Ljh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type UdacityLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Udacity, brand colour #02B3E4. */
export function UdacityLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Udacity", style, ...props }: UdacityLogoProps) {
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

export default UdacityLogo;
