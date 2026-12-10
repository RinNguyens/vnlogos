// Logstash logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwNyI+PHBhdGggZmlsbD0iI2ZlYzUxNCIgZD0iTTEyMi40MzUgMTg5LjIxN0gwVjBoMTEuMTNjNjEuNDc0IDAgMTExLjMwNSA0OS44MyAxMTEuMzA1IDExMS4zMDR6Ii8+PHBhdGggZmlsbD0iIzM0Mzc0MSIgZD0iTTExNi44NyAzMDYuMDg2aDUuNTY1VjE4OS4yMTdIMGMwIDY0LjU0NSA1Mi4zMjQgMTE2Ljg3IDExNi44NyAxMTYuODciLz48cGF0aCBmaWxsPSIjMDBiZmIzIiBkPSJNMTUwLjI2MSAzMDYuMDg2SDI1NlYxODkuMjE3SDE1MC4yNjF6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwNyI+PHBhdGggZmlsbD0iI2ZlYzUxNCIgZD0iTTEyMi40MzUgMTg5LjIxN0gwVjBoMTEuMTNjNjEuNDc0IDAgMTExLjMwNSA0OS44MyAxMTEuMzA1IDExMS4zMDR6Ii8+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTExNi44NyAzMDYuMDg2aDUuNTY1VjE4OS4yMTdIMGMwIDY0LjU0NSA1Mi4zMjQgMTE2Ljg3IDExNi44NyAxMTYuODciLz48cGF0aCBmaWxsPSIjMDBiZmIzIiBkPSJNMTUwLjI2MSAzMDYuMDg2SDI1NlYxODkuMjE3SDE1MC4yNjF6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuNzQ1IDI0aDguMjkxdi05LjE2NGgtOC4yOXptLTIuNjE4IDBoLjQzN3YtOS4xNjRoLTkuNkE5LjE2MyA5LjE2MyAwIDAgMCAxMS4xMjcgMjRtLjQzOC05LjE2NGgtOS42VjBoLjg3M2E4LjcyNyA4LjcyNyAwIDAgMSA4LjcyNyA4LjcyN3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type LogstashLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Logstash, brand colour #005571. */
export function LogstashLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Logstash", style, ...props }: LogstashLogoProps) {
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

export default LogstashLogo;
