// UIkit logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NyI+PHBhdGggZmlsbD0iIzIzOTZmMyIgZD0iTTE3NC42NTYgMjguNDM4IDEyNS43MTcgMCA3NC42NDYgMzEuNzIzbDQ5LjYyMSAyNy40MTR6bTIzLjQwMyAxMi4yNDVMMTQ3LjUyIDcxLjQyNGw1Ny4yOCAzMy4xMDlWMTkybC03Ny4yNDggNDMuOTA0TDUxLjIgMTkydi02OC4yNjdMMCA5OC4zMDR2MTIzLjU2M2wxMjUuNzE3IDc0LjY2NkwyNTYgMjIyLjQyMlY3NC4xNTV6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIxLjI3IiBoZWlnaHQ9IjE0MC42OSIgdmlld0JveD0iMjMuMzcgMTQuMTIgMTIxLjI3IDE0MC42OSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICAgIDx0aXRsZT5VSWtpdDwvdGl0bGU+CiAgICA8cGF0aCBkPSJNMTE3LjQsMzMuMyw5My4zLDQ3LjlsMjcuOCwxNS44djQxLjVMODMuOCwxMjYsNDcuMSwxMDUuMlY3M0wyMyw2MC43djU4LjlsNTkuOSwzNS4yTDE0NSwxMTkuNlY0OS4yWm0tMTEuMi01LjhMODIuOSwxNCw1OC42LDI5LjFsMjMuNiwxM1oiIGZpbGw9IiNmZmYiLz4KPC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTcuNjk3IDMuMjkyLTQuMTA5IDIuNDg5IDQuNzM4IDIuNjk2djcuMDc3bC02LjM2NSAzLjUzOC02LjI1OC0zLjUzOHYtNS40ODVMMS41OTYgNy45NTZWMThsMTAuMjE5IDYgMTAuNTg5LTZWNi4wMDJ6bS0xLjkwNC0uOTg5TDExLjgxMyAwIDcuNjY1IDIuNTY4bDQuMDMyIDIuMjE4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type UikitLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** UIkit, brand colour #2396F3. */
export function UikitLogo({ size = 48, variant = "icon", color = "currentColor", alt = "UIkit", style, ...props }: UikitLogoProps) {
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

export default UikitLogo;
