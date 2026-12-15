// Uptime Kuma logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM1Y2RkOGIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjc2Ljk2QzcuNjkuOTYgMy44MyAzLjIyIDEuNyA2LjczbC0uMTYuMjYtLjEyLjI5Yy0xLjggNC40NC0yLjE5IDkuMTEuNjIgMTIuNDUgMi42NyAzLjE4IDYuMjMgMy4zMyA5LjQ4IDMuMzFzNi4zMi0uNDggOS0yLjAzYzIuMjMtMS4zIDMuNDgtNC4xIDMuNDgtNi40OHMtLjcyLTQuNy0xLjg4LTcuMzRMMjIgNi45M2wtLjE1LS4yNEExMiAxMiAwIDAgMCAxMS43Ni45Nm0wIDMuODZxNC4zOCAwIDYuODIgMy45MiAzLjEgNy4xMiAwIDguOTNjLTMuMTIgMS44LTExLjI0IDIuMzUtMTMuNTctLjQycS0yLjM0LTIuNzggMC04LjUxIDIuMzctMy45MiA2Ljc1LTMuOTIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNzYuOTZDNy42OS45NiAzLjgzIDMuMjIgMS43IDYuNzNsLS4xNi4yNi0uMTIuMjljLTEuOCA0LjQ0LTIuMTkgOS4xMS42MiAxMi40NSAyLjY3IDMuMTggNi4yMyAzLjMzIDkuNDggMy4zMXM2LjMyLS40OCA5LTIuMDNjMi4yMy0xLjMgMy40OC00LjEgMy40OC02LjQ4cy0uNzItNC43LTEuODgtNy4zNEwyMiA2LjkzbC0uMTUtLjI0QTEyIDEyIDAgMCAwIDExLjc2Ljk2bTAgMy44NnE0LjM4IDAgNi44MiAzLjkyIDMuMSA3LjEyIDAgOC45M2MtMy4xMiAxLjgtMTEuMjQgMi4zNS0xMy41Ny0uNDJxLTIuMzQtMi43OCAwLTguNTEgMi4zNy0zLjkyIDYuNzUtMy45MiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type UptimeKumaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Uptime Kuma, brand colour #5CDD8B. */
export function UptimeKumaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Uptime Kuma", style, ...props }: UptimeKumaLogoProps) {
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

export default UptimeKumaLogo;
