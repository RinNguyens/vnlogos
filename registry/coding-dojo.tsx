// Coding Dojo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgLTUgNDQgNDQiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTS40OC40OGMuMjcuMjYgMS44OCAxLjggMy42IDMuNDJsMy4xIDIuOTNoMi42NHY1LjA1SDguMDRWMTdoMS43OHYxN2g1LjM0VjE3LjA4aDEzLjVWMzRIMzRWMTdoMS43OHYtNS4xMkgzNFY2LjgzaDIuNjVsMy4xLTIuOTMgMy42LTMuNDIuNDgtLjQ4SDB6bTI4LjI3IDguOHYyLjZIMTUuMDhWNi42N2gxMy42N3oiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgLTUgNDQgNDQiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTS40OC40OGMuMjcuMjYgMS44OCAxLjggMy42IDMuNDJsMy4xIDIuOTNoMi42NHY1LjA1SDguMDRWMTdoMS43OHYxN2g1LjM0VjE3LjA4aDEzLjVWMzRIMzRWMTdoMS43OHYtNS4xMkgzNFY2LjgzaDIuNjVsMy4xLTIuOTMgMy42LTMuNDIuNDgtLjQ4SDB6bTI4LjI3IDguOHYyLjZIMTUuMDhWNi42N2gxMy42N3oiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAtNSA0NCA0NCI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNLjQ4LjQ4Yy4yNy4yNiAxLjg4IDEuOCAzLjYgMy40MmwzLjEgMi45M2gyLjY0djUuMDVIOC4wNFYxN2gxLjc4djE3aDUuMzRWMTcuMDhoMTMuNVYzNEgzNFYxN2gxLjc4di01LjEySDM0VjYuODNoMi42NWwzLjEtMi45MyAzLjYtMy40Mi40OC0uNDhIMHptMjguMjcgOC44djIuNkgxNS4wOFY2LjY3aDEzLjY3eiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CodingDojoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Coding Dojo. */
export function CodingDojoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Coding Dojo", style, ...props }: CodingDojoLogoProps) {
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

export default CodingDojoLogo;
