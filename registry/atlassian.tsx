// Atlassian logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDUyY2MiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTcuMTIgMTEuMDg0YS42ODMuNjgzIDAgMCAwLTEuMTYuMTI2TC4wNzUgMjIuOTc0YS43MDMuNzAzIDAgMCAwIC42MyAxLjAxOGg4LjE5YS42OC42OCAwIDAgMCAuNjMtLjM5YzEuNzY3LTMuNjUuNjk2LTkuMjAzLTIuNDA2LTEyLjUyek0xMS40MzQuMzg2YTE1LjUyIDE1LjUyIDAgMCAwLS45MDYgMTUuMzE3bDMuOTUgNy45YS43LjcgMCAwIDAgLjYyOC4zODhoOC4xOWEuNzAzLjcwMyAwIDAgMCAuNjMtMS4wMTdMMTIuNjMuMzhhLjY2NC42NjQgMCAwIDAtMS4xOTYuMDA2Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDU4ZGIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTcuMTIgMTEuMDg0YS42ODMuNjgzIDAgMCAwLTEuMTYuMTI2TC4wNzUgMjIuOTc0YS43MDMuNzAzIDAgMCAwIC42MyAxLjAxOGg4LjE5YS42OC42OCAwIDAgMCAuNjMtLjM5YzEuNzY3LTMuNjUuNjk2LTkuMjAzLTIuNDA2LTEyLjUyek0xMS40MzQuMzg2YTE1LjUyIDE1LjUyIDAgMCAwLS45MDYgMTUuMzE3bDMuOTUgNy45YS43LjcgMCAwIDAgLjYyOC4zODhoOC4xOWEuNzAzLjcwMyAwIDAgMCAuNjMtMS4wMTdMMTIuNjMuMzhhLjY2NC42NjQgMCAwIDAtMS4xOTYuMDA2Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNy4xMiAxMS4wODRhLjY4My42ODMgMCAwIDAtMS4xNi4xMjZMLjA3NSAyMi45NzRhLjcwMy43MDMgMCAwIDAgLjYzIDEuMDE4aDguMTlhLjY4LjY4IDAgMCAwIC42My0uMzljMS43NjctMy42NS42OTYtOS4yMDMtMi40MDYtMTIuNTJ6TTExLjQzNC4zODZhMTUuNTIgMTUuNTIgMCAwIDAtLjkwNiAxNS4zMTdsMy45NSA3LjlhLjcuNyAwIDAgMCAuNjI4LjM4OGg4LjE5YS43MDMuNzAzIDAgMCAwIC42My0xLjAxN0wxMi42My4zOGEuNjY0LjY2NCAwIDAgMC0xLjE5Ni4wMDYiLz48L3N2Zz4K\") center / contain no-repeat";

export type AtlassianLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Atlassian, brand colour #0052CC. */
export function AtlassianLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Atlassian", style, ...props }: AtlassianLogoProps) {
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

export default AtlassianLogo;
