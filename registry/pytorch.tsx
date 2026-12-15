// PyTorch logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxMCI+PHRpdGxlPlB5VG9yY2g8L3RpdGxlPjxwYXRoIGZpbGw9IiNlZTRjMmMiIGQ9Ik0xMjcuODMgMHY0NS4wNUw1OC42IDExNC4yN2MtMzYuMjMgMzYuNzUtMzYuMjIgOTUuODYuMDEgMTMzLjI3bDEuMTEgMS4xM2MzNy4wMiAzNy43MiA5Ny44IDM3LjcyIDEzNS41MSAwIDM3LjM0LTM2LjY1IDM3LjcyLTk2LjU4IDEuMTItMTM0LjM3bC0xLjEyLTEuMTQgMjMuMDUtMjMuMDVjNTAuMyA1MC4yOSA1MC4zIDEzMC45NiAwIDE4MS42LTQ5LjI0IDUwLjMtMTMwLjI3IDUwLjMtMTgwLjU2IDBhMTI4LjE1IDEyOC4xNSAwIDAgMS0xLjUtMTgwLjA5bDEuNS0xLjUxem00NS40IDUwLjk5YTE2Ljc2IDE2Ljc2IDAgMSAxIDAgMzMuNTMgMTYuNzYgMTYuNzYgMCAwIDEgMC0zMy41MyIvPjwvc3ZnPgo=";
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
