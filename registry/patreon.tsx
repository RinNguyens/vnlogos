// Patreon logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NyI+PHBhdGggZmlsbD0iI2ZmNDI0ZCIgZD0iTTQ1LjEzNiAwdjI0Ni4zNUgwVjB6bTExOC41MjEgMEMyMTQuNjU3IDAgMjU2IDQxLjM0MyAyNTYgOTIuMzQzcy00MS4zNDMgOTIuMzQzLTkyLjM0MyA5Mi4zNDMtOTIuMzQzLTQxLjM0NC05Mi4zNDMtOTIuMzQzUzExMi42NTggMCAxNjMuNjU3IDAiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuOTU3IDcuMjFjLS4wMDQtMy4wNjQtMi4zOTEtNS41NzYtNS4xOTEtNi40ODItMy40NzgtMS4xMjUtOC4wNjQtLjk2Mi0xMS4zODQuNjA0QzIuMzU3IDMuMjMxIDEuMDkzIDcuMzkxIDEuMDQ2IDExLjU0Yy0uMDM5IDMuNDExLjMwMiAxMi4zOTYgNS4zNjkgMTIuNDYgMy43NjUuMDQ3IDQuMzI2LTQuODA0IDYuMDY4LTcuMTQxIDEuMjQtMS42NjIgMi44MzYtMi4xMzIgNC44MDEtMi42MTggMy4zNzYtLjgzNiA1LjY3OC0zLjUwMSA1LjY3My03LjAzMSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type PatreonLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Patreon, brand colour #000000. */
export function PatreonLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Patreon", style, ...props }: PatreonLogoProps) {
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

export default PatreonLogo;
