// WakaTime logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBhMTIgMTIgMCAxIDAgMCAyNCAxMiAxMiAwIDAgMCAwLTI0bTAgMi44MmE5LjE4IDkuMTggMCAxIDEgMCAxOC4zNiA5LjE4IDkuMTggMCAwIDEgMC0xOC4zNm01LjEgNS4wNmEuOS45IDAgMCAwLS43Ny40NWwtMy4yOCA0LjctLjQtLjYzYS45LjkgMCAwIDAtLjc1LS40NC45LjkgMCAwIDAtLjc5LjVsLS4zNi41OC0xLjk5LTIuOTVBLjkuOSAwIDAgMCA4IDkuNjVjLS41MSAwLS45LjQ1LS45Ljk2YTEgMSAwIDAgMCAuMi42bDIuNzIgMy45N2EuOS45IDAgMCAwIC43OC40Ny45LjkgMCAwIDAgLjc5LS40OWwuMzEtLjUuMzMuNTIuMDguMTMuMDguMDkuMDYuMDUuMTEuMDguMDguMDQuMDkuMDNxLjA4LjAzLjE4LjA0SDEzYTEgMSAwIDAgMCAuNy0uMzVsNC4xLTUuODVhMSAxIDAgMCAwIC4yLS42YzAtLjUtLjM5LS45Ni0uOS0uOTYiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBhMTIgMTIgMCAxIDAgMCAyNCAxMiAxMiAwIDAgMCAwLTI0bTAgMi44MmE5LjE4IDkuMTggMCAxIDEgMCAxOC4zNiA5LjE4IDkuMTggMCAwIDEgMC0xOC4zNm01LjEgNS4wNmEuOS45IDAgMCAwLS43Ny40NWwtMy4yOCA0LjctLjQtLjYzYS45LjkgMCAwIDAtLjc1LS40NC45LjkgMCAwIDAtLjc5LjVsLS4zNi41OC0xLjk5LTIuOTVBLjkuOSAwIDAgMCA4IDkuNjVjLS41MSAwLS45LjQ1LS45Ljk2YTEgMSAwIDAgMCAuMi42bDIuNzIgMy45N2EuOS45IDAgMCAwIC43OC40Ny45LjkgMCAwIDAgLjc5LS40OWwuMzEtLjUuMzMuNTIuMDguMTMuMDguMDkuMDYuMDUuMTEuMDguMDguMDQuMDkuMDNxLjA4LjAzLjE4LjA0SDEzYTEgMSAwIDAgMCAuNy0uMzVsNC4xLTUuODVhMSAxIDAgMCAwIC4yLS42YzAtLjUtLjM5LS45Ni0uOS0uOTYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDEgMCAwIDI0IDEyIDEyIDAgMCAwIDAtMjRtMCAyLjgyYTkuMTggOS4xOCAwIDEgMSAwIDE4LjM2IDkuMTggOS4xOCAwIDAgMSAwLTE4LjM2bTUuMSA1LjA2YS45LjkgMCAwIDAtLjc3LjQ1bC0zLjI4IDQuNy0uNC0uNjNhLjkuOSAwIDAgMC0uNzUtLjQ0LjkuOSAwIDAgMC0uNzkuNWwtLjM2LjU4LTEuOTktMi45NUEuOS45IDAgMCAwIDggOS42NWMtLjUxIDAtLjkuNDUtLjkuOTZhMSAxIDAgMCAwIC4yLjZsMi43MiAzLjk3YS45LjkgMCAwIDAgLjc4LjQ3LjkuOSAwIDAgMCAuNzktLjQ5bC4zMS0uNS4zMy41Mi4wOC4xMy4wOC4wOS4wNi4wNS4xMS4wOC4wOC4wNC4wOS4wM3EuMDguMDMuMTguMDRIMTNhMSAxIDAgMCAwIC43LS4zNWw0LjEtNS44NWExIDEgMCAwIDAgLjItLjZjMC0uNS0uMzktLjk2LS45LS45NiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type WakatimeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** WakaTime, brand colour #000000. */
export function WakatimeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "WakaTime", style, ...props }: WakatimeLogoProps) {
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

export default WakatimeLogo;
