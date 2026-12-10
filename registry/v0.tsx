// v0 logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE0LjA2NiA2LjAyOHYyLjIyaDUuNzI5cS4wNzUtLjAwMS4xNDguMDA1bC01Ljg1MyA1Ljc1MmEyIDIgMCAwIDEtLjAyNC0uMzA5VjguMjQ3aC0yLjM1M3Y1LjQ1YzAgMi4zMjIgMS45MzUgNC4yMjIgNC4yNTggNC4yMjJoNS42NzV2LTIuMjJoLTUuNjc1cS0uMDMgMC0uMDU5LS4wMDNsNS43MjktNS42MjlxLjAwNi4wODIuMDA2LjE2NnY1LjQ2NUgyNHYtNS40NjVhNC4yMDQgNC4yMDQgMCAwIDAtNC4yMDUtNC4yMDV6TTAgOC4yNDVsOC4yOCA5LjI2NmMuODM5Ljk0IDIuMzk2LjM0NiAyLjM5Ni0uOTE0VjguMjQ1SDguMTl2NS40NGwtNC44Ni01LjQ0WiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE0LjA2NiA2LjAyOHYyLjIyaDUuNzI5cS4wNzUtLjAwMS4xNDguMDA1bC01Ljg1MyA1Ljc1MmEyIDIgMCAwIDEtLjAyNC0uMzA5VjguMjQ3aC0yLjM1M3Y1LjQ1YzAgMi4zMjIgMS45MzUgNC4yMjIgNC4yNTggNC4yMjJoNS42NzV2LTIuMjJoLTUuNjc1cS0uMDMgMC0uMDU5LS4wMDNsNS43MjktNS42MjlxLjAwNi4wODIuMDA2LjE2NnY1LjQ2NUgyNHYtNS40NjVhNC4yMDQgNC4yMDQgMCAwIDAtNC4yMDUtNC4yMDV6TTAgOC4yNDVsOC4yOCA5LjI2NmMuODM5Ljk0IDIuMzk2LjM0NiAyLjM5Ni0uOTE0VjguMjQ1SDguMTl2NS40NGwtNC44Ni01LjQ0WiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTQuMDY2IDYuMDI4djIuMjJoNS43MjlxLjA3NS0uMDAxLjE0OC4wMDVsLTUuODUzIDUuNzUyYTIgMiAwIDAgMS0uMDI0LS4zMDlWOC4yNDdoLTIuMzUzdjUuNDVjMCAyLjMyMiAxLjkzNSA0LjIyMiA0LjI1OCA0LjIyMmg1LjY3NXYtMi4yMmgtNS42NzVxLS4wMyAwLS4wNTktLjAwM2w1LjcyOS01LjYyOXEuMDA2LjA4Mi4wMDYuMTY2djUuNDY1SDI0di01LjQ2NWE0LjIwNCA0LjIwNCAwIDAgMC00LjIwNS00LjIwNXpNMCA4LjI0NWw4LjI4IDkuMjY2Yy44MzkuOTQgMi4zOTYuMzQ2IDIuMzk2LS45MTRWOC4yNDVIOC4xOXY1LjQ0bC00Ljg2LTUuNDRaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type V0LogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** v0, brand colour #000000. */
export function V0Logo({ size = 48, variant = "icon", color = "currentColor", alt = "v0", style, ...props }: V0LogoProps) {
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

export default V0Logo;
