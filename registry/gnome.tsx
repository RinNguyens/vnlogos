// GNOME logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxNSI+PHRpdGxlPkdOT01FPC90aXRsZT48cGF0aCBkPSJNMjEwLjcgMTM2LjdjMTAuNiA2My0xNTAuNCA4Ni4xLTg5LjggMTMyLjMgMTkgMTQuNSAzOC41IDMuNCAzNS41LTE5LjEtMi40LTE4LjggNjYtMzAuMiA2MC42LTEuOC03IDM3LjItNDQuNSA2Ni42LTc3IDY2LjYtNjYuMSAwLTEyOS40LTc2LjktMTE3LTEzMi4zIDE4LjItODIgMTc4LjgtOTggMTg3LjctNDUuN00zMC41IDEyOWMtMTQgNi4yLTQ1LjctMzMuNC0yMi00OS44czM1LjkgNDMuNyAyMiA0OS44bTM5LjMtMzEuNGMtMTYuNiAzLjQtNDEuNy00Ny0xMi4xLTU5LjNzMjguNiA1NiAxMiA1OS4zTTIyOSAwYzY1LjUgMC00IDkzLjItNDAuOSA5My4yLTM2LjggMC0yNC41LTkzLjIgNDEtOTMuMk0xMjAuMiA4MS43Yy0xOS42LTEuMi0zMi42LTY1LjMgNC4zLTcwIDM2LjgtNC44IDE1LjMgNzEuMi00LjMgNzAiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxNSI+PHRpdGxlPkdOT01FPC90aXRsZT48cGF0aCBkPSJNMjEwLjcgMTM2LjdjMTAuNiA2My0xNTAuNCA4Ni4xLTg5LjggMTMyLjMgMTkgMTQuNSAzOC41IDMuNCAzNS41LTE5LjEtMi40LTE4LjggNjYtMzAuMiA2MC42LTEuOC03IDM3LjItNDQuNSA2Ni42LTc3IDY2LjYtNjYuMSAwLTEyOS40LTc2LjktMTE3LTEzMi4zIDE4LjItODIgMTc4LjgtOTggMTg3LjctNDUuN00zMC41IDEyOWMtMTQgNi4yLTQ1LjctMzMuNC0yMi00OS44czM1LjkgNDMuNyAyMiA0OS44bTM5LjMtMzEuNGMtMTYuNiAzLjQtNDEuNy00Ny0xMi4xLTU5LjNzMjguNiA1NiAxMiA1OS4zTTIyOSAwYzY1LjUgMC00IDkzLjItNDAuOSA5My4yLTM2LjggMC0yNC41LTkzLjIgNDEtOTMuMk0xMjAuMiA4MS43Yy0xOS42LTEuMi0zMi42LTY1LjMgNC4zLTcwIDM2LjgtNC44IDE1LjMgNzEuMi00LjMgNzAiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTkuNyAwYy00Ljk5IDAtNS45MiA3LjExLTMuMTIgNy4xMUMxOS40IDcuMTEgMjQuNyAwIDE5LjcgME0xMiAuODdsLS4yNS4wMmMtMi44MS4zNi0xLjgyIDUuMjUtLjMyIDUuMzQgMS40NS4wOSAzLjAzLTUuMzUuNTctNS4zNk03LjEyIDIuOGExIDEgMCAwIDAtLjQ4LjEyYy0yLjI2LjkzLS4zNSA0Ljc3LjkyIDQuNTIgMS4xNi0uMjQgMS4zMi00LjY4LS40NC00LjY0bS0zLjYgMy4wMmExIDEgMCAwIDAtLjYzLjIxYy0xLjggMS4yNS42IDQuMjcgMS42NyAzLjguOTMtLjQuMzQtMy45Ni0xLjA0LTQuMDFtMTAuMDQgMi4zYy0zLjg0LjA0LTguNzIgMS45OS05LjU3IDUuOEMzLjA0IDE4LjEzIDcuODggMjQgMTIuOSAyNGMyLjQ4IDAgNS4zNC0yLjI0IDUuODgtNS4wOC40LTIuMTYtNC44MS0xLjMtNC42Mi4xNC4yMiAxLjcyLTEuMjYgMi41Ni0yLjcxIDEuNDVDNi44MyAxNyAxOS4xIDE1LjI0IDE4LjMgMTAuNDNjLS4yNi0xLjU2LTIuMjktMi4zMi00Ljc1LTIuMyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GnomeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** GNOME, brand colour #4A86CF. */
export function GnomeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "GNOME", style, ...props }: GnomeLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default GnomeLogo;
