// Radix UI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxNjE2MTgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjUyIDI0YTcuNjggNy42OCAwIDAgMS03LjY4LTcuNjggNy42OCA3LjY4IDAgMCAxIDcuNjgtNy42OHptMC0yNHY3LjY4SDMuODRWMHptNC44IDcuNjhhMy44NCAzLjg0IDAgMSAxIDAtNy42OCAzLjg0IDMuODQgMCAwIDEgMCA3LjY4Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjUyIDI0YTcuNjggNy42OCAwIDAgMS03LjY4LTcuNjggNy42OCA3LjY4IDAgMCAxIDcuNjgtNy42OHptMC0yNHY3LjY4SDMuODRWMHptNC44IDcuNjhhMy44NCAzLjg0IDAgMSAxIDAtNy42OCAzLjg0IDMuODQgMCAwIDEgMCA3LjY4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNTIgMjRhNy42OCA3LjY4IDAgMCAxLTcuNjgtNy42OCA3LjY4IDcuNjggMCAwIDEgNy42OC03LjY4em0wLTI0djcuNjhIMy44NFYwem00LjggNy42OGEzLjg0IDMuODQgMCAxIDEgMC03LjY4IDMuODQgMy44NCAwIDAgMSAwIDcuNjgiLz48L3N2Zz4K\") center / contain no-repeat";

export type RadixUiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Radix UI, brand colour #161618. */
export function RadixUiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Radix UI", style, ...props }: RadixUiLogoProps) {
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

export default RadixUiLogo;
