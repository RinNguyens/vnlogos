// Statuspage logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4OSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzdGF0dXNwYWdlLWEiIHgxPSI1MCUiIHgyPSI1MCUiIHkxPSI4Mi44JSIgeTI9Ii01LjglIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMjY4NGZmIi8+PHN0b3Agb2Zmc2V0PSI4MiUiIHN0b3AtY29sb3I9IiMwMDUyY2MiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48Y2lyY2xlIGN4PSIxMjgiIGN5PSIxMjguNCIgcj0iNTkuOSIgZmlsbD0idXJsKCNzdGF0dXNwYWdlLWEpIi8+PHBhdGggZmlsbD0iIzI2ODRmZiIgZD0ibTEuNiA1OS4zIDMyLjIgMzhhNyA3IDAgMCAwIDkuNy44YzUyLjItNDYuNyAxMTYuNy00Ni43IDE2OSAwYTcgNyAwIDAgMCA5LjctLjdsMzIuMi0zOC4xYTcgNyAwIDAgMC0uOC05LjdDMTc4LTE2LjUgNzgtMTYuNSAyLjQgNDkuNmE3IDcgMCAwIDAtLjggOS43Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4OSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzdGF0dXNwYWdlLWEiIHgxPSI1MCUiIHgyPSI1MCUiIHkxPSI4Mi44JSIgeTI9Ii01LjglIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMjY4NGZmIi8+PHN0b3Agb2Zmc2V0PSI4MiUiIHN0b3AtY29sb3I9IiMwMDU4ZGIiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48Y2lyY2xlIGN4PSIxMjgiIGN5PSIxMjguNCIgcj0iNTkuOSIgZmlsbD0idXJsKCNzdGF0dXNwYWdlLWEpIi8+PHBhdGggZmlsbD0iIzI2ODRmZiIgZD0ibTEuNiA1OS4zIDMyLjIgMzhhNyA3IDAgMCAwIDkuNy44YzUyLjItNDYuNyAxMTYuNy00Ni43IDE2OSAwYTcgNyAwIDAgMCA5LjctLjdsMzIuMi0zOC4xYTcgNyAwIDAgMC0uOC05LjdDMTc4LTE2LjUgNzgtMTYuNSAyLjQgNDkuNmE3IDcgMCAwIDAtLjggOS43Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDA4IDkuNTk3YTUuNjIzIDUuNjIzIDAgMSAxIDAgMTEuMjQ1IDUuNjIzIDUuNjIzIDAgMCAxIDAtMTEuMjQ1TS4xNTQgOC43MTdsMy4wMiAzLjU3NGEuNjQuNjQgMCAwIDAgLjkxMy4wNjhjNC44ODUtNC4zNzkgMTAuOTctNC4zNzkgMTUuODQgMGEuNjQuNjQgMCAwIDAgLjkxNi0uMDY4bDMuMDA2LTMuNTc0YS42NDYuNjQ2IDAgMCAwLS4wNzUtLjkwNmMtNy4xLTYuMjA0LTE2LjQ2Mi02LjIwNC0yMy41NTUgMGEuNjUuNjUgMCAwIDAtLjA2NS45MDYiLz48L3N2Zz4K\") center / contain no-repeat";

export type StatuspageLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Statuspage, brand colour #172B4D. */
export function StatuspageLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Statuspage", style, ...props }: StatuspageLogoProps) {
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

export default StatuspageLogo;
