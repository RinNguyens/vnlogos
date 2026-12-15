// Font Awesome logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OCI+PHRpdGxlPkZvbnQgQXdlc29tZTwvdGl0bGU+PHBhdGggZmlsbD0iIzUyOGRkNyIgZD0iTTEwMy45IDkuMmMxOC4xIDAgMzAuNiA0LjYgNDMgOS4ybC45LjMgMS4yLjUgMS4yLjQuNi4yIDEuMi41YTk5IDk5IDAgMCAwIDczLjguM2wxLjItLjQgMS4yLS41IDEuMi0uNC41LS4yIDEuMi0uNS42LS4yIDEuNy0uN2M3LTIuNiAxNC4yLTUuMiAyMi42LTYuOHYxODMuOGExMjQgMTI0IDAgMCAwLTIwLjggNi4ybC0xLjIuNS0yLjMuOS0xLjguNi0uNS4zLTEuMi40Yy0xMSA0LjEtMjIuNCA3LjktMzguOCA3LjlhMTAwIDEwMCAwIDAgMS0zNy03LjJsLTEuMy0uNC0xLjItLjQtMS4yLS41LTEuMi0uNC0xLS40LTEuMi0uNC0uNi0uMy0xLjItLjQtLjYtLjItMS4zLS41YTEwNSAxMDUgMCAwIDAtMzcuNy03LjMgOTUgOTUgMCAwIDAtMzEuNiA1LjN2LTM2LjhhOTUgOTUgMCAwIDEgMzEuNi01LjNjMTYuNyAwIDI4LjUgMy45IDQwIDhsMS4xLjUgMS45LjcuOS4zIDIuNCAxIDEuMi40IDEuMi40LjYuMiAxLjEuNGE5OSA5OSAwIDAgMCA2Ni40IDEuM1Y1OS4yYy04LjkgMy0xOC42IDUuMi0zMS4zIDUuMi0xNS40IDAtMjYuNS0zLjQtMzctNy4ybC0xLjMtLjQtMS4yLS41LTEuMi0uNC0xLjItLjQtMS0uNC0zLTEuMS0xLjMtLjUtMS4yLS40YTk5IDk5IDAgMCAwLTczLjYtLjFsLTEuMS40LTEuMi40LTEuMi41LTEuMS40LTEuMi41LTIuMy45LTEuMi40Yy0xMSA0LjEtMjIuNCA3LjktMzguOCA3LjloLTFWMjcuNmgxYzE2LjQgMCAyNy44LTMuOCAzOC44LTcuOWwxLjItLjQuNS0uMiAxLjItLjUuNi0uMiAxLjgtLjdhMTA1IDEwNSAwIDAgMSA0MC41LTguNSIvPjxwYXRoIGZpbGw9IiMxOTMxNTQiIGQ9Ik0xOC40IDBBMTguNCAxOC40IDAgMCAwIDAgMTguNFYyMzlhMTguNCAxOC40IDAgMCAwIDM2LjggMFYxOC40QzM2LjggOC4yIDI4LjUgMCAxOC40IDAiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OCI+PHRpdGxlPkZvbnQgQXdlc29tZTwvdGl0bGU+PHBhdGggZmlsbD0iIzUyOGRkNyIgZD0iTTEwMy45IDkuMmMxOC4xIDAgMzAuNiA0LjYgNDMgOS4ybC45LjMgMS4yLjUgMS4yLjQuNi4yIDEuMi41YTk5IDk5IDAgMCAwIDczLjguM2wxLjItLjQgMS4yLS41IDEuMi0uNC41LS4yIDEuMi0uNS42LS4yIDEuNy0uN2M3LTIuNiAxNC4yLTUuMiAyMi42LTYuOHYxODMuOGExMjQgMTI0IDAgMCAwLTIwLjggNi4ybC0xLjIuNS0yLjMuOS0xLjguNi0uNS4zLTEuMi40Yy0xMSA0LjEtMjIuNCA3LjktMzguOCA3LjlhMTAwIDEwMCAwIDAgMS0zNy03LjJsLTEuMy0uNC0xLjItLjQtMS4yLS41LTEuMi0uNC0xLS40LTEuMi0uNC0uNi0uMy0xLjItLjQtLjYtLjItMS4zLS41YTEwNSAxMDUgMCAwIDAtMzcuNy03LjMgOTUgOTUgMCAwIDAtMzEuNiA1LjN2LTM2LjhhOTUgOTUgMCAwIDEgMzEuNi01LjNjMTYuNyAwIDI4LjUgMy45IDQwIDhsMS4xLjUgMS45LjcuOS4zIDIuNCAxIDEuMi40IDEuMi40LjYuMiAxLjEuNGE5OSA5OSAwIDAgMCA2Ni40IDEuM1Y1OS4yYy04LjkgMy0xOC42IDUuMi0zMS4zIDUuMi0xNS40IDAtMjYuNS0zLjQtMzctNy4ybC0xLjMtLjQtMS4yLS41LTEuMi0uNC0xLjItLjQtMS0uNC0zLTEuMS0xLjMtLjUtMS4yLS40YTk5IDk5IDAgMCAwLTczLjYtLjFsLTEuMS40LTEuMi40LTEuMi41LTEuMS40LTEuMi41LTIuMy45LTEuMi40Yy0xMSA0LjEtMjIuNCA3LjktMzguOCA3LjloLTFWMjcuNmgxYzE2LjQgMCAyNy44LTMuOCAzOC44LTcuOWwxLjItLjQuNS0uMiAxLjItLjUuNi0uMiAxLjgtLjdhMTA1IDEwNSAwIDAgMSA0MC41LTguNSIvPjxwYXRoIGZpbGw9IiMzMjYxYTciIGQ9Ik0xOC40IDBBMTguNCAxOC40IDAgMCAwIDAgMTguNFYyMzlhMTguNCAxOC40IDAgMCAwIDM2LjggMFYxOC40QzM2LjggOC4yIDI4LjUgMCAxOC40IDAiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNC4zOTMgNC41YTIuNDM4IDIuNDM4IDAgMSAwLTIuOC0uMTQxVjI0aDN2LTNoMTcuNTEzYy42ODQgMCAxLjIzOC0uNTU0IDEuMjM4LTEuMjM3YTEuMiAxLjIgMCAwIDAtLjEwNy0uNTAzbC0yLjg5My02LjUxIDIuODkzLTYuNTFhMS4yIDEuMiAwIDAgMCAuMTA3LS41MDNjMC0uNjgzLS41NTQtMS4yMzctMS4yMzgtMS4yMzdaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type FontAwesomeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Font Awesome, brand colour #538DD7. */
export function FontAwesomeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Font Awesome", style, ...props }: FontAwesomeLogoProps) {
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

export default FontAwesomeLogo;
