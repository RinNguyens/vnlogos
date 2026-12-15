// OpenTelemetry logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk9wZW5UZWxlbWV0cnk8L3RpdGxlPjxwYXRoIGZpbGw9IiNmNWE4MDAiIGQ9Ik0xMzUuNDQgMTM5LjkyYTI3LjkyIDI3LjkyIDAgMSAwIDM5LjQ5IDM5LjQ5IDI3LjkyIDI3LjkyIDAgMCAwLTM5LjQ5LTM5LjVtMjkuNTMgMjkuNTZhMTMuODIgMTMuODIgMCAxIDEtMTkuNTYtMTkuNTUgMTMuODIgMTMuODIgMCAwIDEgMTkuNTYgMTkuNTVtOS41LTE2Ni45Ni0xNy4xMSAxNy4xMWE4LjY3IDguNjcgMCAwIDAgMCAxMi4ybDY2LjgxIDY2LjgxYTguNjcgOC42NyAwIDAgMCAxMi4yIDBsMTcuMTItMTcuMWE4LjY2IDguNjYgMCAwIDAgMC0xMi4yMWwtNjYuODQtNjYuOGE4LjY0IDguNjQgMCAwIDAtMTIuMTggME01NC41NyAyMjEuMTVhNy44IDcuOCAwIDAgMCAwLTExLjAzbC04LjctOC43YTcuOCA3LjggMCAwIDAtMTEuMDMgMEwxNi44NyAyMTkuNGwtLjAyLjAyLTQuOTQtNC45M2E2Ljk3IDYuOTcgMCAxIDAtOS44NiA5Ljg3bDI5LjYgMjkuNmE2Ljk3IDYuOTcgMCAxIDAgOS44Ny05Ljg3bC00Ljk0LTQuOTQuMDMtLjAyeiIvPjxwYXRoIGZpbGw9IiM0MjVjYzciIGQ9Im0xNDUuMSA1MS42NC0zOC4wMiAzOC4wMWE4Ljc0IDguNzQgMCAwIDAgMCAxMi4zbDIzLjQ4IDIzLjQ4YTQyLjUgNDIuNSAwIDAgMSA1NC43OSA0LjQ2bDE5LTE5YTguNzQgOC43NCAwIDAgMCAwLTEyLjNsLTQ2Ljk0LTQ2Ljk1YTguNyA4LjcgMCAwIDAtMTIuMzEgMG0tMjQuNDEgODMuNjgtMTMuODctMTMuODZhOC40IDguNCAwIDAgMC0xMS44MSAwbC00OC45IDQ4LjkyYTguNCA4LjQgMCAwIDAgMCAxMS44bDI3LjcgMjcuNzFhOC40IDguNCAwIDAgMCAxMS44MiAwbDMxLjQ1LTMxLjVhNDIuNSA0Mi41IDAgMCAxIDMuNjEtNDMuMDciLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk9wZW5UZWxlbWV0cnk8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTEzNS40NCAxMzkuOTJhMjcuOTIgMjcuOTIgMCAxIDAgMzkuNDkgMzkuNDkgMjcuOTIgMjcuOTIgMCAwIDAtMzkuNDktMzkuNW0yOS41MyAyOS41NmExMy44MiAxMy44MiAwIDEgMS0xOS41Ni0xOS41NSAxMy44MiAxMy44MiAwIDAgMSAxOS41NiAxOS41NW05LjUtMTY2Ljk2LTE3LjExIDE3LjExYTguNjcgOC42NyAwIDAgMCAwIDEyLjJsNjYuODEgNjYuODFhOC42NyA4LjY3IDAgMCAwIDEyLjIgMGwxNy4xMi0xNy4xYTguNjYgOC42NiAwIDAgMCAwLTEyLjIxbC02Ni44NC02Ni44YTguNjQgOC42NCAwIDAgMC0xMi4xOCAwTTU0LjU3IDIyMS4xNWE3LjggNy44IDAgMCAwIDAtMTEuMDNsLTguNy04LjdhNy44IDcuOCAwIDAgMC0xMS4wMyAwTDE2Ljg3IDIxOS40bC0uMDIuMDItNC45NC00LjkzYTYuOTcgNi45NyAwIDEgMC05Ljg2IDkuODdsMjkuNiAyOS42YTYuOTcgNi45NyAwIDEgMCA5Ljg3LTkuODdsLTQuOTQtNC45NC4wMy0uMDJ6TTE0NS4xIDUxLjY0bC0zOC4wMiAzOC4wMWE4Ljc0IDguNzQgMCAwIDAgMCAxMi4zbDIzLjQ4IDIzLjQ4YTQyLjUgNDIuNSAwIDAgMSA1NC43OSA0LjQ2bDE5LTE5YTguNzQgOC43NCAwIDAgMCAwLTEyLjNsLTQ2Ljk0LTQ2Ljk1YTguNyA4LjcgMCAwIDAtMTIuMzEgMG0tMjQuNDEgODMuNjgtMTMuODctMTMuODZhOC40IDguNCAwIDAgMC0xMS44MSAwbC00OC45IDQ4LjkyYTguNCA4LjQgMCAwIDAgMCAxMS44bDI3LjcgMjcuNzFhOC40IDguNCAwIDAgMCAxMS44MiAwbDMxLjQ1LTMxLjVhNDIuNSA0Mi41IDAgMCAxIDMuNjEtNDMuMDciLz48L3N2Zz4K\") center / contain no-repeat";

export type OpentelemetryLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** OpenTelemetry, brand colour #F5A800. */
export function OpentelemetryLogo({ size = 48, variant = "icon", color = "currentColor", alt = "OpenTelemetry", style, ...props }: OpentelemetryLogoProps) {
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

export default OpentelemetryLogo;
