// OVH logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxMjNmNmQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTE5Ljg4MSAxMC4wOTUgMi41NjMtNC40NUExMS45MyAxMS45MyAwIDAgMSAyNCAxMS41NTVjMCAyLjg4LTEuMDE3IDUuNTIzLTIuNzEgNy41OTRoLTYuNjJsMi4wNC0zLjU0MWgtMi42OTZsMy4xNzYtNS41MTN6bS0yLjMyLTUuMjQzTDkuMzMzIDE5LjE0bC4wMDMuMDA5SDIuNzA5QTExLjk1IDExLjk1IDAgMCAxIDAgMTEuNTU1YzAtMi4xNTIuNTctNC4xNyAxLjU2MS01LjkxOEw1Ljg1NSAxMy4xIDEwLjYgNC44NTJ6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxZDY1YWYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTE5Ljg4MSAxMC4wOTUgMi41NjMtNC40NUExMS45MyAxMS45MyAwIDAgMSAyNCAxMS41NTVjMCAyLjg4LTEuMDE3IDUuNTIzLTIuNzEgNy41OTRoLTYuNjJsMi4wNC0zLjU0MWgtMi42OTZsMy4xNzYtNS41MTN6bS0yLjMyLTUuMjQzTDkuMzMzIDE5LjE0bC4wMDMuMDA5SDIuNzA5QTExLjk1IDExLjk1IDAgMCAxIDAgMTEuNTU1YzAtMi4xNTIuNTctNC4xNyAxLjU2MS01LjkxOEw1Ljg1NSAxMy4xIDEwLjYgNC44NTJ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTkuODgxIDEwLjA5NSAyLjU2My00LjQ1QTExLjkzIDExLjkzIDAgMCAxIDI0IDExLjU1NWMwIDIuODgtMS4wMTcgNS41MjMtMi43MSA3LjU5NGgtNi42MmwyLjA0LTMuNTQxaC0yLjY5NmwzLjE3Ni01LjUxM3ptLTIuMzItNS4yNDNMOS4zMzMgMTkuMTRsLjAwMy4wMDlIMi43MDlBMTEuOTUgMTEuOTUgMCAwIDEgMCAxMS41NTVjMC0yLjE1Mi41Ny00LjE3IDEuNTYxLTUuOTE4TDUuODU1IDEzLjEgMTAuNiA0Ljg1MnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type OvhLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** OVH, brand colour #123F6D. */
export function OvhLogo({ size = 48, variant = "icon", color = "currentColor", alt = "OVH", style, ...props }: OvhLogoProps) {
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

export default OvhLogo;
