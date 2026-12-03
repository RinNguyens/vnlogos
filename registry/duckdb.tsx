// DuckDB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM5NDhiMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBDNS4zNjMgMCAwIDUuMzYzIDAgMTJzNS4zNjMgMTIgMTIgMTIgMTItNS4zNjMgMTItMTJTMTguNjM3IDAgMTIgME05LjUwMiA3LjAzYTQuOTc0IDQuOTc0IDAgMCAxIDQuOTcgNC45NyA0Ljk3NCA0Ljk3NCAwIDAgMS00Ljk3IDQuOTdBNC45NzQgNC45NzQgMCAwIDEgNC41MzIgMTJhNC45NzQgNC45NzQgMCAwIDEgNC45Ny00Ljk3bTYuNTYzIDMuMTgzaDIuMzUxYy45OCAwIDEuNzg3Ljc4MiAxLjc4NyAxLjc2MnMtLjgwNyAxLjc4OS0xLjc4NyAxLjc4OWgtMi4zNTF6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYwMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBDNS4zNjMgMCAwIDUuMzYzIDAgMTJzNS4zNjMgMTIgMTIgMTIgMTItNS4zNjMgMTItMTJTMTguNjM3IDAgMTIgME05LjUwMiA3LjAzYTQuOTc0IDQuOTc0IDAgMCAxIDQuOTcgNC45NyA0Ljk3NCA0Ljk3NCAwIDAgMS00Ljk3IDQuOTdBNC45NzQgNC45NzQgMCAwIDEgNC41MzIgMTJhNC45NzQgNC45NzQgMCAwIDEgNC45Ny00Ljk3bTYuNTYzIDMuMTgzaDIuMzUxYy45OCAwIDEuNzg3Ljc4MiAxLjc4NyAxLjc2MnMtLjgwNyAxLjc4OS0xLjc4NyAxLjc4OWgtMi4zNTF6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjM2MyAwIDAgNS4zNjMgMCAxMnM1LjM2MyAxMiAxMiAxMiAxMi01LjM2MyAxMi0xMlMxOC42MzcgMCAxMiAwTTkuNTAyIDcuMDNhNC45NzQgNC45NzQgMCAwIDEgNC45NyA0Ljk3IDQuOTc0IDQuOTc0IDAgMCAxLTQuOTcgNC45N0E0Ljk3NCA0Ljk3NCAwIDAgMSA0LjUzMiAxMmE0Ljk3NCA0Ljk3NCAwIDAgMSA0Ljk3LTQuOTdtNi41NjMgMy4xODNoMi4zNTFjLjk4IDAgMS43ODcuNzgyIDEuNzg3IDEuNzYycy0uODA3IDEuNzg5LTEuNzg3IDEuNzg5aC0yLjM1MXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type DuckdbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** DuckDB, brand colour #FFF000. */
export function DuckdbLogo({ size = 48, variant = "icon", color = "currentColor", alt = "DuckDB", style, ...props }: DuckdbLogoProps) {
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

export default DuckdbLogo;
