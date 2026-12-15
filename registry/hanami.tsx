// Hanami logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MiI+PHBhdGggZmlsbD0iI2RjMzAxMSIgZmlsbC1vcGFjaXR5PSIuNyIgZD0ibTE1Mi4yIDIuOCAxMDMuNyAxMTctNzkuMyAxMzQuNy0xNTIuNy0zMy45LTE1LTE1NS41eiIvPjxwYXRoIGZpbGw9IiNkYzMwMTEiIGZpbGwtb3BhY2l0eT0iLjciIGQ9Im0xNzYuMiAxMC43IDc3IDEzNkwxNDcuNyAyNjIgNS4zIDE5NyAyMy4xIDQyeiIvPjxwYXRoIGZpbGw9IiNkYzMwMTEiIGQ9Im0xMjcuMiAwIDEyNS43IDkzLTQ5LjYgMTQ4TDQ3IDIzOS43IDAgOTAuN3oiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTI4IDc5LjJhNTEuNyA1MS43IDAgMSAxIDAgMTAzLjUgNTEuNyA1MS43IDAgMCAxIDAtMTAzLjVtMCAxMS4xYTQwLjYgNDAuNiAwIDEgMCAwIDgxLjMgNDAuNiA0MC42IDAgMCAwIDAtODEuM20xOC4xIDI0LjMgNi43IDktMjQuOSAzMS0yNC43LTMxIDYuNi05eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjYyIj48ZGVmcz48bWFzayBpZD0iaGFuYW1pLW1vbm8tY3V0IiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI2MiIgeD0iMCIgeT0iMCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIuNyIgZD0ibTE1Mi4yIDIuOCAxMDMuNyAxMTctNzkuMyAxMzQuNy0xNTIuNy0zMy45LTE1LTE1NS41eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjciIGQ9Im0xNzYuMiAxMC43IDc3IDEzNkwxNDcuNyAyNjIgNS4zIDE5NyAyMy4xIDQyeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0xMjcuMiAwIDEyNS43IDkzLTQ5LjYgMTQ4TDQ3IDIzOS43IDAgOTAuN3oiLz48cGF0aCBkPSJNMTI4IDc5LjJhNTEuNyA1MS43IDAgMSAxIDAgMTAzLjUgNTEuNyA1MS43IDAgMCAxIDAtMTAzLjVtMCAxMS4xYTQwLjYgNDAuNiAwIDEgMCAwIDgxLjMgNDAuNiA0MC42IDAgMCAwIDAtODEuM20xOC4xIDI0LjMgNi43IDktMjQuOSAzMS0yNC43LTMxIDYuNi05eiIvPjwvbWFzaz48L2RlZnM+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMCAwaDI1NnYyNjJIMHoiIG1hc2s9InVybCgjaGFuYW1pLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
