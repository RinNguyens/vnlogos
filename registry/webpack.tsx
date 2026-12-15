// webpack logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTEyOCAwIDEyOCA3Mi41djE0NC44bC0xMjggNzIuNEwwIDIxNy4zVjcyLjV6Ii8+PHBhdGggZmlsbD0iIzhlZDZmYiIgZD0ibTIzMy4yIDIxMi4zLTEwMSA1Ny4xVjIyNWw2My0zNC42em02LjktNi4yVjg2LjdMMjAzIDEwOHY3Ni44em0tMjE3LjYgNi4yIDEwMC45IDU3VjIyNWwtNjMtMzQuNXptLTctNi4yVjg2LjdsMzcgMjEuM3Y3Ni44ek0yMCA3OC45bDEwMy41LTU4LjV2NDNMNTcgOTkuOGwtLjUuM3ptMjE1LjggMEwxMzIuMyAyMC40djQzbDY2LjIgMzYuNS42LjN6Ii8+PHBhdGggZmlsbD0iIzFjNzhjMCIgZD0ibTEyMy40IDIxNC44LTYyLTM0LjF2LTY3LjZsNjIgMzUuOHptOC45IDAgNjItMzRWMTEzbC02MiAzNS44ek02NS41IDEwNS4zbDYyLjMtMzQuMiA2Mi4zIDM0LjItNjIuMyAzNnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjkwIj48ZGVmcz48bWFzayBpZD0id2VicGFjay1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyOTAiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0xMjggMCAxMjggNzIuNXYxNDQuOGwtMTI4IDcyLjRMMCAyMTcuM1Y3Mi41eiIvPjxwYXRoIGQ9Im0yMzMuMiAyMTIuMy0xMDEgNTcuMVYyMjVsNjMtMzQuNnptNi45LTYuMlY4Ni43TDIwMyAxMDh2NzYuOHptLTIxNy42IDYuMiAxMDAuOSA1N1YyMjVsLTYzLTM0LjV6bS03LTYuMlY4Ni43bDM3IDIxLjN2NzYuOHpNMjAgNzguOWwxMDMuNS01OC41djQzTDU3IDk5LjhsLS41LjN6bTIxNS44IDBMMTMyLjMgMjAuNHY0M2w2Ni4yIDM2LjUuNi4zek0xMjMuNCAyMTVsLTYyLTM0LjJ2LTY3LjZsNjIgMzUuOHptOC45IDAgNjItMzQuMnYtNjcuNmwtNjIgMzUuOHpNNjUuNSAxMDUuMiAxMjcuOCA3MWw2Mi4zIDM0LjItNjIuMyAzNnoiLz48L21hc2s+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgyNTZ2MjkwSDB6IiBtYXNrPSJ1cmwoI3dlYnBhY2stbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type WebpackLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** webpack, brand colour #8ED6FB. */
export function WebpackLogo({ size = 48, variant = "icon", color = "currentColor", alt = "webpack", style, ...props }: WebpackLogoProps) {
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

export default WebpackLogo;
