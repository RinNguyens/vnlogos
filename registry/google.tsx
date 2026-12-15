// Google logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MiI+PHBhdGggZmlsbD0iIzQyODVmNCIgZD0iTTI1NS45IDEzMy41YzAtMTAuOC0uOS0xOC42LTIuOC0yNi43SDEzMC42djQ4LjRoNzEuOWE2NCA2NCAwIDAgMS0yNi43IDQyLjRsLS4yIDEuNiAzOC43IDMwIDIuNy4zYzI0LjctMjIuOCAzOC45LTU2LjMgMzguOS05NiIvPjxwYXRoIGZpbGw9IiMzNGE4NTMiIGQ9Ik0xMzAuNiAyNjEuMWMzNS4yIDAgNjQuOC0xMS42IDg2LjQtMzEuNmwtNDEuMi0zMmE3NiA3NiAwIDAgMS00NS4yIDEzLjEgNzkgNzkgMCAwIDEtNzQuMy01NC4ybC0xLjUuMS00MC4zIDMxLjItLjYgMS41QTEzMSAxMzEgMCAwIDAgMTMwLjYgMjYxIi8+PHBhdGggZmlsbD0iI2ZiYmMwNSIgZD0iTTU2LjMgMTU2LjRhODAgODAgMCAwIDEtLjItNTEuN1YxMDNMMTUuMyA3MS4zbC0xLjQuNmExMzEgMTMxIDAgMCAwIDAgMTE3LjN6Ii8+PHBhdGggZmlsbD0iI2ViNDMzNSIgZD0iTTEzMC42IDUwLjVjMjQuNSAwIDQxIDEwLjYgNTAuNCAxOS40TDIxOCAzNGMtMjIuOC0yMS01Mi4yLTM0LTg3LjQtMzRDNzkuNSAwIDM1LjQgMjkuMyAxMy45IDcybDQyLjIgMzIuN2E3OSA3OSAwIDAgMSA3NC40LTU0LjIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuNDggMTAuOTJ2My4yOGg3Ljg0YTcgNyAwIDAgMS0xLjc5IDQuMTMgOCA4IDAgMCAxLTYuMDUgMi40IDguNiA4LjYgMCAwIDEtOC42LTguNzIgOC42IDguNiAwIDAgMSAxNC41LTYuMzdsMi4zMS0yLjNBMTEuMyAxMS4zIDAgMCAwIDEyLjQ4IDBDNS44NyAwIC4zMSA1LjM5LjMxIDEyczUuNTYgMTIgMTIuMTcgMTJjMy41NyAwIDYuMjctMS4xNyA4LjM3LTMuMzYgMi4xNi0yLjE2IDIuODQtNS4yMSAyLjg0LTcuNjdxMC0xLjE1LS4xNy0yLjA1eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GoogleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google, brand colour #4285F4. */
export function GoogleLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google", style, ...props }: GoogleLogoProps) {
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

export default GoogleLogo;
