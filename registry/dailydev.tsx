// daily.dev logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE0NCI+PHRpdGxlPmRhaWx5LmRldjwvdGl0bGU+PHBhdGggZmlsbD0iIzdjN2M3ZCIgZD0ibTIxOS44MzMgNzEuNy0yOC4yNi0yOC4zMiAxNC4xMjMtMjguMzA5IDQ1LjkxNiA0Ni4wMTNjNS44NSA1Ljg2MyA1Ljg1IDE1LjM2OCAwIDIxLjIzbC01Ni41MTQgNTYuNjM0Yy01Ljg1IDUuODYyLTE1LjMzNiA1Ljg2Mi0yMS4xODcgMC01Ljg1LTUuODYzLTUuODUtMTUuMzY4IDAtMjEuMjN6Ii8+PHBhdGggZmlsbD0iIzE1MTYxOCIgZD0iTTE3My45MjIgNC4zOTZjNS44NS01Ljg2MyAxNS4zMzgtNS44NiAyMS4xODkuMDAybDEwLjU5NSAxMC42MThMODIuMDkgMTM4Ljg5MmMtNS44NSA1Ljg2My0xNS4zMzkgNS44Ni0yMS4xODktLjAwMmwtMTAuNTk2LTEwLjYxOHptLTUyLjk4IDM4LjkzNEw5OS43NSA2NC41NjZsLTI4LjI2LTI4LjMyLTM1LjMyMyAzNS4zOTggMjguMjYgMjguMzE5LTE0LjEyMyAyOC4zMDlMNC4zODggODIuMjU5Yy01Ljg1LTUuODYyLTUuODUtMTUuMzY4IDAtMjEuMjNMNjAuOSA0LjM5OWM1Ljg1LTUuODYzIDE1LjMzOC01Ljg2NiAyMS4xODktLjAwM3oiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE0NCI+PHRpdGxlPmRhaWx5LmRldjwvdGl0bGU+PHBhdGggZmlsbD0iIzdjN2M3ZCIgZD0ibTIxOS44MzMgNzEuNy0yOC4yNi0yOC4zMiAxNC4xMjMtMjguMzA5IDQ1LjkxNiA0Ni4wMTNjNS44NSA1Ljg2MyA1Ljg1IDE1LjM2OCAwIDIxLjIzbC01Ni41MTQgNTYuNjM0Yy01Ljg1IDUuODYyLTE1LjMzNiA1Ljg2Mi0yMS4xODcgMC01Ljg1LTUuODYzLTUuODUtMTUuMzY4IDAtMjEuMjN6Ii8+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTE3My45MjIgNC4zOTZjNS44NS01Ljg2MyAxNS4zMzgtNS44NiAyMS4xODkuMDAybDEwLjU5NSAxMC42MThMODIuMDkgMTM4Ljg5MmMtNS44NSA1Ljg2My0xNS4zMzkgNS44Ni0yMS4xODktLjAwMmwtMTAuNTk2LTEwLjYxOHptLTUyLjk4IDM4LjkzNEw5OS43NSA2NC41NjZsLTI4LjI2LTI4LjMyLTM1LjMyMyAzNS4zOTggMjguMjYgMjguMzE5LTE0LjEyMyAyOC4zMDlMNC4zODggODIuMjU5Yy01Ljg1LTUuODYyLTUuODUtMTUuMzY4IDAtMjEuMjNMNjAuOSA0LjM5OWM1Ljg1LTUuODYzIDE1LjMzOC01Ljg2NiAyMS4xODktLjAwM3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguMjkgNS43MDZhMS40MDUgMS40MDUgMCAwIDAtMS45ODcgMEw0LjcxNiAxNy4yOTZsMS4zMjQtMi42NS0yLjY1LTIuNjQ5IDMuMzEyLTMuMzExIDIuNjUgMi42NSAxLjk4Ni0xLjk4OC0zLjY0Mi0zLjY0MmExLjQwNSAxLjQwNSAwIDAgMC0xLjk4NyAwTC40MTEgMTEuMDA0YTEuNDA0IDEuNDA0IDAgMCAwIDAgMS45ODdsNC4zMDUgNC4zMDQuOTkzLjk5M2ExLjQwNSAxLjQwNSAwIDAgMCAxLjk4NyAwTDE5LjI4NSA2LjdsLS45OTMtLjk5NFptLS4zMzIgMy42NDcgMi42NSAyLjY1LTQuMzA2IDQuMzA1YTEuNDA0IDEuNDA0IDAgMSAwIDEuOTg2IDEuOTg2bDUuMjk5LTUuMjk4YTEuNDA0IDEuNDA0IDAgMCAwIDAtMS45ODdsLTQuMzA1LTQuMzA0eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
