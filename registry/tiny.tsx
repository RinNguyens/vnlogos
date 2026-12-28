// Tiny logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMTIuOCAwYzEuMTIgMCAxLjY4IDAgMi4xLjIycS41OS4zLjg4Ljg3Yy4yMi40My4yMi45OS4yMiAyLjExdjkuNmMwIDEuMTIgMCAxLjY4LS4yMiAyLjFhMiAyIDAgMCAxLS44Ny44OGMtLjQzLjIyLS45OS4yMi0yLjExLjIySDMuMmMtMS4xMiAwLTEuNjggMC0yLjEtLjIyYTIgMiAwIDAgMS0uODgtLjg3QzAgMTQuNDggMCAxMy45MiAwIDEyLjhWMy4yYzAtMS4xMiAwLTEuNjguMjItMi4xYTIgMiAwIDAgMSAuODctLjg4QzEuNTIgMCAyLjA4IDAgMy4yIDB6TTIgMTFoNC4yNWMuMTQgMCAuMjUuMTEuMjUuMjVWMTRoM3YtMi43NXEuMDItLjIzLjI1LS4yNUgxNFY4SDJ6IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiI+PHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMTIuOCAwYzEuMTIgMCAxLjY4IDAgMi4xLjIycS41OS4zLjg4Ljg3Yy4yMi40My4yMi45OS4yMiAyLjExdjkuNmMwIDEuMTIgMCAxLjY4LS4yMiAyLjFhMiAyIDAgMCAxLS44Ny44OGMtLjQzLjIyLS45OS4yMi0yLjExLjIySDMuMmMtMS4xMiAwLTEuNjggMC0yLjEtLjIyYTIgMiAwIDAgMS0uODgtLjg3QzAgMTQuNDggMCAxMy45MiAwIDEyLjhWMy4yYzAtMS4xMiAwLTEuNjguMjItMi4xYTIgMiAwIDAgMSAuODctLjg4QzEuNTIgMCAyLjA4IDAgMy4yIDB6TTIgMTFoNC4yNWMuMTQgMCAuMjUuMTEuMjUuMjVWMTRoM3YtMi43NXEuMDItLjIzLjI1LS4yNUgxNFY4SDJ6IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMi44IDBjMS4xMiAwIDEuNjggMCAyLjEuMjJxLjU5LjMuODguODdjLjIyLjQzLjIyLjk5LjIyIDIuMTF2OS42YzAgMS4xMiAwIDEuNjgtLjIyIDIuMWEyIDIgMCAwIDEtLjg3Ljg4Yy0uNDMuMjItLjk5LjIyLTIuMTEuMjJIMy4yYy0xLjEyIDAtMS42OCAwLTIuMS0uMjJhMiAyIDAgMCAxLS44OC0uODdDMCAxNC40OCAwIDEzLjkyIDAgMTIuOFYzLjJjMC0xLjEyIDAtMS42OC4yMi0yLjFhMiAyIDAgMCAxIC44Ny0uODhDMS41MiAwIDIuMDggMCAzLjIgMHpNMiAxMWg0LjI1Yy4xNCAwIC4yNS4xMS4yNS4yNVYxNGgzdi0yLjc1cS4wMi0uMjMuMjUtLjI1SDE0VjhIMnoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type TinyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Tiny, brand colour #000000. */
export function TinyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Tiny", style, ...props }: TinyLogoProps) {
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

export default TinyLogo;
