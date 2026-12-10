// Binance logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmMGI5MGIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTE2LjYyNCAxMy45MiAyLjcxOCAyLjcxNi03LjM1MyA3LjM1My03LjM1My03LjM1MiAyLjcxNy0yLjcxNyA0LjYzNiA0LjY2em00LjYzNy00LjYzNkwyNCAxMmwtMi43MTUgMi43MTZMMTguNTY4IDEyem0tOS4yNzIgMCAyLjcxNiAyLjY5Mi0yLjcxNyAyLjcxN0w5LjI3MiAxMnptLTkuMjczIDBMNS40MSAxMmwtMi42OTIgMi42OTJMMCAxMnpNMTEuOTkuMDEybDcuMzUgNy4zMjgtMi43MTcgMi43MTVMMTEuOTkgNS40MmwtNC42MzYgNC42Ni0yLjcxNy0yLjcxNnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTYuNjI0IDEzLjkyIDIuNzE4IDIuNzE2LTcuMzUzIDcuMzUzLTcuMzUzLTcuMzUyIDIuNzE3LTIuNzE3IDQuNjM2IDQuNjZ6bTQuNjM3LTQuNjM2TDI0IDEybC0yLjcxNSAyLjcxNkwxOC41NjggMTJ6bS05LjI3MiAwIDIuNzE2IDIuNjkyLTIuNzE3IDIuNzE3TDkuMjcyIDEyem0tOS4yNzMgMEw1LjQxIDEybC0yLjY5MiAyLjY5MkwwIDEyek0xMS45OS4wMTJsNy4zNSA3LjMyOC0yLjcxNyAyLjcxNUwxMS45OSA1LjQybC00LjYzNiA0LjY2LTIuNzE3LTIuNzE2eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type BinanceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Binance, brand colour #F0B90B. */
export function BinanceLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Binance", style, ...props }: BinanceLogoProps) {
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

export default BinanceLogo;
