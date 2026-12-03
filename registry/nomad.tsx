// Nomad logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NiI+PHRpdGxlPk5vbWFkPC90aXRsZT48cGF0aCBmaWxsPSIjMDBjYThlIiBkPSJNMTI4LjA0NCAwIDAgNzMuODY1djE0Ny43NzNsMTI3Ljk1NiA3My44NjVMMjU2IDIyMS42MzhWNzMuODY1em01Ny4xMjMgMTYyLjU4Mi0zNC4wOTggMTkuNjg1LTQxLjIxNy0yMi41NDJ2NDcuMTA1TDcxLjE0IDIzMS4zOTN2LTk4LjQyOGwzMC43Ni0xOC44MDYgNDIuNjIyIDIyLjQ1M1Y4OC41NDFsNDAuNjQ1LTI0LjQzMXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTIuMDA0IDAtMTAuNCA2djEybDEwLjM5MiA2IDEwLjQtNlY2em00LjYzOSAxMy4yMDQtMi43NyAxLjYtMy4zNDctMS44MzJ2My44MjZsLTMuMTQ0IDEuOTk1VjEwLjhMOS44OCA5LjI3MmwzLjQ2MiAxLjgyM1Y3LjE5MWwzLjMwMS0xLjk4NHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type NomadLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Nomad, brand colour #00CA8E. */
export function NomadLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Nomad", style, ...props }: NomadLogoProps) {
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

export default NomadLogo;
