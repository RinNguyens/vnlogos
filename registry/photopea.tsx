// Photopea logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxOGE0OTciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIwLjA5OCAwQTMuOSAzLjkgMCAwIDEgMjQgMy45MDN2MTYuMTk0QTMuOSAzLjkgMCAwIDEgMjAuMDk4IDI0SDYuMzkzbC0uMDUxLTEwLjM0di0uMDc0YzAtMy45MiAzLjExMi03LjA5IDYuOTYzLTcuMDkgMi4zMSAwIDQuMTc3IDEuOTAyIDQuMTc3IDQuMjU0cy0xLjg2NyA0LjI1NC00LjE3NyA0LjI1NGMtLjc3IDAtMS4zOTMtLjYzNC0xLjM5My0xLjQxOHMuNjIzLTEuNDE4IDEuMzkzLTEuNDE4Yy43NjkgMCAxLjM5Mi0uNjM0IDEuMzkyLTEuNDE4cy0uNjIzLTEuNDE4LTEuMzkyLTEuNDE4Yy0yLjMxIDAtNC4xNzggMS45LTQuMTc4IDQuMjUzIDAgMi4zNTIgMS44NjggNC4yNTQgNC4xNzggNC4yNTQgMy44NSAwIDYuOTYyLTMuMTY5IDYuOTYyLTcuMDlTMTcuMTU1IDMuNjYgMTMuMzA1IDMuNjZjLTUuMzkgMC05Ljc1IDQuNDM2LTkuNzUgOS45MjV2LjA4NmwuMDIzIDEwLjMxNUEzLjkgMy45IDAgMCAxIDAgMjAuMDk3VjMuOTAzQTMuOSAzLjkgMCAwIDEgMy45MDIgMHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuMDk4IDBBMy45IDMuOSAwIDAgMSAyNCAzLjkwM3YxNi4xOTRBMy45IDMuOSAwIDAgMSAyMC4wOTggMjRINi4zOTNsLS4wNTEtMTAuMzR2LS4wNzRjMC0zLjkyIDMuMTEyLTcuMDkgNi45NjMtNy4wOSAyLjMxIDAgNC4xNzcgMS45MDIgNC4xNzcgNC4yNTRzLTEuODY3IDQuMjU0LTQuMTc3IDQuMjU0Yy0uNzcgMC0xLjM5My0uNjM0LTEuMzkzLTEuNDE4cy42MjMtMS40MTggMS4zOTMtMS40MThjLjc2OSAwIDEuMzkyLS42MzQgMS4zOTItMS40MThzLS42MjMtMS40MTgtMS4zOTItMS40MThjLTIuMzEgMC00LjE3OCAxLjktNC4xNzggNC4yNTMgMCAyLjM1MiAxLjg2OCA0LjI1NCA0LjE3OCA0LjI1NCAzLjg1IDAgNi45NjItMy4xNjkgNi45NjItNy4wOVMxNy4xNTUgMy42NiAxMy4zMDUgMy42NmMtNS4zOSAwLTkuNzUgNC40MzYtOS43NSA5LjkyNXYuMDg2bC4wMjMgMTAuMzE1QTMuOSAzLjkgMCAwIDEgMCAyMC4wOTdWMy45MDNBMy45IDMuOSAwIDAgMSAzLjkwMiAweiIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
