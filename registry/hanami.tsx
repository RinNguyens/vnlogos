// Hanami logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MiI+PHBhdGggZmlsbD0iI2RjMzAxMSIgZmlsbC1vcGFjaXR5PSIuNjUiIGQ9Im0xNTIuMjI4IDIuNzg4IDEwMy42MzMgMTE3LjA1NS03OS4yNzMgMTM0LjY0LTE1Mi43MTYtMzMuODg3TDguOTcgNjUuMDc2eiIvPjxwYXRoIGZpbGw9IiNkYzMwMTEiIGZpbGwtb3BhY2l0eT0iLjY1IiBkPSJtMTc2LjE1MiAxMC43MjMgNzcuMDMxIDEzNi4wNDNMMTQ3LjY1IDI2MS45ODMgNS4zMTYgMTk3LjA4NWwxNy43NTgtMTU1LjIyeiIvPjxwYXRoIGZpbGw9IiNkYzMwMTEiIGQ9Im0xMjcuMTc4IDAgMTI1LjcwNSA5Mi45NS00OS41NDcgMTQ4LjE4LTE1Ni40MjUtMS4zOTRMMCA5MC43MTJ6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyNy45NCA3OS4yMTZjMjguNTczIDAgNTEuNzM2IDIzLjE2MyA1MS43MzYgNTEuNzM2cy0yMy4xNjMgNTEuNzM3LTUxLjczNiA1MS43MzctNTEuNzM3LTIzLjE2NC01MS43MzctNTEuNzM3IDIzLjE2NC01MS43MzYgNTEuNzM3LTUxLjczNm0wIDExLjExM2MtMjIuNDM1IDAtNDAuNjIzIDE4LjE4OC00MC42MjMgNDAuNjIzczE4LjE4OCA0MC42MjMgNDAuNjIzIDQwLjYyMyA0MC42MjMtMTguMTg4IDQwLjYyMy00MC42MjMtMTguMTg4LTQwLjYyMy00MC42MjMtNDAuNjIzbTE4LjE3IDI0LjMxMyA2LjY4MiA5LjAxNC0yNC44NTIgMzAuODk5LTI0Ljc4LTMwLjkgNi42MzYtOS4wMTN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjYyIj48ZGVmcz48bWFzayBpZD0iaGFuYW1pLW1vbm8tY3V0IiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI2MiI+PGcgZmlsbD0iIzAwMCI+PHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIuNjUiIGQ9Im0xNTIuMjI4IDIuNzg4IDEwMy42MzMgMTE3LjA1NS03OS4yNzMgMTM0LjY0LTE1Mi43MTYtMzMuODg3TDguOTcgNjUuMDc2eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjY1IiBkPSJtMTc2LjE1MiAxMC43MjMgNzcuMDMxIDEzNi4wNDNMMTQ3LjY1IDI2MS45ODMgNS4zMTYgMTk3LjA4NWwxNy43NTgtMTU1LjIyeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0xMjcuMTc4IDAgMTI1LjcwNSA5Mi45NS00OS41NDcgMTQ4LjE4LTE1Ni40MjUtMS4zOTRMMCA5MC43MTJ6Ii8+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTEyNy45NCA3OS4yMTZjMjguNTczIDAgNTEuNzM2IDIzLjE2MyA1MS43MzYgNTEuNzM2cy0yMy4xNjMgNTEuNzM3LTUxLjczNiA1MS43MzctNTEuNzM3LTIzLjE2NC01MS43MzctNTEuNzM3IDIzLjE2NC01MS43MzYgNTEuNzM3LTUxLjczNm0wIDExLjExM2MtMjIuNDM1IDAtNDAuNjIzIDE4LjE4OC00MC42MjMgNDAuNjIzczE4LjE4OCA0MC42MjMgNDAuNjIzIDQwLjYyMyA0MC42MjMtMTguMTg4IDQwLjYyMy00MC42MjMtMTguMTg4LTQwLjYyMy00MC42MjMtNDAuNjIzbTE4LjE3IDI0LjMxMyA2LjY4MiA5LjAxNC0yNC44NTIgMzAuODk5LTI0Ljc4LTMwLjkgNi42MzYtOS4wMTN6Ii8+PC9nPjwvbWFzaz48L2RlZnM+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNjIiIGZpbGw9ImN1cnJlbnRDb2xvciIgbWFzaz0idXJsKCNoYW5hbWktbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type HanamiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Hanami, brand colour #DC3011. */
export function HanamiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Hanami", style, ...props }: HanamiLogoProps) {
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

export default HanamiLogo;
