// Bubble logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NiI+PHRpdGxlPkJ1YmJsZTwvdGl0bGU+PHBhdGggZmlsbD0iIzI2MjYyNiIgZD0iTTE1Ni43IDcxLjVhOTEgOTEgMCAwIDAtNjcuOCAzMS42VjBINTJ2MTczLjVhMTAyIDEwMiAwIDEgMCAyMDQgMGMwLTU2LjMtNDMtMTAyLTk5LjMtMTAyTTE1NCAyMzYuMmE2Mi43IDYyLjcgMCAxIDEgMC0xMjUuNCA2Mi43IDYyLjcgMCAwIDEgMCAxMjUuNCIvPjxwYXRoIGZpbGw9IiMwMGYiIGQ9Ik0yNS4yIDIyNWEyNS4yIDI1LjIgMCAxIDAgMCA1MC41IDI1LjIgMjUuMiAwIDAgMCAwLTUwLjQiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NiI+PHRpdGxlPkJ1YmJsZTwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE1Ni43IDcxLjVhOTEgOTEgMCAwIDAtNjcuOCAzMS42VjBINTJ2MTczLjVhMTAyIDEwMiAwIDEgMCAyMDQgMGMwLTU2LjMtNDMtMTAyLTk5LjMtMTAyTTE1NCAyMzYuMmE2Mi43IDYyLjcgMCAxIDEgMC0xMjUuNCA2Mi43IDYyLjcgMCAwIDEgMCAxMjUuNCIvPjxwYXRoIGZpbGw9IiMzZDNkZmYiIGQ9Ik0yNS4yIDIyNWEyNS4yIDI1LjIgMCAxIDAgMCA1MC41IDI1LjIgMjUuMiAwIDAgMCAwLTUwLjQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NiI+PHRpdGxlPkJ1YmJsZTwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTU2LjcgNzEuNWE5MSA5MSAwIDAgMC02Ny44IDMxLjZWMEg1MnYxNzMuNWExMDIgMTAyIDAgMSAwIDIwNCAwYzAtNTYuMy00My0xMDItOTkuMy0xMDJNMTU0IDIzNi4yYTYyLjcgNjIuNyAwIDEgMSAwLTEyNS40IDYyLjcgNjIuNyAwIDAgMSAwIDEyNS40TTI1LjIgMjI1YTI1LjIgMjUuMiAwIDEgMCAwIDUwLjUgMjUuMiAyNS4yIDAgMCAwIDAtNTAuNCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type BubbleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bubble, brand colour #0000FF. */
export function BubbleLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bubble", style, ...props }: BubbleLogoProps) {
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

export default BubbleLogo;
