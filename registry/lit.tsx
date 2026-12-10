// Lit logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyMCI+PHRpdGxlPkxpdDwvdGl0bGU+PHBhdGggZmlsbD0iIzAwZThmZiIgZD0ibTY0IDE5MiAyNS45MjYtNDQuNzI3IDM4LjIzMy0xOS4xMTQgNjMuOTc0IDYzLjk3NCAxMC44MzMgNjEuNzU0TDE5MiAzMjBsLTY0LTY0LTM4LjA3NC0yNS42MTV6Ii8+PHBhdGggZmlsbD0iIzI4MzE5OCIgZD0iTTEyOCAyNTZWMTI4bDY0LTY0djEyOHpNMCAyNTZsNjQgNjQgOS4yMDItNjAuNjAyTDY0IDE5MmwtMzcuNTQyIDIzLjcxeiIvPjxwYXRoIGZpbGw9IiMzMjRmZmYiIGQ9Ik02NCAxOTJWNjRsNjQtNjR2MTI4em0xMjggMTI4VjE5Mmw2NC02NHYxMjh6TTAgMjU2VjEyOGw2NCA2NHoiLz48cGF0aCBmaWxsPSIjMGZmIiBkPSJNNjQgMzIwVjE5Mmw2NCA2NHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyMCI+PHRpdGxlPkxpdDwvdGl0bGU+PHBhdGggZmlsbD0iIzAwZThmZiIgZD0ibTY0IDE5MiAyNS45MjYtNDQuNzI3IDM4LjIzMy0xOS4xMTQgNjMuOTc0IDYzLjk3NCAxMC44MzMgNjEuNzU0TDE5MiAzMjBsLTY0LTY0LTM4LjA3NC0yNS42MTV6Ii8+PHBhdGggZmlsbD0iIzRjNTdkMCIgZD0iTTEyOCAyNTZWMTI4bDY0LTY0djEyOHpNMCAyNTZsNjQgNjQgOS4yMDItNjAuNjAyTDY0IDE5MmwtMzcuNTQyIDIzLjcxeiIvPjxwYXRoIGZpbGw9IiMzMjRmZmYiIGQ9Ik02NCAxOTJWNjRsNjQtNjR2MTI4em0xMjggMTI4VjE5Mmw2NC02NHYxMjh6TTAgMjU2VjEyOGw2NCA2NHoiLz48cGF0aCBmaWxsPSIjMGZmIiBkPSJNNjQgMzIwVjE5Mmw2NCA2NHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMi40IDkuNiA0LjggNC44VjI0bC00LjgtNC44em00LjgtNC44djkuNkwxMiA5LjZWMHpNMTIgOS42djkuNmw0LjgtNC44VjQuOHptNC44IDQuOFYyNGw0LjgtNC44VjkuNnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type LitLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Lit, brand colour #324FFF. */
export function LitLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Lit", style, ...props }: LitLogoProps) {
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

export default LitLogo;
