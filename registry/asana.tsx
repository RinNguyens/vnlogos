// Asana logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzNyI+PHRpdGxlPkFzYW5hPC90aXRsZT48cGF0aCBmaWxsPSIjZjA2YTZhIiBkPSJNMjAwLjMyNSAxMjUuMjdjLTMwLjc0OSAwLTU1LjY3NSAyNC45MjctNTUuNjc1IDU1LjY3N3MyNC45MjYgNTUuNjc3IDU1LjY3NSA1NS42NzdTMjU2IDIxMS42OTYgMjU2IDE4MC45NDdjMC0zMC43NS0yNC45MjYtNTUuNjc3LTU1LjY3NS01NS42NzdtLTE0NC42NS4wMDVDMjQuOTI3IDEyNS4yNzUgMCAxNTAuMTk3IDAgMTgwLjk0N3MyNC45MjcgNTUuNjc3IDU1LjY3NSA1NS42NzdjMzAuNzUgMCA1NS42NzgtMjQuOTI4IDU1LjY3OC01NS42NzcgMC0zMC43NS0yNC45MjgtNTUuNjcyLTU1LjY3OC01NS42NzJtMTI4LTY5LjZjMCAzMC43NS0yNC45MjcgNTUuNjgtNTUuNjc0IDU1LjY4LTMwLjc1IDAtNTUuNjc2LTI0LjkzLTU1LjY3Ni01NS42OEM3Mi4zMjUgMjQuOTI4IDk3LjI1IDAgMTI4IDBjMzAuNzQ3IDAgNTUuNjczIDI0LjkzIDU1LjY3MyA1NS42NzQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguNzggMTIuNjUzYTUuMjIgNS4yMiAwIDEgMCAwIDEwLjQ0IDUuMjIgNS4yMiAwIDAgMCAwLTEwLjQ0bS0xMy41NiAwYTUuMjIgNS4yMiAwIDEgMCAuMDAxIDEwLjQzOSA1LjIyIDUuMjIgMCAwIDAtLjAwMS0xMC40MzltMTItNi41MjVhNS4yMiA1LjIyIDAgMSAxLTEwLjQ0IDAgNS4yMiA1LjIyIDAgMCAxIDEwLjQ0IDAiLz48L3N2Zz4K\") center / contain no-repeat";

export type AsanaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Asana, brand colour #F06A6A. */
export function AsanaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Asana", style, ...props }: AsanaLogoProps) {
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

export default AsanaLogo;
