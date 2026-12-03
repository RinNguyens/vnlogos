// Hetzner logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNkNTBjMmQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMHYyNGgyNFYwem00LjYwMiA0LjAyNWgyLjI0NGMuNTA5IDAgLjcxNi4yMTUuNzE2LjcxN3Y1LjY0aDguODgzdi01LjY0YzAtLjUwOS4yMTUtLjcxNy43MTctLjcxN2gyLjIyOWMuNSAwIC43MS4yMy43MjQuNzE3djE0LjUxNmMwIC41MDktLjIxNS43MTctLjcxNy43MTdoLTIuMjNjLS41MSAwLS43MTctLjIxNS0uNzE3LS43MTd2LTUuNzM1SDcuNTYydjUuNzM1YzAgLjUxNi0uMjE1LjcxNy0uNzE2LjcxN0g0LjYwMmMtLjUxIDAtLjcxNy0uMjA4LS43MTctLjcxN1Y0Ljc0MmMwLS41MDkuMjA3LS43MTcuNzE3LS43MTciLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAwdjI0aDI0VjB6bTQuNjAyIDQuMDI1aDIuMjQ0Yy41MDkgMCAuNzE2LjIxNS43MTYuNzE3djUuNjRoOC44ODN2LTUuNjRjMC0uNTA5LjIxNS0uNzE3LjcxNy0uNzE3aDIuMjI5Yy41IDAgLjcxLjIzLjcyNC43MTd2MTQuNTE2YzAgLjUwOS0uMjE1LjcxNy0uNzE3LjcxN2gtMi4yM2MtLjUxIDAtLjcxNy0uMjE1LS43MTctLjcxN3YtNS43MzVINy41NjJ2NS43MzVjMCAuNTE2LS4yMTUuNzE3LS43MTYuNzE3SDQuNjAyYy0uNTEgMC0uNzE3LS4yMDgtLjcxNy0uNzE3VjQuNzQyYzAtLjUwOS4yMDctLjcxNy43MTctLjcxNyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type HetznerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Hetzner, brand colour #D50C2D. */
export function HetznerLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Hetzner", style, ...props }: HetznerLogoProps) {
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

export default HetznerLogo;
