// Hugo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZjQwODgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjc1NCAwYTQgNCAwIDAgMC0yLjA0OS41OTZMMy4zMyA0LjUzMmE0LjI1IDQuMjUgMCAwIDAtMi4wMTcgMy42MTV2OC4wM2E0LjEzIDQuMTMgMCAwIDAgMi4wNjcgMy41NzRsNi40ODYgMy43MzNhMy44OCAzLjg4IDAgMCAwIDMuODM1LjAxOGw3LjA0My0zLjk2NmEzLjgyIDMuODIgMCAwIDAgMS45NDMtMy4zMjNWNy43NTJhMy41NyAzLjU3IDAgMCAwLTEuNzc0LTMuMDg0TDEzLjgxNy41NDFhNCA0IDAgMCAwLTIuMDYzLS41NHptLjAyMiAxLjY3NGMuNDEzLS4wMDYuODI4LjEgMS4yLjMxNWw3LjA5NSA0LjEyN2MuNTg0LjM0Ljk0MS45Ni45NCAxLjYzNXY4LjQ2MmMwIC43NzQtLjQxNCAxLjQ4NC0xLjA4OSAxLjg2NGwtNy4wNDIgMy45NjZhMi4yIDIuMiAwIDAgMS0yLjE3OS0uMDFsLTYuNDg1LTMuNzM0YTIuNDUgMi40NSAwIDAgMS0xLjIyOC0yLjEyM3YtOC4wM2MwLS44OTMuNDYxLTEuNzIgMS4yMjEtMi4xOWw2LjM3Ni0zLjkzNWEyLjMgMi4zIDAgMCAxIDEuMTktLjM0N3ptLTQuNyAzLjg0NFYxOC4zN2gyLjY5di01LjYyaDQuNDZ2NS42MmgyLjY5NlY1LjUxOGgtMi42OTZ2NC42ODFoLTQuNDZWNS41MThaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNzU0IDBhNCA0IDAgMCAwLTIuMDQ5LjU5NkwzLjMzIDQuNTMyYTQuMjUgNC4yNSAwIDAgMC0yLjAxNyAzLjYxNXY4LjAzYTQuMTMgNC4xMyAwIDAgMCAyLjA2NyAzLjU3NGw2LjQ4NiAzLjczM2EzLjg4IDMuODggMCAwIDAgMy44MzUuMDE4bDcuMDQzLTMuOTY2YTMuODIgMy44MiAwIDAgMCAxLjk0My0zLjMyM1Y3Ljc1MmEzLjU3IDMuNTcgMCAwIDAtMS43NzQtMy4wODRMMTMuODE3LjU0MWE0IDQgMCAwIDAtMi4wNjMtLjU0em0uMDIyIDEuNjc0Yy40MTMtLjAwNi44MjguMSAxLjIuMzE1bDcuMDk1IDQuMTI3Yy41ODQuMzQuOTQxLjk2Ljk0IDEuNjM1djguNDYyYzAgLjc3NC0uNDE0IDEuNDg0LTEuMDg5IDEuODY0bC03LjA0MiAzLjk2NmEyLjIgMi4yIDAgMCAxLTIuMTc5LS4wMWwtNi40ODUtMy43MzRhMi40NSAyLjQ1IDAgMCAxLTEuMjI4LTIuMTIzdi04LjAzYzAtLjg5My40NjEtMS43MiAxLjIyMS0yLjE5bDYuMzc2LTMuOTM1YTIuMyAyLjMgMCAwIDEgMS4xOS0uMzQ3em0tNC43IDMuODQ0VjE4LjM3aDIuNjl2LTUuNjJoNC40NnY1LjYyaDIuNjk2VjUuNTE4aC0yLjY5NnY0LjY4MWgtNC40NlY1LjUxOFoiLz48L3N2Zz4K\") center / contain no-repeat";

export type HugoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Hugo, brand colour #FF4088. */
export function HugoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Hugo", style, ...props }: HugoLogoProps) {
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

export default HugoLogo;
