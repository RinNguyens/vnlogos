// DuckDB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM5NDhiMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBhMTEuOTkgMTEuOTkgMCAxIDAgMCAyNCAxMS45OSAxMS45OSAwIDEgMCAwLTI0TTkuNSA3LjAzQTQuOTcgNC45NyAwIDAgMSAxNC40NyAxMmE0Ljk3IDQuOTcgMCAwIDEtNC45NyA0Ljk3QTQuOTcgNC45NyAwIDAgMSA0LjUzIDEyIDQuOTcgNC45NyAwIDAgMSA5LjUgNy4wM202LjU2IDMuMThoMi4zNmExLjc3IDEuNzcgMCAxIDEgMCAzLjU1aC0yLjM2eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYwMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBhMTEuOTkgMTEuOTkgMCAxIDAgMCAyNCAxMS45OSAxMS45OSAwIDEgMCAwLTI0TTkuNSA3LjAzQTQuOTcgNC45NyAwIDAgMSAxNC40NyAxMmE0Ljk3IDQuOTcgMCAwIDEtNC45NyA0Ljk3QTQuOTcgNC45NyAwIDAgMSA0LjUzIDEyIDQuOTcgNC45NyAwIDAgMSA5LjUgNy4wM202LjU2IDMuMThoMi4zNmExLjc3IDEuNzcgMCAxIDEgMCAzLjU1aC0yLjM2eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMS45OSAxMS45OSAwIDEgMCAwIDI0IDExLjk5IDExLjk5IDAgMSAwIDAtMjRNOS41IDcuMDNBNC45NyA0Ljk3IDAgMCAxIDE0LjQ3IDEyYTQuOTcgNC45NyAwIDAgMS00Ljk3IDQuOTdBNC45NyA0Ljk3IDAgMCAxIDQuNTMgMTIgNC45NyA0Ljk3IDAgMCAxIDkuNSA3LjAzbTYuNTYgMy4xOGgyLjM2YTEuNzcgMS43NyAwIDEgMSAwIDMuNTVoLTIuMzZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
