// Solidity logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM5OCI+PHRpdGxlPlNvbGlkaXR5PC90aXRsZT48cGF0aCBkPSJtMTkxLjUgMC02My45IDExMy41SDBMNjMuOCAweiIgb3BhY2l0eT0iLjUiLz48cGF0aCBkPSJNMTI3LjYgMTEzLjVoMTI3LjdMMTkxLjUgMEg2My44eiIgb3BhY2l0eT0iLjYiLz48cGF0aCBkPSJtNjMuOCAyMjcgNjMuOC0xMTMuNUw2My44IDAgMCAxMTMuNXoiIG9wYWNpdHk9Ii44Ii8+PHBhdGggZD0ibTY0LjQgMzk3LjMgNjQtMTEzLjZIMjU2bC02My45IDExMy42eiIgb3BhY2l0eT0iLjUiLz48cGF0aCBkPSJNMTI4LjMgMjgzLjdILjZsNjMuOCAxMTMuNmgxMjcuN3oiIG9wYWNpdHk9Ii42Ii8+PHBhdGggZD0ibTE5Mi4xIDE3MC4zLTYzLjggMTEzLjQgNjMuOCAxMTMuNkwyNTYgMjgzLjd6IiBvcGFjaXR5PSIuOCIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM5OCI+PHRpdGxlPlNvbGlkaXR5PC90aXRsZT48cGF0aCBkPSJtMTkxLjUgMC02My45IDExMy41SDBMNjMuOCAweiIgb3BhY2l0eT0iLjUiLz48cGF0aCBkPSJNMTI3LjYgMTEzLjVoMTI3LjdMMTkxLjUgMEg2My44eiIgb3BhY2l0eT0iLjYiLz48cGF0aCBkPSJtNjMuOCAyMjcgNjMuOC0xMTMuNUw2My44IDAgMCAxMTMuNXoiIG9wYWNpdHk9Ii44Ii8+PHBhdGggZD0ibTY0LjQgMzk3LjMgNjQtMTEzLjZIMjU2bC02My45IDExMy42eiIgb3BhY2l0eT0iLjUiLz48cGF0aCBkPSJNMTI4LjMgMjgzLjdILjZsNjMuOCAxMTMuNmgxMjcuN3oiIG9wYWNpdHk9Ii42Ii8+PHBhdGggZD0ibTE5Mi4xIDE3MC4zLTYzLjggMTEzLjQgNjMuOCAxMTMuNkwyNTYgMjgzLjd6IiBvcGFjaXR5PSIuOCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMzk4Ij48dGl0bGU+U29saWRpdHk8L3RpdGxlPjxwYXRoIGQ9Im0xOTEuNSAwLTYzLjkgMTEzLjVIMEw2My44IDB6IiBvcGFjaXR5PSIuNSIvPjxwYXRoIGQ9Ik0xMjcuNiAxMTMuNWgxMjcuN0wxOTEuNSAwSDYzLjh6IiBvcGFjaXR5PSIuNiIvPjxwYXRoIGQ9Im02My44IDIyNyA2My44LTExMy41TDYzLjggMCAwIDExMy41eiIgb3BhY2l0eT0iLjgiLz48cGF0aCBkPSJtNjQuNCAzOTcuMyA2NC0xMTMuNkgyNTZsLTYzLjkgMTEzLjZ6IiBvcGFjaXR5PSIuNSIvPjxwYXRoIGQ9Ik0xMjguMyAyODMuN0guNmw2My44IDExMy42aDEyNy43eiIgb3BhY2l0eT0iLjYiLz48cGF0aCBkPSJtMTkyLjEgMTcwLjMtNjMuOCAxMTMuNCA2My44IDExMy42TDI1NiAyODMuN3oiIG9wYWNpdHk9Ii44Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type SolidityLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Solidity. */
export function SolidityLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Solidity", style, ...props }: SolidityLogoProps) {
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

export default SolidityLogo;
