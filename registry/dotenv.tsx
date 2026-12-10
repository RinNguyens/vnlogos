// dotenv logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNlY2Q1M2YiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTI0IDB2MjRIMFYwek0xMC45MzMgMTUuODlINi44NHY1LjUyaDQuMTk4di0uOTNINy45NTV2LTEuNTAzaDIuNzd2LS45M2gtMi43N3YtMS4yMjRoMi45Nzh6bTIuMTQ2IDBoLTEuMDg0djUuNTJoMS4wMzV2LTMuNmwyLjIyNiAzLjZoMS4xMTh2LTUuNTJoLTEuMDM2djMuNjg2em01LjExNyAwaC0xLjIwOGwxLjk3MyA1LjUyaDEuMTlsMS45NzYtNS41MmgtMS4xODJsLTEuMzUyIDQuMDg1ek01LjQgMTkuNjhIMy43MnYxLjY4SDUuNHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMHYyNEgwVjB6TTEwLjkzMyAxNS44OUg2Ljg0djUuNTJoNC4xOTh2LS45M0g3Ljk1NXYtMS41MDNoMi43N3YtLjkzaC0yLjc3di0xLjIyNGgyLjk3OHptMi4xNDYgMGgtMS4wODR2NS41MmgxLjAzNXYtMy42bDIuMjI2IDMuNmgxLjExOHYtNS41MmgtMS4wMzZ2My42ODZ6bTUuMTE3IDBoLTEuMjA4bDEuOTczIDUuNTJoMS4xOWwxLjk3Ni01LjUyaC0xLjE4MmwtMS4zNTIgNC4wODV6TTUuNCAxOS42OEgzLjcydjEuNjhINS40eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type DotenvLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** dotenv, brand colour #ECD53F. */
export function DotenvLogo({ size = 48, variant = "icon", color = "currentColor", alt = "dotenv", style, ...props }: DotenvLogoProps) {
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

export default DotenvLogo;
