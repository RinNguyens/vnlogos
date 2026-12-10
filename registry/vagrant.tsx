// Vagrant logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2NiI+PHBhdGggZmlsbD0iIzExNTljYyIgZD0ibTIyMS4xMDIgMCAzNC44OTQgMjAuNDEtNTguMTg3IDMzLjg0di4wNGw1OC4xODctMzMuODh2MjQuMjUzTDE3Ny44NjMgMjM2LjI2bC00OS44ODcgMjguOHYuMDA0bC0uMDAzLS4wMDMtLjAwMi4wMDMtLjAwMS0uMDA0LTQ5LjQwNi0yOC41NzlMMCA0NS40MTRWMjAuNDFMMzQuOSAwbDU4LjIzMSAzNC4xNDktLjE5OS4xMTQuMTU1LjA2M3YyMy4wNmwzNC44ODkgODEuNTk2djI3LjI2bC4wMDYtLjAwM3YtMjcuMjU3bDM0LjkzMy04MS41OTZWMzQuMTA1aC4wNDR6TTcxLjU3OSA0Ni41NDggNTguMTkzIDU0LjI1bC0uMDAxLjA0eiIvPjxwYXRoIGZpbGw9IiMxMjdlZmYiIGQ9Im0yMjEuMTAyIDAtNTguMTQzIDM0LjEwNWgtLjA0NHYyMy4yODFsLTM0LjkzMyA4MS41OTZ2MjcuMjU3bC0yMy4yNDkgMTMuNTE4LTQ2LjU0LTEwNC45NjVWNTQuMjVMOTMuMTMgMzQuMTQ5IDM0LjkgMCAwIDIwLjQxdjI1LjAwNGw3OC41NjQgMTkxLjA2NyA0OS40MTIgMjguNTgzdi03MS43ODhsMjMuMjkzLTEzLjUxOS0uMzEtLjE3NiA0Ni44NS0xMDQuNzg5VjU0LjI1bDU4LjE4Ny0zMy44NHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMy41NTYgMCAuMzkyIDEuODQ2VjQuMTFsNy4xMjQgMTcuM0wxMS45OTggMjRsNC41MjMtMi42MTEgNy4wODMtMTcuMzQ1VjEuODQ4bC4wMDQtLjAwMkwyMC40NCAwbC01LjI3NCAzLjA4N3YyLjExMWwtMy4xNjggNy4zODQtMy4xNjQtNy4zODRWMy4xMDlsLS4wMTctLjAwOC4wMTctLjAxeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type VagrantLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Vagrant, brand colour #1868F2. */
export function VagrantLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Vagrant", style, ...props }: VagrantLogoProps) {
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

export default VagrantLogo;
