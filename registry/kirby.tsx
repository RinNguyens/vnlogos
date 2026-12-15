// Kirby logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5OSI+PHBhdGggZD0ibTEyOCAwIDEyOCA3NC43VjIyNGwtMTI4IDc0LjdMMCAyMjRWNzQuN3ptMCAxNi44TDE0LjIgODMuMnYxMzIuM0wxMjggMjgybDExMy44LTY2LjRWODMuMnptNTYuOSA5N3YzNS41bC0zNS42IDE4LjV2Mi45SDE4NVYxOTlINzF2LTI4LjRoMzUuNnYtMy4xTDcxIDE0OS4zdi0zNS41bDU2LjkgMzAuNXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5OSI+PHBhdGggZD0ibTEyOCAwIDEyOCA3NC43VjIyNGwtMTI4IDc0LjdMMCAyMjRWNzQuN3ptMCAxNi44TDE0LjIgODMuMnYxMzIuM0wxMjggMjgybDExMy44LTY2LjRWODMuMnptNTYuOSA5N3YzNS41bC0zNS42IDE4LjV2Mi45SDE4NVYxOTlINzF2LTI4LjRoMzUuNnYtMy4xTDcxIDE0OS4zdi0zNS41bDU2LjkgMzAuNXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTYuNTcxIDEyLTIuODU3IDEuNDh2LjIzNGgyLjg1N1YxNkg3LjQzdi0yLjI4NmgyLjg1N3YtLjI1TDcuNDI5IDEyVjkuMTQzTDEyIDExLjU5OGw0LjU3MS0yLjQ1NU0xMiAwbDEwLjI4NiA1Ljk5OVYxOEwxMiAyNCAxLjcxNCAxOC4wMDFWNnpNMi44NTcgNi42ODJ2MTAuNjM2TDEyIDIyLjY1MWw5LjE0My01LjMzM1Y2LjY4MkwxMiAxLjM0OVoiLz48L3N2Zz4K\") center / contain no-repeat";

export type KirbyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Kirby, brand colour #000000. */
export function KirbyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Kirby", style, ...props }: KirbyLogoProps) {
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

export default KirbyLogo;
