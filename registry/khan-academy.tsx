// Khan Academy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxNGJmOTYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIxLjcyNCA0Ljk3MyAxMy40MTguMzI4YTMuMjEgMy4yMSAwIDAgMC0yLjgyOCAwTDIuMjc2IDQuOTczQTMuMDUgMy4wNSAwIDAgMCAuODYyIDcuMzcxdjkuMjU2YTMuMDUgMy4wNSAwIDAgMCAxLjQxNCAyLjRsOC4zMDYgNC42NDVhMy4yMSAzLjIxIDAgMCAwIDIuODI4IDBsOC4zMTQtNC42NDVhMy4wNSAzLjA1IDAgMCAwIDEuNDE0LTIuNFY3LjM3M2EzLjA1IDMuMDUgMCAwIDAtMS40MTQtMi40TTEyIDQuOTIxYTIuNTcxIDIuNTcxIDAgMSAxIC4wMDEgNS4xNDNBMi41NzEgMi41NzEgMCAwIDEgMTIgNC45MnptMy4wOTQgMTMuNjI3YTkuMSA5LjEgMCAwIDEtMy4xMDMuNTQ5IDkgOSAwIDAgMS0zLjA3Ni0uNTUgOC40OSA4LjQ5IDAgMCAxLTUuNDg2LTcuOTg3di0uODU3YzQuNjQ2LjAxNyA4LjA3NCAzLjgyMyA4LjA3NCA4LjUxdi4xOThoLjkyNnYtLjE5N2MwLTQuNjg4IDMuNDQ1LTguNTEgOC4wNTYtOC41MS4wMjYuMjkuMDQzLjU4Mi4wODYuODU2YTguNSA4LjUgMCAwIDEtNS40NzcgNy45ODgiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNzI0IDQuOTczIDEzLjQxOC4zMjhhMy4yMSAzLjIxIDAgMCAwLTIuODI4IDBMMi4yNzYgNC45NzNBMy4wNSAzLjA1IDAgMCAwIC44NjIgNy4zNzF2OS4yNTZhMy4wNSAzLjA1IDAgMCAwIDEuNDE0IDIuNGw4LjMwNiA0LjY0NWEzLjIxIDMuMjEgMCAwIDAgMi44MjggMGw4LjMxNC00LjY0NWEzLjA1IDMuMDUgMCAwIDAgMS40MTQtMi40VjcuMzczYTMuMDUgMy4wNSAwIDAgMC0xLjQxNC0yLjRNMTIgNC45MjFhMi41NzEgMi41NzEgMCAxIDEgLjAwMSA1LjE0M0EyLjU3MSAyLjU3MSAwIDAgMSAxMiA0Ljkyem0zLjA5NCAxMy42MjdhOS4xIDkuMSAwIDAgMS0zLjEwMy41NDkgOSA5IDAgMCAxLTMuMDc2LS41NSA4LjQ5IDguNDkgMCAwIDEtNS40ODYtNy45ODd2LS44NTdjNC42NDYuMDE3IDguMDc0IDMuODIzIDguMDc0IDguNTF2LjE5OGguOTI2di0uMTk3YzAtNC42ODggMy40NDUtOC41MSA4LjA1Ni04LjUxLjAyNi4yOS4wNDMuNTgyLjA4Ni44NTZhOC41IDguNSAwIDAgMS01LjQ3NyA3Ljk4OCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type KhanAcademyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Khan Academy, brand colour #14BF96. */
export function KhanAcademyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Khan Academy", style, ...props }: KhanAcademyLogoProps) {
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

export default KhanAcademyLogo;
