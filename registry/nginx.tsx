// NGINX logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MSI+PHBhdGggZmlsbD0iIzAwOTYzOSIgZD0iTTIgMjE4LjJxMi4xIDMuNCA1LjYgNS40bDExMyA2NS4yYTE0IDE0IDAgMCAwIDE1IDBsMTEzLTY1LjJjNC42LTIuNiA3LjQtNy42IDcuNC0xM1Y4MC4zYzAtNS40LTIuOC0xMC40LTcuNS0xM0wxMzUuNSAyYTE0IDE0IDAgMCAwLTE1IDBMNy43IDY3LjJhMTUgMTUgMCAwIDAtNy42IDEzdjEzMC41cTAgMy45IDIgNy41Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTkxLjggMTk1LjJhMTQuNSAxNC41IDAgMCAxLTE0LjUgMTQuNSAxNC41IDE0LjUgMCAwIDEtMTQuNS0xNC41Vjk1LjVjMC03LjcgNi45LTE0IDE2LjQtMTRBMjYgMjYgMCAwIDEgOTkgOTAuM2w0LjQgNS4yIDYwLjggNzIuN1Y5NS44YTE0LjUgMTQuNSAwIDAgMSAxNC41LTE0LjUgMTQuNSAxNC41IDAgMCAxIDE0LjUgMTQuNXY5OS42YzAgNy44LTYuOSAxNC4xLTE2LjQgMTQuMWEyNiAyNiAwIDAgMS0xOS44LTguOEw5MS44IDEyM3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMCAxLjYwNSA2djEyTDEyIDI0bDEwLjM5NS02VjZ6bTYgMTYuNTljMCAuNzA1LS42NDYgMS4yOS0xLjUyOSAxLjI5LS42MzEgMC0xLjM1MS0uMjU1LTEuODAxLS44MWwtNi03LjE0MXY2LjY2YzAgLjcyMS0uNTcgMS4yOS0xLjI3NCAxLjI5SDcuMzJjLS43MjEgMC0xLjI5LS42LTEuMjktMS4yOVY3LjQxYzAtLjcwNS42My0xLjI5IDEuNS0xLjI5LjY0NiAwIDEuMzguMjU1IDEuODMuODFsNS45NyA3LjE0MVY3LjQxYzAtLjcyMS42LTEuMjkgMS4yOS0xLjI5aC4wNzVjLjcyIDAgMS4yOS42IDEuMjkgMS4yOXY5LjE4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type NginxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** NGINX, brand colour #009639. */
export function NginxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "NGINX", style, ...props }: NginxLogoProps) {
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

export default NginxLogo;
