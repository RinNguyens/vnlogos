// Better Auth logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM5NDk0OTQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMy4zOXYxNy4yMmg1Ljc4M3YtNS41NWg2LjQzNFY4LjkzOUg1Ljc4M1YzLjM5Wm0xMi4yMTcgNS41NWg1LjYzOHY2LjEyMmgtNS42Mzh2NS41NDhIMjRWMy4zOTFIMTIuMjE3WiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMy4zOXYxNy4yMmg1Ljc4M3YtNS41NWg2LjQzNFY4LjkzOUg1Ljc4M1YzLjM5Wm0xMi4yMTcgNS41NWg1LjYzOHY2LjEyMmgtNS42Mzh2NS41NDhIMjRWMy4zOTFIMTIuMjE3WiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAzLjM5djE3LjIyaDUuNzgzdi01LjU1aDYuNDM0VjguOTM5SDUuNzgzVjMuMzlabTEyLjIxNyA1LjU1aDUuNjM4djYuMTIyaC01LjYzOHY1LjU0OEgyNFYzLjM5MUgxMi4yMTdaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type BetterAuthLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Better Auth, brand colour #FFFFFF. */
export function BetterAuthLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Better Auth", style, ...props }: BetterAuthLogoProps) {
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

export default BetterAuthLogo;
