// Bluesky logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNiI+PHRpdGxlPkJsdWVza3k8L3RpdGxlPjxwYXRoIGZpbGw9IiMxMTg1ZmUiIGQ9Ik01NS40OTEgMTUuMTcyYzI5LjM1IDIyLjAzNSA2MC45MTcgNjYuNzEyIDcyLjUwOSA5MC42ODYgMTEuNTkyLTIzLjk3NCA0My4xNTktNjguNjUxIDcyLjUwOS05MC42ODZDMjIxLjY4Ni0uNzI3IDI1Ni0xMy4wMjggMjU2IDI2LjExNmMwIDcuODE4LTQuNDgyIDY1LjY3NC03LjExMSA3NS4wNjgtOS4xMzggMzIuNjU0LTQyLjQzNiA0MC45ODMtNzIuMDU3IDM1Ljk0MiA1MS43NzUgOC44MTIgNjQuOTQ2IDM4IDM2LjUwMSA2Ny4xODctNTQuMDIxIDU1LjQzMy03Ny42NDQtMTMuOTA4LTgzLjY5Ni0zMS42NzYtMS4xMS0zLjI1Ny0xLjYzLTQuNzgtMS42MzctMy40ODUtLjAwOC0xLjI5Ni0uNTI3LjIyOC0xLjYzNyAzLjQ4NS02LjA1MiAxNy43NjgtMjkuNjc1IDg3LjExLTgzLjY5NiAzMS42NzYtMjguNDQ1LTI5LjE4Ny0xNS4yNzQtNTguMzc1IDM2LjUtNjcuMTg3LTI5LjYyIDUuMDQxLTYyLjkxOC0zLjI4OC03Mi4wNTYtMzUuOTQyQzQuNDgyIDkxLjc5IDAgMzMuOTM0IDAgMjYuMTE2IDAtMTMuMDI4IDM0LjMxNC0uNzI3IDU1LjQ5MSAxNS4xNzIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNS4yMDIgMi44NTdDNy45NTQgNC45MjIgMTAuOTEzIDkuMTEgMTIgMTEuMzU4YzEuMDg3LTIuMjQ3IDQuMDQ2LTYuNDM2IDYuNzk4LTguNTAxQzIwLjc4MyAxLjM2NiAyNCAuMjEzIDI0IDMuODgzYzAgLjczMi0uNDIgNi4xNTYtLjY2NyA3LjAzNy0uODU2IDMuMDYxLTMuOTc4IDMuODQyLTYuNzU1IDMuMzcgNC44NTQuODI2IDYuMDg5IDMuNTYyIDMuNDIyIDYuMjk5LTUuMDY1IDUuMTk2LTcuMjgtMS4zMDQtNy44NDctMi45Ny0uMTA0LS4zMDUtLjE1Mi0uNDQ4LS4xNTMtLjMyNyAwLS4xMjEtLjA1LjAyMi0uMTUzLjMyNy0uNTY4IDEuNjY2LTIuNzgyIDguMTY2LTcuODQ3IDIuOTctMi42NjctMi43MzctMS40MzItNS40NzMgMy40MjItNi4zLTIuNzc3LjQ3My01Ljg5OS0uMzA4LTYuNzU1LTMuMzY5Qy40MiAxMC4wNCAwIDQuNjE1IDAgMy44ODNjMC0zLjY3IDMuMjE3LTIuNTE3IDUuMjAyLTEuMDI2Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type BlueskyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bluesky, brand colour #1185FE. */
export function BlueskyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bluesky", style, ...props }: BlueskyLogoProps) {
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

export default BlueskyLogo;
