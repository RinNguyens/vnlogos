// Drizzle ORM logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2Yzk3MDciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTUuMzUzIDExLjgyM2ExLjAzNiAxLjAzNiAwIDAgMC0uMzk1LTEuNDIyIDEuMDYzIDEuMDYzIDAgMCAwLTEuNDM3LjM5OUwuMTM4IDE2LjcwMmExLjAzNSAxLjAzNSAwIDAgMCAuMzk1IDEuNDIyIDEuMDYzIDEuMDYzIDAgMCAwIDEuNDM3LS4zOTh6bTExLjIxNiAwYTEuMDM2IDEuMDM2IDAgMCAwLS4zOTQtMS40MjIgMS4wNjQgMS4wNjQgMCAwIDAtMS40MzguMzk5bC0zLjM4MiA1LjkwMmExLjAzNiAxLjAzNiAwIDAgMCAuMzk0IDEuNDIyYy41MDYuMjgzIDEuMTUuMTA0IDEuNDM4LS4zOTh6bTcuMjkzLTQuNTI1YTEuMDM2IDEuMDM2IDAgMCAwLS4zOTUtMS40MjIgMS4wNiAxLjA2IDAgMCAwLTEuNDM3LjM5OWwtMy4zODMgNS45MDJhMS4wMzYgMS4wMzYgMCAwIDAgLjM5NSAxLjQyMiAxLjA2MyAxLjA2MyAwIDAgMCAxLjQzNy0uMzk5em0tMTEuMjE5IDBhMS4wMzUgMS4wMzUgMCAwIDAtLjM5NC0xLjQyMiAxLjA2NCAxLjA2NCAwIDAgMC0xLjQzOC4zOThsLTMuMzgyIDUuOTAzYTEuMDM2IDEuMDM2IDAgMCAwIC4zOTQgMS40MjJjLjUwNi4yODIgMS4xNS4xMDQgMS40MzgtLjM5OXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNjNWY3NGYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTUuMzUzIDExLjgyM2ExLjAzNiAxLjAzNiAwIDAgMC0uMzk1LTEuNDIyIDEuMDYzIDEuMDYzIDAgMCAwLTEuNDM3LjM5OUwuMTM4IDE2LjcwMmExLjAzNSAxLjAzNSAwIDAgMCAuMzk1IDEuNDIyIDEuMDYzIDEuMDYzIDAgMCAwIDEuNDM3LS4zOTh6bTExLjIxNiAwYTEuMDM2IDEuMDM2IDAgMCAwLS4zOTQtMS40MjIgMS4wNjQgMS4wNjQgMCAwIDAtMS40MzguMzk5bC0zLjM4MiA1LjkwMmExLjAzNiAxLjAzNiAwIDAgMCAuMzk0IDEuNDIyYy41MDYuMjgzIDEuMTUuMTA0IDEuNDM4LS4zOTh6bTcuMjkzLTQuNTI1YTEuMDM2IDEuMDM2IDAgMCAwLS4zOTUtMS40MjIgMS4wNiAxLjA2IDAgMCAwLTEuNDM3LjM5OWwtMy4zODMgNS45MDJhMS4wMzYgMS4wMzYgMCAwIDAgLjM5NSAxLjQyMiAxLjA2MyAxLjA2MyAwIDAgMCAxLjQzNy0uMzk5em0tMTEuMjE5IDBhMS4wMzUgMS4wMzUgMCAwIDAtLjM5NC0xLjQyMiAxLjA2NCAxLjA2NCAwIDAgMC0xLjQzOC4zOThsLTMuMzgyIDUuOTAzYTEuMDM2IDEuMDM2IDAgMCAwIC4zOTQgMS40MjJjLjUwNi4yODIgMS4xNS4xMDQgMS40MzgtLjM5OXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNS4zNTMgMTEuODIzYTEuMDM2IDEuMDM2IDAgMCAwLS4zOTUtMS40MjIgMS4wNjMgMS4wNjMgMCAwIDAtMS40MzcuMzk5TC4xMzggMTYuNzAyYTEuMDM1IDEuMDM1IDAgMCAwIC4zOTUgMS40MjIgMS4wNjMgMS4wNjMgMCAwIDAgMS40MzctLjM5OHptMTEuMjE2IDBhMS4wMzYgMS4wMzYgMCAwIDAtLjM5NC0xLjQyMiAxLjA2NCAxLjA2NCAwIDAgMC0xLjQzOC4zOTlsLTMuMzgyIDUuOTAyYTEuMDM2IDEuMDM2IDAgMCAwIC4zOTQgMS40MjJjLjUwNi4yODMgMS4xNS4xMDQgMS40MzgtLjM5OHptNy4yOTMtNC41MjVhMS4wMzYgMS4wMzYgMCAwIDAtLjM5NS0xLjQyMiAxLjA2IDEuMDYgMCAwIDAtMS40MzcuMzk5bC0zLjM4MyA1LjkwMmExLjAzNiAxLjAzNiAwIDAgMCAuMzk1IDEuNDIyIDEuMDYzIDEuMDYzIDAgMCAwIDEuNDM3LS4zOTl6bS0xMS4yMTkgMGExLjAzNSAxLjAzNSAwIDAgMC0uMzk0LTEuNDIyIDEuMDY0IDEuMDY0IDAgMCAwLTEuNDM4LjM5OGwtMy4zODIgNS45MDNhMS4wMzYgMS4wMzYgMCAwIDAgLjM5NCAxLjQyMmMuNTA2LjI4MiAxLjE1LjEwNCAxLjQzOC0uMzk5eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type DrizzleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Drizzle ORM, brand colour #C5F74F. */
export function DrizzleLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Drizzle ORM", style, ...props }: DrizzleLogoProps) {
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

export default DrizzleLogo;
