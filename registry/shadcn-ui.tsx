// shadcn/ui logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIyLjIxOSAxMS43ODQgMTEuNzg0IDIyLjIxOWExLjA0NSAxLjA0NSAwIDAgMCAxLjQ3NiAxLjQ3NkwyMy42OTUgMTMuMjZhMS4wNDUgMS4wNDUgMCAwIDAtMS40NzYtMS40NzZNMjAuMTMyLjMwNS4zMDUgMjAuMTMyYTEuMDQ1IDEuMDQ1IDAgMCAwIDEuNDc2IDEuNDc2TDIxLjYwOCAxLjc4MUExLjA0NSAxLjA0NSAwIDAgMCAyMC4xMzIuMzA1Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIyLjIxOSAxMS43ODQgMTEuNzg0IDIyLjIxOWExLjA0NSAxLjA0NSAwIDAgMCAxLjQ3NiAxLjQ3NkwyMy42OTUgMTMuMjZhMS4wNDUgMS4wNDUgMCAwIDAtMS40NzYtMS40NzZNMjAuMTMyLjMwNS4zMDUgMjAuMTMyYTEuMDQ1IDEuMDQ1IDAgMCAwIDEuNDc2IDEuNDc2TDIxLjYwOCAxLjc4MUExLjA0NSAxLjA0NSAwIDAgMCAyMC4xMzIuMzA1Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuMjE5IDExLjc4NCAxMS43ODQgMjIuMjE5YTEuMDQ1IDEuMDQ1IDAgMCAwIDEuNDc2IDEuNDc2TDIzLjY5NSAxMy4yNmExLjA0NSAxLjA0NSAwIDAgMC0xLjQ3Ni0xLjQ3Nk0yMC4xMzIuMzA1LjMwNSAyMC4xMzJhMS4wNDUgMS4wNDUgMCAwIDAgMS40NzYgMS40NzZMMjEuNjA4IDEuNzgxQTEuMDQ1IDEuMDQ1IDAgMCAwIDIwLjEzMi4zMDUiLz48L3N2Zz4K\") center / contain no-repeat";

export type ShadcnUiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** shadcn/ui, brand colour #000000. */
export function ShadcnUiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "shadcn/ui", style, ...props }: ShadcnUiLogoProps) {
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

export default ShadcnUiLogo;
