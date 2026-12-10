// Windsurf logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwYjEwMGYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIzLjU1IDUuMDY3YTIuMTc3IDIuMTc3IDAgMCAwLTIuMTggMi4xNzd2NC44NjdhMS43NyAxLjc3IDAgMCAxLTEuNzYgMS43NiAxLjgyIDEuODIgMCAwIDEtMS40NzItLjc2NmwtNC45NzEtNy4xYTIuMiAyLjIgMCAwIDAtMS44MS0uOTQyYy0xLjEzNCAwLTIuMTU0Ljk2NC0yLjE1NCAyLjE1M3Y0Ljg5NmMwIC45NzItLjc5NyAxLjc2LTEuNzYgMS43Ni0uNTcgMC0xLjEzNi0uMjg3LTEuNDcyLS43NjZMLjQwOCA1LjE2QS4yMjQuMjI0IDAgMCAwIDAgNS4yODh2NC4yNDVjMCAuMjE1LjA2Ni40MjMuMTg4LjZsNS40NzUgNy44MThjLjMyNC40NjIuOC44MDUgMS4zNTEuOTNhMi4xNjQgMi4xNjQgMCAwIDAgMi42NDUtMi4wOThWMTEuODljMC0uOTcyLjc4Ny0xLjc2IDEuNzYtMS43NmguMDAyYTEuOCAxLjggMCAwIDEgMS40NzIuNzY2bDQuOTcyIDcuMWEyLjE3MiAyLjE3MiAwIDAgMCAzLjk2LTEuMjEydi00Ljg5NWExLjc2IDEuNzYgMCAwIDEgMS43Ni0xLjc2aC4xOTVhLjIyLjIyIDAgMCAwIC4yMi0uMjJWNS4yODdhLjIyLjIyIDAgMCAwLS4yMi0uMjJaIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIzLjU1IDUuMDY3YTIuMTc3IDIuMTc3IDAgMCAwLTIuMTggMi4xNzd2NC44NjdhMS43NyAxLjc3IDAgMCAxLTEuNzYgMS43NiAxLjgyIDEuODIgMCAwIDEtMS40NzItLjc2NmwtNC45NzEtNy4xYTIuMiAyLjIgMCAwIDAtMS44MS0uOTQyYy0xLjEzNCAwLTIuMTU0Ljk2NC0yLjE1NCAyLjE1M3Y0Ljg5NmMwIC45NzItLjc5NyAxLjc2LTEuNzYgMS43Ni0uNTcgMC0xLjEzNi0uMjg3LTEuNDcyLS43NjZMLjQwOCA1LjE2QS4yMjQuMjI0IDAgMCAwIDAgNS4yODh2NC4yNDVjMCAuMjE1LjA2Ni40MjMuMTg4LjZsNS40NzUgNy44MThjLjMyNC40NjIuOC44MDUgMS4zNTEuOTNhMi4xNjQgMi4xNjQgMCAwIDAgMi42NDUtMi4wOThWMTEuODljMC0uOTcyLjc4Ny0xLjc2IDEuNzYtMS43NmguMDAyYTEuOCAxLjggMCAwIDEgMS40NzIuNzY2bDQuOTcyIDcuMWEyLjE3MiAyLjE3MiAwIDAgMCAzLjk2LTEuMjEydi00Ljg5NWExLjc2IDEuNzYgMCAwIDEgMS43Ni0xLjc2aC4xOTVhLjIyLjIyIDAgMCAwIC4yMi0uMjJWNS4yODdhLjIyLjIyIDAgMCAwLS4yMi0uMjJaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuNTUgNS4wNjdhMi4xNzcgMi4xNzcgMCAwIDAtMi4xOCAyLjE3N3Y0Ljg2N2ExLjc3IDEuNzcgMCAwIDEtMS43NiAxLjc2IDEuODIgMS44MiAwIDAgMS0xLjQ3Mi0uNzY2bC00Ljk3MS03LjFhMi4yIDIuMiAwIDAgMC0xLjgxLS45NDJjLTEuMTM0IDAtMi4xNTQuOTY0LTIuMTU0IDIuMTUzdjQuODk2YzAgLjk3Mi0uNzk3IDEuNzYtMS43NiAxLjc2LS41NyAwLTEuMTM2LS4yODctMS40NzItLjc2NkwuNDA4IDUuMTZBLjIyNC4yMjQgMCAwIDAgMCA1LjI4OHY0LjI0NWMwIC4yMTUuMDY2LjQyMy4xODguNmw1LjQ3NSA3LjgxOGMuMzI0LjQ2Mi44LjgwNSAxLjM1MS45M2EyLjE2NCAyLjE2NCAwIDAgMCAyLjY0NS0yLjA5OFYxMS44OWMwLS45NzIuNzg3LTEuNzYgMS43Ni0xLjc2aC4wMDJhMS44IDEuOCAwIDAgMSAxLjQ3Mi43NjZsNC45NzIgNy4xYTIuMTcyIDIuMTcyIDAgMCAwIDMuOTYtMS4yMTJ2LTQuODk1YTEuNzYgMS43NiAwIDAgMSAxLjc2LTEuNzZoLjE5NWEuMjIuMjIgMCAwIDAgLjIyLS4yMlY1LjI4N2EuMjIuMjIgMCAwIDAtLjIyLS4yMloiLz48L3N2Zz4K\") center / contain no-repeat";

export type WindsurfLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Windsurf, brand colour #0B100F. */
export function WindsurfLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Windsurf", style, ...props }: WindsurfLogoProps) {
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

export default WindsurfLogo;
