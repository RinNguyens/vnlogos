// PyTorch logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxMCI+PHRpdGxlPlB5VG9yY2g8L3RpdGxlPjxwYXRoIGZpbGw9IiNlZTRjMmMiIGQ9Ik0xMjcuODI1IDB2NDUuMDUzbC02OS4yMjQgNjkuMjIyYy0zNi4yMjkgMzYuNzQ0LTM2LjIyNSA5NS44NTMuMDEyIDEzMy4yNjRsMS4xMDkgMS4xMjdjMzcuMDIgMzcuNzE5IDk3Ljc5IDM3LjcxOSAxMzUuNTA5IDAgMzcuMzQxLTM2LjY1IDM3LjcxNS05Ni41NzcgMS4xMi0xMzQuMzdsLTEuMTItMS4xNCAyMy4wNS0yMy4wNWM1MC4yOTIgNTAuMjkyIDUwLjI5MiAxMzAuOTY5IDAgMTgxLjYxLTQ5LjI0NCA1MC4yOTItMTMwLjI3IDUwLjI5Mi0xODAuNTYyIDAtNDkuNzktNDkuNzg5LTUwLjI4Ny0xMjkuNy0xLjQ5NC0xODAuMDkybDEuNDk0LTEuNTE4em00NS40MDMgNTAuOTljOS4yNTggMCAxNi43NjQgNy41MDYgMTYuNzY0IDE2Ljc2NCAwIDkuMjU5LTcuNTA2IDE2Ljc2NC0xNi43NjQgMTYuNzY0LTkuMjU5IDAtMTYuNzY0LTcuNTA1LTE2Ljc2NC0xNi43NjQgMC05LjI1OCA3LjUwNS0xNi43NjQgMTYuNzY0LTE2Ljc2NCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDA1IDAgNC45NTIgNy4wNTNhOS44NjUgOS44NjUgMCAwIDAgMCAxNC4wMjIgOS44NjYgOS44NjYgMCAwIDAgMTQuMDIyIDBjMy45ODQtMy45IDMuOTg2LTEwLjIwNS4wODUtMTQuMDIzbC0xLjc0NCAxLjc0M2MyLjkwNCAyLjkwNSAyLjkwNCA3LjYzNCAwIDEwLjUzOHMtNy42MzQgMi45MDQtMTAuNTM4IDAtMi45MDQtNy42MzQgMC0xMC41MzhsNC42NDctNC42NDYuNTgyLS42NjV6bTMuNTY4IDMuODk5YTEuMzI3IDEuMzI3IDAgMCAwLTEuMzI3IDEuMzI3IDEuMzI3IDEuMzI3IDAgMCAwIDEuMzI3IDEuMzI4QTEuMzI3IDEuMzI3IDAgMCAwIDE2LjkgNS4yMjYgMS4zMjcgMS4zMjcgMCAwIDAgMTUuNTczIDMuOXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type PytorchLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** PyTorch, brand colour #EE4C2C. */
export function PytorchLogo({ size = 48, variant = "icon", color = "currentColor", alt = "PyTorch", style, ...props }: PytorchLogoProps) {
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

export default PytorchLogo;
