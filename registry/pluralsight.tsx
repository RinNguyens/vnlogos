// Pluralsight logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmMTViMmEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE1LjcyIDEuNzU1QzEwLjA4LS4zMDEgMy44MTEgMi42MjUgMS43NzEgOC4yNWMtMi4wNzEgNS42OTkuODU0IDExLjk1NiA2LjQ5NCAxNC4wMSA1LjY1NSAyLjA1NSAxMS45NTYtLjg3IDE0LjAxLTYuNTEgMi4wNTctNS42Ny0uODctMTEuOTM5LTYuNTI0LTEzLjk5NXpNMTIgMjRDNS40IDI0IDAgMTguNiAwIDEyUzUuNCAwIDEyIDBzMTIgNS40IDEyIDEyLTUuNCAxMi0xMiAxMk04LjkyNiA1LjgwNXYxMi4zOTFMMTkuNjggMTJ6bTEuMDQ5IDEuNzY5TDE3LjYyNSAxMmwtNy42NSA0LjQyNnptLTMuNTI2LS40MTl2OS42ODlMMTQuODUgMTJ6bTEuMDUxIDEuOEwxMi44MTEgMTIgNy41IDE1LjA2MVY4LjkzOSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuNzIgMS43NTVDMTAuMDgtLjMwMSAzLjgxMSAyLjYyNSAxLjc3MSA4LjI1Yy0yLjA3MSA1LjY5OS44NTQgMTEuOTU2IDYuNDk0IDE0LjAxIDUuNjU1IDIuMDU1IDExLjk1Ni0uODcgMTQuMDEtNi41MSAyLjA1Ny01LjY3LS44Ny0xMS45MzktNi41MjQtMTMuOTk1ek0xMiAyNEM1LjQgMjQgMCAxOC42IDAgMTJTNS40IDAgMTIgMHMxMiA1LjQgMTIgMTItNS40IDEyLTEyIDEyTTguOTI2IDUuODA1djEyLjM5MUwxOS42OCAxMnptMS4wNDkgMS43NjlMMTcuNjI1IDEybC03LjY1IDQuNDI2em0tMy41MjYtLjQxOXY5LjY4OUwxNC44NSAxMnptMS4wNTEgMS44TDEyLjgxMSAxMiA3LjUgMTUuMDYxVjguOTM5Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type PluralsightLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Pluralsight, brand colour #F15B2A. */
export function PluralsightLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Pluralsight", style, ...props }: PluralsightLogoProps) {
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

export default PluralsightLogo;
