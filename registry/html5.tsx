// HTML5 logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM2MSI+PHBhdGggZmlsbD0iI2U0NGQyNiIgZD0ibTI1NS41NTUgNzAuNzY2LTIzLjI0MSAyNjAuMzYtMTA0LjQ3IDI4Ljk2Mi0xMDQuMTgyLTI4LjkyMkwuNDQ1IDcwLjc2NnoiLz48cGF0aCBmaWxsPSIjZjE2NTI5IiBkPSJtMTI4IDMzNy45NSA4NC40MTctMjMuNDAzIDE5Ljg2LTIyMi40OUgxMjh6Ii8+PHBhdGggZmlsbD0iI2ViZWJlYiIgZD0iTTgyLjgyIDE1NS45MzJIMTI4di0zMS45MzdINDcuOTE3bC43NjQgOC41NjggNy44NSA4OC4wMUgxMjh2LTMxLjkzN0g4NS43Mzl6bTcuMTk4IDgwLjYxaC0zMi4wNmw0LjQ3NCA1MC4xNDYgNjUuNDIxIDE4LjE2LjE0Ny0uMDRWMjcxLjU4bC0uMTQuMDM3LTM1LjU2OC05LjYwNHoiLz48cGF0aCBkPSJNMjQuMTggMGgxNi4yM3YxNi4wMzVoMTQuODQ3VjBoMTYuMjMxdjQ4LjU1OGgtMTYuMjN2LTE2LjI2SDQwLjQxMXYxNi4yNmgtMTYuMjNWME05Mi44MyAxNi4xMDNINzguNTQ0VjBoNDQuODE0djE2LjEwM2gtMTQuMjk1djMyLjQ1NWgtMTYuMjNWMTYuMTAzek0xMzAuNDcgMGgxNi45MjNsMTAuNDEgMTcuMDYyTDE2OC4yMDMgMGgxNi45M3Y0OC41NThoLTE2LjE2NFYyNC40OWwtMTEuMTY2IDE3LjI2NWgtLjI4TDE0Ni4zNSAyNC40OXYyNC4wNjhoLTE1Ljg4em02Mi43NCAwaDE2LjIzNXYzMi41MDhoMjIuODI0djE2LjA1aC0zOS4wNnoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTI3Ljg5IDIyMC41NzNoMzkuMzI3bC0zLjcwOCA0MS40Mi0zNS42MiA5LjYxNHYzMy4yMjZsNjUuNDczLTE4LjE0NS40OC01LjM5NiA3LjUwNi04NC4wOC43NzktOC41NzZIMTI3Ljg5em0wLTY0LjcxOXYuMDc4aDc3LjE0M2wuNjQtNy4xNzggMS40NTYtMTYuMTkxLjc2My04LjU2OEgxMjcuODl6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM2MSI+PHBhdGggZmlsbD0iI2U0NGQyNiIgZD0ibTI1NS41NTUgNzAuNzY2LTIzLjI0MSAyNjAuMzYtMTA0LjQ3IDI4Ljk2Mi0xMDQuMTgyLTI4LjkyMkwuNDQ1IDcwLjc2NnoiLz48cGF0aCBmaWxsPSIjZjE2NTI5IiBkPSJtMTI4IDMzNy45NSA4NC40MTctMjMuNDAzIDE5Ljg2LTIyMi40OUgxMjh6Ii8+PHBhdGggZmlsbD0iIzBhMGEwYSIgZD0iTTgyLjgyIDE1NS45MzJIMTI4di0zMS45MzdINDcuOTE3bC43NjQgOC41NjggNy44NSA4OC4wMUgxMjh2LTMxLjkzN0g4NS43Mzl6bTcuMTk4IDgwLjYxaC0zMi4wNmw0LjQ3NCA1MC4xNDYgNjUuNDIxIDE4LjE2LjE0Ny0uMDRWMjcxLjU4bC0uMTQuMDM3LTM1LjU2OC05LjYwNHoiLz48cGF0aCBkPSJNMjQuMTggMGgxNi4yM3YxNi4wMzVoMTQuODQ3VjBoMTYuMjMxdjQ4LjU1OGgtMTYuMjN2LTE2LjI2SDQwLjQxMXYxNi4yNmgtMTYuMjNWME05Mi44MyAxNi4xMDNINzguNTQ0VjBoNDQuODE0djE2LjEwM2gtMTQuMjk1djMyLjQ1NWgtMTYuMjNWMTYuMTAzek0xMzAuNDcgMGgxNi45MjNsMTAuNDEgMTcuMDYyTDE2OC4yMDMgMGgxNi45M3Y0OC41NThoLTE2LjE2NFYyNC40OWwtMTEuMTY2IDE3LjI2NWgtLjI4TDE0Ni4zNSAyNC40OXYyNC4wNjhoLTE1Ljg4em02Mi43NCAwaDE2LjIzNXYzMi41MDhoMjIuODI0djE2LjA1aC0zOS4wNnoiLz48cGF0aCBmaWxsPSIjMGEwYTBhIiBkPSJNMTI3Ljg5IDIyMC41NzNoMzkuMzI3bC0zLjcwOCA0MS40Mi0zNS42MiA5LjYxNHYzMy4yMjZsNjUuNDczLTE4LjE0NS40OC01LjM5NiA3LjUwNi04NC4wOC43NzktOC41NzZIMTI3Ljg5em0wLTY0LjcxOXYuMDc4aDc3LjE0M2wuNjQtNy4xNzggMS40NTYtMTYuMTkxLjc2My04LjU2OEgxMjcuODl6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS41IDBoMjFsLTEuOTEgMjEuNTYzTDExLjk3NyAyNGwtOC41NjQtMi40Mzh6bTcuMDMxIDkuNzUtLjIzMi0yLjcxOCAxMC4wNTkuMDAzLjIzLTIuNjIyTDUuNDEyIDQuNDFsLjY5OCA4LjAxaDkuMTI2bC0uMzI2IDMuNDI2LTIuOTEuODA0LTIuOTU1LS44MS0uMTg4LTIuMTFINi4yNDhsLjMzIDQuMTcxTDEyIDE5LjM1MWw1LjM3OS0xLjQ0My43NDQtOC4xNTd6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type Html5LogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** HTML5, brand colour #E34F26. */
export function Html5Logo({ size = 48, variant = "icon", color = "currentColor", alt = "HTML5", style, ...props }: Html5LogoProps) {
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

export default Html5Logo;
