// Photopea logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxOGE0OTciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIwLjA5OCAwQTMuOSAzLjkgMCAwIDEgMjQgMy45MDN2MTYuMTk0QTMuOSAzLjkgMCAwIDEgMjAuMDk4IDI0SDYuMzkzbC0uMDUxLTEwLjM0di0uMDc0YzAtMy45MiAzLjExMi03LjA5IDYuOTYzLTcuMDkgMi4zMSAwIDQuMTc3IDEuOTAyIDQuMTc3IDQuMjU0cy0xLjg2NyA0LjI1NC00LjE3NyA0LjI1NGMtLjc3IDAtMS4zOTMtLjYzNC0xLjM5My0xLjQxOHMuNjIzLTEuNDE4IDEuMzkzLTEuNDE4Yy43NjkgMCAxLjM5Mi0uNjM0IDEuMzkyLTEuNDE4cy0uNjIzLTEuNDE4LTEuMzkyLTEuNDE4Yy0yLjMxIDAtNC4xNzggMS45LTQuMTc4IDQuMjUzIDAgMi4zNTIgMS44NjggNC4yNTQgNC4xNzggNC4yNTQgMy44NSAwIDYuOTYyLTMuMTY5IDYuOTYyLTcuMDlTMTcuMTU1IDMuNjYgMTMuMzA1IDMuNjZjLTUuMzkgMC05Ljc1IDQuNDM2LTkuNzUgOS45MjV2LjA4NmwuMDIzIDEwLjMxNUEzLjkgMy45IDAgMCAxIDAgMjAuMDk3VjMuOTAzQTMuOSAzLjkgMCAwIDEgMy45MDIgMHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuMSAwQTMuOSAzLjkgMCAwIDEgMjQgMy45djE2LjJhMy45IDMuOSAwIDAgMS0zLjkgMy45SDYuNGwtLjA2LTEwLjM0di0uMDdhNyA3IDAgMCAxIDYuOTctNy4xYzIuMyAwIDQuMTcgMS45IDQuMTcgNC4yNlMxNS42MSAxNSAxMy4zIDE1Yy0uNzcgMC0xLjM5LS42My0xLjM5LTEuNDFzLjYyLTEuNDIgMS40LTEuNDJjLjc2IDAgMS4zOS0uNjQgMS4zOS0xLjQycy0uNjMtMS40Mi0xLjQtMS40MmE0LjIgNC4yIDAgMCAwLTQuMTcgNC4yNiA0LjIgNC4yIDAgMCAwIDQuMTcgNC4yNSA3LjAzIDcuMDMgMCAwIDAgNi45Ny03LjEgNyA3IDAgMCAwLTYuOTYtNy4wOCA5LjgzIDkuODMgMCAwIDAtOS43NiA5Ljkzdi4wOEwzLjU4IDI0QTMuOSAzLjkgMCAwIDEgMCAyMC4wOVYzLjlBMy45IDMuOSAwIDAgMSAzLjkgMHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type PhotopeaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Photopea, brand colour #18A497. */
export function PhotopeaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Photopea", style, ...props }: PhotopeaLogoProps) {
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

export default PhotopeaLogo;
