// Monday logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE1NiI+PHBhdGggZmlsbD0iI2Y2MmI1NCIgZD0iTTMxLjg0NiAxNTMuNDg5YTMxLjk3IDMxLjk3IDAgMCAxLTI3Ljg2LTE2LjE2NyAzMC45MSAzMC45MSAwIDAgMSAuODc1LTMxLjgyM2w1Ny4zNzMtOTAuMDk2QTMxLjk5IDMxLjk5IDAgMCAxIDkwLjU1Ni4wMTVhMzEuOTMgMzEuOTMgMCAwIDEgMjcuNDEgMTYuODk2YzUuMzQ5IDEwLjExMyA0LjY4IDIyLjI4LTEuNzI1IDMxLjc3NEw1OC45MDQgMTM4Ljc4YTMxLjk4IDMxLjk4IDAgMCAxLTI3LjA1OCAxNC43MDkiLz48cGF0aCBmaWxsPSIjZmMwIiBkPSJNMTMwLjI1NiAxNTMuNDg4Yy0xMS41NzIgMC0yMi4yMi02LjE4Ny0yNy44MTItMTYuMTNhMzAuODEgMzAuODEgMCAwIDEgLjg3NS0zMS43MzdsNTcuMjY0LTg5Ljg5QTMxLjk0IDMxLjk0IDAgMCAxIDE4OC45My4wMTZjMTEuNjY5LjI1NSAyMi4yNDQgNi43ODIgMjcuNTkyIDE2Ljk5M2EzMC44MSAzMC44MSAwIDAgMS0yLjA2NiAzMS45MmwtNTcuMjUyIDg5Ljg4OWEzMS45MyAzMS45MyAwIDAgMS0yNi45NDggMTQuNjcxIi8+PGVsbGlwc2UgY3g9IjIyNi40NjYiIGN5PSIxMjUuMzI0IiBmaWxsPSIjMDBjYTcyIiByeD0iMjkuNTM4IiByeT0iMjguOTE4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE1NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMzEuODQ2IDE1My40ODlhMzEuOTcgMzEuOTcgMCAwIDEtMjcuODYtMTYuMTY3IDMwLjkxIDMwLjkxIDAgMCAxIC44NzUtMzEuODIzbDU3LjM3My05MC4wOTZBMzEuOTkgMzEuOTkgMCAwIDEgOTAuNTU2LjAxNWEzMS45MyAzMS45MyAwIDAgMSAyNy40MSAxNi44OTZjNS4zNDkgMTAuMTEzIDQuNjggMjIuMjgtMS43MjUgMzEuNzc0TDU4LjkwNCAxMzguNzhhMzEuOTggMzEuOTggMCAwIDEtMjcuMDU4IDE0LjcwOSIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTEzMC4yNTYgMTUzLjQ4OGMtMTEuNTcyIDAtMjIuMjItNi4xODctMjcuODEyLTE2LjEzYTMwLjgxIDMwLjgxIDAgMCAxIC44NzUtMzEuNzM3bDU3LjI2NC04OS44OUEzMS45NCAzMS45NCAwIDAgMSAxODguOTMuMDE2YzExLjY2OS4yNTUgMjIuMjQ0IDYuNzgyIDI3LjU5MiAxNi45OTNhMzAuODEgMzAuODEgMCAwIDEtMi4wNjYgMzEuOTJsLTU3LjI1MiA4OS44ODlhMzEuOTMgMzEuOTMgMCAwIDEtMjYuOTQ4IDE0LjY3MSIvPjxlbGxpcHNlIGN4PSIyMjYuNDY2IiBjeT0iMTI1LjMyNCIgZmlsbD0iY3VycmVudENvbG9yIiByeD0iMjkuNTM4IiByeT0iMjguOTE4Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MondayLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Monday, brand colour #F62B54. */
export function MondayLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Monday", style, ...props }: MondayLogoProps) {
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

export default MondayLogo;
