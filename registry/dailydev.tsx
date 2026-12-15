// daily.dev logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE0NCI+PHRpdGxlPmRhaWx5LmRldjwvdGl0bGU+PHBhdGggZmlsbD0iIzdjN2M3ZCIgZD0ibTIxOS44MyA3MS43LTI4LjI2LTI4LjMyIDE0LjEzLTI4LjMgNDUuOTEgNDZhMTUuMDMgMTUuMDMgMCAwIDEgMCAyMS4yM2wtNTYuNTEgNTYuNjRhMTQuOTYgMTQuOTYgMCAwIDEtMjEuMTkgMCAxNS4wMyAxNS4wMyAwIDAgMSAwLTIxLjIzeiIvPjxwYXRoIGZpbGw9IiMxNTE2MTgiIGQ9Ik0xNzMuOTIgNC40YTE0Ljk2IDE0Ljk2IDAgMCAxIDIxLjIgMGwxMC41OSAxMC42Mkw4Mi4wOSAxMzguODlhMTQuOTYgMTQuOTYgMCAwIDEtMjEuMTkgMGwtMTAuNi0xMC42MnptLTUyLjk4IDM4LjkzTDk5Ljc1IDY0LjU3IDcxLjQ5IDM2LjI1bC0zNS4zMiAzNS40IDI4LjI2IDI4LjMxLTE0LjEzIDI4LjMxTDQuNCA4Mi4yNmExNS4wMyAxNS4wMyAwIDAgMSAwLTIxLjIzTDYwLjkgNC40YTE0Ljk2IDE0Ljk2IDAgMCAxIDIxLjE5IDB6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE0NCI+PHRpdGxlPmRhaWx5LmRldjwvdGl0bGU+PHBhdGggZmlsbD0iIzdjN2M3ZCIgZD0ibTIxOS44MyA3MS43LTI4LjI2LTI4LjMyIDE0LjEzLTI4LjMgNDUuOTEgNDZhMTUuMDMgMTUuMDMgMCAwIDEgMCAyMS4yM2wtNTYuNTEgNTYuNjRhMTQuOTYgMTQuOTYgMCAwIDEtMjEuMTkgMCAxNS4wMyAxNS4wMyAwIDAgMSAwLTIxLjIzeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNzMuOTIgNC40YTE0Ljk2IDE0Ljk2IDAgMCAxIDIxLjIgMGwxMC41OSAxMC42Mkw4Mi4wOSAxMzguODlhMTQuOTYgMTQuOTYgMCAwIDEtMjEuMTkgMGwtMTAuNi0xMC42MnptLTUyLjk4IDM4LjkzTDk5Ljc1IDY0LjU3IDcxLjQ5IDM2LjI1bC0zNS4zMiAzNS40IDI4LjI2IDI4LjMxLTE0LjEzIDI4LjMxTDQuNCA4Mi4yNmExNS4wMyAxNS4wMyAwIDAgMSAwLTIxLjIzTDYwLjkgNC40YTE0Ljk2IDE0Ljk2IDAgMCAxIDIxLjE5IDB6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguMjkgNS43YTEuNCAxLjQgMCAwIDAtMS45OSAwTDQuNzIgMTcuM2wxLjMyLTIuNjVMMy4zOSAxMiA2LjcgOC42OWwyLjY1IDIuNjUgMS45OS0yTDcuNyA1LjcyYTEuNCAxLjQgMCAwIDAtMiAwTC40MiAxMWExLjQgMS40IDAgMCAwIDAgMS45OGw0LjMgNC4zIDEgMWExLjQgMS40IDAgMCAwIDEuOTkgMEwxOS4yOSA2Ljd6bS0uMzMgMy42NUwyMC42IDEybC00LjMgNC4zYTEuNCAxLjQgMCAxIDAgMS45OCAybDUuMy01LjNhMS40IDEuNCAwIDAgMCAwLTJsLTQuMy00LjN6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type DailydevLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** daily.dev, brand colour #CE3DF3. */
export function DailydevLogo({ size = 48, variant = "icon", color = "currentColor", alt = "daily.dev", style, ...props }: DailydevLogoProps) {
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

export default DailydevLogo;
