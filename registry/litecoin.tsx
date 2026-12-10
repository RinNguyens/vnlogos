// Litecoin logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNhNmE5YWEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBhMTIgMTIgMCAxIDAgMTIgMTJBMTIgMTIgMCAwIDAgMTIgMG0tLjI2MiAzLjY3OGgyLjU4NGEuMzQzLjM0MyAwIDAgMSAuMzMuNDM1bC0yLjAzIDYuOTE4IDEuOTA1LS41ODItLjQwOCAxLjM4NS0xLjkyNC41Ni0xLjI0OCA0LjIxNGg2LjY3NmEuMzQzLjM0MyAwIDAgMSAuMzI4LjQzN2wtLjU4MiAyYS40Ni40NiAwIDAgMS0uNDQuMzNINi43MzNsMS43MjMtNS44MjItMS45MDYuNTguNDItMS4zNjEgMS45MS0uNTggMi40MjItOC4xOGEuNDU2LjQ1NiAwIDAgMSAuNDM3LS4zMzQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDEgMCAxMiAxMkExMiAxMiAwIDAgMCAxMiAwbS0uMjYyIDMuNjc4aDIuNTg0YS4zNDMuMzQzIDAgMCAxIC4zMy40MzVsLTIuMDMgNi45MTggMS45MDUtLjU4Mi0uNDA4IDEuMzg1LTEuOTI0LjU2LTEuMjQ4IDQuMjE0aDYuNjc2YS4zNDMuMzQzIDAgMCAxIC4zMjguNDM3bC0uNTgyIDJhLjQ2LjQ2IDAgMCAxLS40NC4zM0g2LjczM2wxLjcyMy01LjgyMi0xLjkwNi41OC40Mi0xLjM2MSAxLjkxLS41OCAyLjQyMi04LjE4YS40NTYuNDU2IDAgMCAxIC40MzctLjMzNCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type LitecoinLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Litecoin, brand colour #A6A9AA. */
export function LitecoinLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Litecoin", style, ...props }: LitecoinLogoProps) {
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

export default LitecoinLogo;
