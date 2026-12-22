// Bittensor logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMSAyMyIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTIuNTMgMTcuNzgzdi05LjA4YTQuMTQ0IDQuMTQ0IDAgMCAwLTQuMTQtNC4xMTd2MTQuNTExYTMuOCAzLjggMCAwIDAgMy45NiAzLjg0MSA0LjI4IDQuMjggMCAwIDAgMi44MTYtLjgxNmMtMi4zOS0uMjUzLTIuNjM1LTEuNjkzLTIuNjM1LTQuMzM5Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMy43NzUuNzg3QTMuOCAzLjggMCAwIDAgMCA0LjU4N2gxNi44OTNhMy44IDMuOCAwIDAgMCAzLjc3NS0zLjh6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMSAyMyIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iI0ZGRkZGRiIgZD0iTTEyLjUzIDE3Ljc4M3YtOS4wOGE0LjE0NCA0LjE0NCAwIDAgMC00LjE0LTQuMTE3djE0LjUxMWEzLjggMy44IDAgMCAwIDMuOTYgMy44NDEgNC4yOCA0LjI4IDAgMCAwIDIuODE2LS44MTZjLTIuMzktLjI1My0yLjYzNS0xLjY5My0yLjYzNS00LjMzOSIvPjxwYXRoIGZpbGw9IiNGRkZGRkYiIGQ9Ik0zLjc3NS43ODdBMy44IDMuOCAwIDAgMCAwIDQuNTg3aDE2Ljg5M2EzLjggMy44IDAgMCAwIDMuNzc1LTMuOHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMSAyMyIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTIuNTMgMTcuNzgzdi05LjA4YTQuMTQ0IDQuMTQ0IDAgMCAwLTQuMTQtNC4xMTd2MTQuNTExYTMuOCAzLjggMCAwIDAgMy45NiAzLjg0MSA0LjI4IDQuMjggMCAwIDAgMi44MTYtLjgxNmMtMi4zOS0uMjUzLTIuNjM1LTEuNjkzLTIuNjM1LTQuMzM5Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMy43NzUuNzg3QTMuOCAzLjggMCAwIDAgMCA0LjU4N2gxNi44OTNhMy44IDMuOCAwIDAgMCAzLjc3NS0zLjh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type BittensorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bittensor, brand colour #000000. */
export function BittensorLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bittensor", style, ...props }: BittensorLogoProps) {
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

export default BittensorLogo;
