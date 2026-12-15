// Chakra UI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxYmIyYTkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTcuNjc4IDEuNTgzYTMuNDkgMy40OSAwIDAgMC0zLjAzIDEuNzZMLjI2NSAxMC45OTdhMi4wNCAyLjA0IDAgMCAwLS4wNjQgMS44ODZsNC40ODYgNy43ODRhMy40OSAzLjQ5IDAgMCAwIDMuMDMgMS43NTFsOC42MDItLjAxYTMuNSAzLjUgMCAwIDAgMy4wMjYtMS43NTlsNC4zOS03LjY1NWEyLjAzIDIuMDMgMCAwIDAtLjAwMi0yLjAwOEwxOS4zMzkgMy4zNGEzLjUgMy41IDAgMCAwLTMuMDI4LTEuNzU2Wm00LjM2NSAxLjI0NFY5LjExYzAgLjMyLjIyNi41OTUuNTQuNjU2bDYuMDg5IDEuMTg3cS0zLjAwNiA1LjItNi4wMDggMTAuNGMtLjE3LjI5Ni0uNjIuMTc2LS42Mi0uMTY2di02LjI4NmEuNjcuNjcgMCAwIDAtLjUzOC0uNjU2bC02LjA3Mi0xLjE5MyA1Ljk4OC0xMC4zOTNjLjE2OC0uMjkuNjIxLS4xNzguNjIxLjE2OCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNy42OCAxLjU4YTMuNSAzLjUgMCAwIDAtMy4wMyAxLjc2TC4yNiAxMWEyIDIgMCAwIDAtLjA2IDEuODhsNC40OSA3Ljc5YTMuNSAzLjUgMCAwIDAgMy4wMyAxLjc1bDguNi0uMDFhMy41IDMuNSAwIDAgMCAzLjAyLTEuNzZsNC40LTcuNjZhMiAyIDAgMCAwIDAtMmwtNC40LTcuNjVhMy41IDMuNSAwIDAgMC0zLjAzLTEuNzZabTQuMzYgMS4yNVY5LjFjMCAuMzIuMjMuNi41NC42Nmw2LjEgMS4xOC02LjAyIDEwLjRjLS4xNy4zLS42Mi4xOC0uNjItLjE2VjE0LjlhLjcuNyAwIDAgMC0uNTMtLjY1bC02LjA4LTEuMiA2LTEwLjRjLjE2LS4yOC42MS0uMTcuNjEuMTgiLz48L3N2Zz4K\") center / contain no-repeat";

export type ChakraUiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Chakra UI, brand colour #1BB2A9. */
export function ChakraUiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Chakra UI", style, ...props }: ChakraUiLogoProps) {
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

export default ChakraUiLogo;
