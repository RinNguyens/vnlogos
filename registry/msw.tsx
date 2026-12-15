// MSW logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk1TVzwvdGl0bGU+PHBhdGggZmlsbD0iIzcwMjExZCIgZD0iTTM1LjA5IDI4LjU0QTU2LjcgNTYuNyAwIDAgMCAxNC40MiA2Ni43TDAgMjAzLjk1bC4wOCAyLjM2LjAzLjhhMzUuMiAzNS4yIDAgMCAwIDEwLjIyIDIyLjY4IDM1IDM1IDAgMCAwIDI0Ljc5IDEwLjI5bDEzNC42My0uMTEgMS40LS4wMmE1Ni42IDU2LjYgMCAwIDAgNTQuOTgtNTMuNzcgNTYuOCA1Ni44IDAgMCAwLTE0LjQzLTQwLjk1TDExMi42IDM0LjdsLS45NS0xLjA0YTU2LjcgNTYuNyAwIDAgMC0zNS4wOC0xNy40MiA1Ni4yIDU2LjIgMCAwIDAtNDEuNDggMTIuM003MS4yMiA2Ni45YTUuOCA1LjggMCAwIDEgMy41NyAxLjc1bDk5LjIyIDExMC42N2E1LjcgNS43IDAgMCAxIDEuNDggNC4yIDUuNyA1LjcgMCAwIDEtMS45MSA0LjAxIDUuOCA1LjggMCAwIDEtMy42OSAxLjVsLTExNy4zMy4xIDEyLjMtMTE3LjA3YTUuNyA1LjcgMCAwIDEgMi4xMS0zLjkgNS43IDUuNyAwIDAgMSA0LjI1LTEuMjYiLz48cGF0aCBmaWxsPSIjZWQ3MzQ0IiBkPSJNMjIwLjc0IDAgMzUuMi4xNSAzMy43LjJsLS44NS4wNGEzNSAzNSAwIDAgMC0yMS4xNiA5QTM1LjQgMzUuNCAwIDAgMCAuMDkgMzMuNjVhMzUuNCAzNS40IDAgMCAwIDkgMjUuNUwxNzUuMDYgMjQ0LjNsMS4wNCAxLjEuNi42MWEzNSAzNSAwIDAgMCAyMC44IDkuOCAzNSAzNSAwIDAgMCAyNS44NC03LjY3IDM1LjQgMzUuNCAwIDAgMCAxMi44Ny0yMy43NkwyNTYgMzYuMjhsLS4wNy0yLjM4LS4wNC0uOGEzNS40IDM1LjQgMCAwIDAtMTAuMjYtMjIuNzdBMzUgMzUgMCAwIDAgMjIwLjczIDBtLTE3LjI4IDUwLjk1TDE4OS40NCAxODQuMiA3MC4wOCA1MS4wNnoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk1TVzwvdGl0bGU+PHBhdGggZmlsbD0iI2FkMzMyZCIgZD0iTTM1LjA5IDI4LjU0QTU2LjcgNTYuNyAwIDAgMCAxNC40MiA2Ni43TDAgMjAzLjk1bC4wOCAyLjM2LjAzLjhhMzUuMiAzNS4yIDAgMCAwIDEwLjIyIDIyLjY4IDM1IDM1IDAgMCAwIDI0Ljc5IDEwLjI5bDEzNC42My0uMTEgMS40LS4wMmE1Ni42IDU2LjYgMCAwIDAgNTQuOTgtNTMuNzcgNTYuOCA1Ni44IDAgMCAwLTE0LjQzLTQwLjk1TDExMi42IDM0LjdsLS45NS0xLjA0YTU2LjcgNTYuNyAwIDAgMC0zNS4wOC0xNy40MiA1Ni4yIDU2LjIgMCAwIDAtNDEuNDggMTIuM003MS4yMiA2Ni45YTUuOCA1LjggMCAwIDEgMy41NyAxLjc1bDk5LjIyIDExMC42N2E1LjcgNS43IDAgMCAxIDEuNDggNC4yIDUuNyA1LjcgMCAwIDEtMS45MSA0LjAxIDUuOCA1LjggMCAwIDEtMy42OSAxLjVsLTExNy4zMy4xIDEyLjMtMTE3LjA3YTUuNyA1LjcgMCAwIDEgMi4xMS0zLjkgNS43IDUuNyAwIDAgMSA0LjI1LTEuMjYiLz48cGF0aCBmaWxsPSIjZWQ3MzQ0IiBkPSJNMjIwLjc0IDAgMzUuMi4xNSAzMy43LjJsLS44NS4wNGEzNSAzNSAwIDAgMC0yMS4xNiA5QTM1LjQgMzUuNCAwIDAgMCAuMDkgMzMuNjVhMzUuNCAzNS40IDAgMCAwIDkgMjUuNUwxNzUuMDYgMjQ0LjNsMS4wNCAxLjEuNi42MWEzNSAzNSAwIDAgMCAyMC44IDkuOCAzNSAzNSAwIDAgMCAyNS44NC03LjY3IDM1LjQgMzUuNCAwIDAgMCAxMi44Ny0yMy43NkwyNTYgMzYuMjhsLS4wNy0yLjM4LS4wNC0uOGEzNS40IDM1LjQgMCAwIDAtMTAuMjYtMjIuNzdBMzUgMzUgMCAwIDAgMjIwLjczIDBtLTE3LjI4IDUwLjk1TDE4OS40NCAxODQuMiA3MC4wOCA1MS4wNnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk1TVzwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMzUgMjguNWMtMTEuNSA5LjQtMTkgMjMtMjAuNiAzOC4yTDAgMjA0djIuM2wuMS44YTM1IDM1IDAgMCAwIDEwLjIgMjIuN0EzNSAzNSAwIDAgMCAzNS4xIDI0MGwxMzQuNy0uMWgxLjRhNTYuNiA1Ni42IDAgMCAwIDQwLjUtOTQuOGwtOTktMTEwLjUtMS0xQTU2LjcgNTYuNyAwIDAgMCAzNSAyOC41TTcxLjIgNjdhNiA2IDAgMCAxIDMuNiAxLjhMMTc0IDE3OS4zYTYgNiAwIDAgMSAxLjUgNC4yIDYgNiAwIDAgMS0yIDQgNiA2IDAgMCAxLTMuNiAxLjVsLTExNy4zLjEgMTIuMy0xMTdhNiA2IDAgMCAxIDItNCA2IDYgMCAwIDEgNC4zLTEuMiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTIyMC43IDAgMzUuMi4yaC0yLjRhMzUgMzUgMCAwIDAtMjEuMSA5QTM1IDM1IDAgMCAwIDAgMzMuNmEzNSAzNSAwIDAgMCA5IDI1LjZsMTY2IDE4NS4xIDEgMS4xLjYuNmEzNSAzNSAwIDAgMCAyMC44IDkuOCAzNSAzNSAwIDAgMCAyNS44LTcuNyAzNSAzNSAwIDAgMCAxMy0yMy43TDI1NiAzNi4zdi0yLjRsLS4xLS44YTM1IDM1IDAgMCAwLTEwLjMtMjIuOEEzNSAzNSAwIDAgMCAyMjAuNyAwbS0xNy4yIDUxLTE0IDEzMy4yTDcwIDUxLjF6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MswLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** MSW, brand colour #70211D. */
export function MswLogo({ size = 48, variant = "icon", color = "currentColor", alt = "MSW", style, ...props }: MswLogoProps) {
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

export default MswLogo;
