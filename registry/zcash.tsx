// Zcash logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NSA2NSI+PGNpcmNsZSBjeD0iMzIuNSIgY3k9IjMyLjUiIHI9IjMyLjUiIGZpbGw9IiNGM0I3MjQiLz48cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyMSAxMykiIGQ9Ik04LjU5MSwwVjUuMTQ2SDB2Ni4ySDEzLjMzTDAsMjguOTc0djQuNjY3SDguNTkxdjUuMTEzSDEzLjg3VjMzLjY0MUgyMi40NnYtNi4ySDkuMTMxTDIyLjQ2LDkuODEzVjUuMTQ2SDEzLjg3VjBaIiBmaWxsPSIjRkZGRkZGIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NSA2NSIgZmlsbD0iY3VycmVudENvbG9yIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDMyLjVhMzIuNSAzMi41IDAgMSAwIDY1IDBhMzIuNSAzMi41IDAgMSAwLTY1IDBaIi8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyMSAxMykiIGQ9Ik04LjU5MSwwVjUuMTQ2SDB2Ni4yaDEzLjMzTDAsMjguOTc0djQuNjY3SDguNTkxdjUuMTEzSDEzLjg3VjMzLjY0MUgyMi40NnYtNi4ySDkuMTMxTDIyLjQ2LDkuODEzVjUuMTQ2SDEzLjg3VjBaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ZcashLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Zcash, brand colour #F3B724. */
export function ZcashLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Zcash", style, ...props }: ZcashLogoProps) {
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

export default ZcashLogo;
