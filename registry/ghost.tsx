// Ghost logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxNTE3MWEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBDNS4zNzMgMCAwIDUuMzczIDAgMTJzNS4zNzMgMTIgMTIgMTIgMTItNS4zNzMgMTItMTJTMTguNjI3IDAgMTIgMG0uMjU2IDIuMzEzYzIuNDcuMDA1IDUuMTE2IDIuMDA4IDUuODk4IDIuOTYybC4yNDQuM2MxLjY0IDEuOTk0IDMuNTY5IDQuMzQgMy41NjkgNi45NjYgMCAzLjcxOS0yLjk4IDUuODA4LTYuMTU4IDcuNTA4LTEuNDMzLjc2Ni0yLjk4IDEuNTA4LTQuNzQ4IDEuNTA4LTQuNTQzIDAtOC4zNjYtMy41NjktOC4zNjYtOC4xMTIgMC0uNzA2LjE3LTEuNDI1LjM0Mi0yLjE1LjEyMi0uNTE1LjI0NC0xLjAzMy4zMDctMS41NDkuNTQ4LTQuNTM5IDIuOTY3LTYuNzk1IDguNDIyLTcuNDA4YTQgNCAwIDAgMSAuNDktLjAyNloiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBDNS4zNzMgMCAwIDUuMzczIDAgMTJzNS4zNzMgMTIgMTIgMTIgMTItNS4zNzMgMTItMTJTMTguNjI3IDAgMTIgMG0uMjU2IDIuMzEzYzIuNDcuMDA1IDUuMTE2IDIuMDA4IDUuODk4IDIuOTYybC4yNDQuM2MxLjY0IDEuOTk0IDMuNTY5IDQuMzQgMy41NjkgNi45NjYgMCAzLjcxOS0yLjk4IDUuODA4LTYuMTU4IDcuNTA4LTEuNDMzLjc2Ni0yLjk4IDEuNTA4LTQuNzQ4IDEuNTA4LTQuNTQzIDAtOC4zNjYtMy41NjktOC4zNjYtOC4xMTIgMC0uNzA2LjE3LTEuNDI1LjM0Mi0yLjE1LjEyMi0uNTE1LjI0NC0xLjAzMy4zMDctMS41NDkuNTQ4LTQuNTM5IDIuOTY3LTYuNzk1IDguNDIyLTcuNDA4YTQgNCAwIDAgMSAuNDktLjAyNloiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjM3MyAwIDAgNS4zNzMgMCAxMnM1LjM3MyAxMiAxMiAxMiAxMi01LjM3MyAxMi0xMlMxOC42MjcgMCAxMiAwbS4yNTYgMi4zMTNjMi40Ny4wMDUgNS4xMTYgMi4wMDggNS44OTggMi45NjJsLjI0NC4zYzEuNjQgMS45OTQgMy41NjkgNC4zNCAzLjU2OSA2Ljk2NiAwIDMuNzE5LTIuOTggNS44MDgtNi4xNTggNy41MDgtMS40MzMuNzY2LTIuOTggMS41MDgtNC43NDggMS41MDgtNC41NDMgMC04LjM2Ni0zLjU2OS04LjM2Ni04LjExMiAwLS43MDYuMTctMS40MjUuMzQyLTIuMTUuMTIyLS41MTUuMjQ0LTEuMDMzLjMwNy0xLjU0OS41NDgtNC41MzkgMi45NjctNi43OTUgOC40MjItNy40MDhhNCA0IDAgMCAxIC40OS0uMDI2WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GhostLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Ghost, brand colour #15171A. */
export function GhostLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Ghost", style, ...props }: GhostLogoProps) {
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

export default GhostLogo;
