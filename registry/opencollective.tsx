// Open Collective logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2I4ZDNmNCIgZD0iTTIwOS43NjUgMTI4LjE1YzAgMTYuMDEzLTQuOSAzMS4zNC0xMy4yNjYgNDQuNTc1bDMzLjQ0NyAzMy40NDdhMTI4LjkgMTI4LjkgMCAwIDAgMjUuNzgzLTc3LjM1YzAtMjkuMjY1LTkuNzU0LTU1Ljc1MS0yNi40Ny03Ny4zMzZsLTMyLjc3NiAzMi43MjlhNzkuNDQgNzkuNDQgMCAwIDEgMTMuMjY3IDQzLjg4OHoiLz48cGF0aCBmaWxsPSIjN2ZhZGYyIiBkPSJNMTI3LjUxMyAyMTAuMzU1Yy00NS4zNjctLjA4Ni04Mi4xMjUtMzYuODM4LTgyLjIyLTgyLjIwNS4wNjktNDUuMzg2IDM2LjgzNS04Mi4xNjYgODIuMjItODIuMjUyIDE2LjczMiAwIDMyLjA1OCA0LjkwMSA0NC42MDcgMTMuMjY3bDMyLjc0NC0zMi43NzZBMTI4Ljk3IDEyOC45NyAwIDAgMCAxMjcuNTE0LjYzNkM1Ny4xMjMuNjM2IDAgNTcuNzYgMCAxMjguMTVjMCA3MC4zNTkgNTcuMTI0IDEyNy41MTMgMTI3LjUxMyAxMjcuNTEzYTEyNS4xMyAxMjUuMTMgMCAwIDAgNzcuMzUxLTI2LjUwMWwtMzMuNDQ3LTMzLjQzMWMtMTEuODYxIDkuNzU0LTI3LjE1NyAxNC42MjQtNDMuOTA0IDE0LjYyNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjM3MyAwIDAgNS4zNzMgMCAxMnM1LjM3MyAxMiAxMiAxMmMyLjU0IDAgNC44OTQtLjc5IDYuODM0LTIuMTM1bC0zLjEwNy0zLjEwOWE3LjcxNSA3LjcxNSAwIDEgMSAwLTEzLjUxMmwzLjEwNy0zLjEwOUExMS45NCAxMS45NCAwIDAgMCAxMiAwbTkuODY1IDUuMTY2LTMuMTA5IDMuMTA3QTcuNyA3LjcgMCAwIDEgMTkuNzE1IDEyYTcuNyA3LjcgMCAwIDEtLjk1OSAzLjcyN2wzLjEwOSAzLjEwN0ExMS45NCAxMS45NCAwIDAgMCAyNCAxMmMwLTIuNTQtLjc5LTQuODk0LTIuMTM1LTYuODM0Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type OpencollectiveLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Open Collective, brand colour #7FADF2. */
export function OpencollectiveLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Open Collective", style, ...props }: OpencollectiveLogoProps) {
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

export default OpencollectiveLogo;
