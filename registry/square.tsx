// Square logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGcgZmlsbD0iIzJlM2I0ZSI+PHBhdGggZD0iTTIxMi43IDBoLTE3MEE0Mi43IDQyLjcgMCAwIDAgMCA0Mi43djE3MGE0Mi43IDQyLjcgMCAwIDAgNDIuNyA0Mi42aDE3MGE0Mi43IDQyLjcgMCAwIDAgNDIuNi00Mi43di0xNzBjMC0yMy41LTE5LTQyLjYtNDIuNy00Mi42TTIwOSAxOTUuNGMwIDcuNS02IDEzLjUtMTMuNSAxMy41SDYwYy03LjQgMC0xMy41LTYtMTMuNS0xMy41VjYwYzAtNy40IDYtMTMuNSAxMy41LTEzLjVoMTM1LjVjNy41IDAgMTMuNSA2IDEzLjUgMTMuNXoiLz48cGF0aCBkPSJNMTAwLjYgMTYyLjVhOCA4IDAgMCAxLTcuOC03Ljh2LTU0YzAtNC40IDMuNS03LjkgNy44LTcuOWg1NC4yYzQuMiAwIDcuNyAzLjUgNy43IDcuOHY1NC4xYzAgNC4zLTMuNSA3LjgtNy44IDcuOHoiLz48L2c+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGcgZmlsbD0iIzRhNWY3ZSI+PHBhdGggZD0iTTIxMi43IDBoLTE3MEE0Mi43IDQyLjcgMCAwIDAgMCA0Mi43djE3MGE0Mi43IDQyLjcgMCAwIDAgNDIuNyA0Mi42aDE3MGE0Mi43IDQyLjcgMCAwIDAgNDIuNi00Mi43di0xNzBjMC0yMy41LTE5LTQyLjYtNDIuNy00Mi42TTIwOSAxOTUuNGMwIDcuNS02IDEzLjUtMTMuNSAxMy41SDYwYy03LjQgMC0xMy41LTYtMTMuNS0xMy41VjYwYzAtNy40IDYtMTMuNSAxMy41LTEzLjVoMTM1LjVjNy41IDAgMTMuNSA2IDEzLjUgMTMuNXoiLz48cGF0aCBkPSJNMTAwLjYgMTYyLjVhOCA4IDAgMCAxLTcuOC03Ljh2LTU0YzAtNC40IDMuNS03LjkgNy44LTcuOWg1NC4yYzQuMiAwIDcuNyAzLjUgNy43IDcuOHY1NC4xYzAgNC4zLTMuNSA3LjgtNy44IDcuOHoiLz48L2c+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNC4wMSAwQTQuMDEgNC4wMSAwIDAgMCAwIDQuMDF2MTUuOThjMCAyLjIxIDEuOCA0IDQuMDEgNC4wMWgxNS45OEMyMi4yIDI0IDI0IDIyLjIgMjQgMTkuOTlWNGE0LjAxIDQuMDEgMCAwIDAtNC4wMS00SDR6bTEuNjIgNC4zNmgxMi43NGMuNyAwIDEuMjYuNTcgMS4yNiAxLjI3djEyLjc0YzAgLjctLjU2IDEuMjctMS4yNiAxLjI3SDUuNjNjLS43IDAtMS4yNi0uNTctMS4yNi0xLjI3VjUuNjNhMS4yNyAxLjI3IDAgMCAxIDEuMjYtMS4yN20zLjgzIDQuMzVhLjczLjczIDAgMCAwLS43My43M3Y1LjA5YzAgLjQuMzIuNzIuNzIuNzJoNS4xYS43My43MyAwIDAgMCAuNzMtLjcyVjkuNDRhLjczLjczIDAgMCAwLS43My0uNzNoLTUuMVoiLz48L3N2Zz4K\") center / contain no-repeat";

export type SquareLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Square, brand colour #3E4348. */
export function SquareLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Square", style, ...props }: SquareLogoProps) {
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

export default SquareLogo;
