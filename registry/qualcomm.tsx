// Qualcomm logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzMjUzZGMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBBMTAuMyAxMC4zIDAgMCAwIDEuNTggMTAuNDdjMCA2IDQuNjUgMTAuNDggMTAuNDIgMTAuNDhxMS40OCAwIDIuODQtLjM5bDEuMTMgMi45MmMuMTIuMzIuMzUuNTIuNzcuNTJoMS44Yy40MyAwIC43NS0uMjguNTUtLjgzbC0xLjQ3LTMuODJhMTAuNCAxMC40IDAgMCAwIDQuOC04LjlDMjIuNDIgNC41IDE3Ljc3IDAgMTIgMG00LjU0IDE2LjU2LTEuMzItMy40MmEuODUuODUgMCAwIDAtLjg1LS41NWgtMS43MmMtLjQzIDAtLjc3LjI5LS41Ny44NGwxLjc0IDQuNDhhNyA3IDAgMCAxLTEuODIuMjJjLTQuMjIgMC03LjIyLTMuMzItNy4yMi03LjY1czMtNy42NiA3LjIyLTcuNjYgNy4yMiAzLjMyIDcuMjIgNy42NWMwIDIuNTQtMS4wMiA0LjctMi42OCA2LjEiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEExMC4zIDEwLjMgMCAwIDAgMS41OCAxMC40N2MwIDYgNC42NSAxMC40OCAxMC40MiAxMC40OHExLjQ4IDAgMi44NC0uMzlsMS4xMyAyLjkyYy4xMi4zMi4zNS41Mi43Ny41MmgxLjhjLjQzIDAgLjc1LS4yOC41NS0uODNsLTEuNDctMy44MmExMC40IDEwLjQgMCAwIDAgNC44LTguOUMyMi40MiA0LjUgMTcuNzcgMCAxMiAwbTQuNTQgMTYuNTYtMS4zMi0zLjQyYS44NS44NSAwIDAgMC0uODUtLjU1aC0xLjcyYy0uNDMgMC0uNzcuMjktLjU3Ljg0bDEuNzQgNC40OGE3IDcgMCAwIDEtMS44Mi4yMmMtNC4yMiAwLTcuMjItMy4zMi03LjIyLTcuNjVzMy03LjY2IDcuMjItNy42NiA3LjIyIDMuMzIgNy4yMiA3LjY1YzAgMi41NC0xLjAyIDQuNy0yLjY4IDYuMSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type QualcommLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Qualcomm, brand colour #3253DC. */
export function QualcommLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Qualcomm", style, ...props }: QualcommLogoProps) {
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

export default QualcommLogo;
