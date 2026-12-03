// Keras logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNkMDAwMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTI0IDBIMHYyNGgyNHpNOC40NSA1LjE2bC4yLjE3djYuMjRsNi40Ni02LjQ1aDEuOTZsLjIuNC01LjE0IDUuMSA1LjQ3IDcuOTQtLjIuM2gtMS45NGwtNC42NS02Ljg4LTIuMTYgMi4wOHY0LjZsLS4xOS4ySDdsLS4yLS4yVjUuMzNsLjE3LS4xN3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMEgwdjI0aDI0ek04LjQ1IDUuMTZsLjIuMTd2Ni4yNGw2LjQ2LTYuNDVoMS45NmwuMi40LTUuMTQgNS4xIDUuNDcgNy45NC0uMi4zaC0xLjk0bC00LjY1LTYuODgtMi4xNiAyLjA4djQuNmwtLjE5LjJIN2wtLjItLjJWNS4zM2wuMTctLjE3eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type KerasLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Keras, brand colour #D00000. */
export function KerasLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Keras", style, ...props }: KerasLogoProps) {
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

export default KerasLogo;
