// Harness logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NSI+PHRpdGxlPkhhcm5lc3M8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMGFkZTUiIGQ9Ik0yMTcuNzkgMTMyYTM3IDM3IDAgMCAxLTcuNDYgMTMuMDNsLTE5LjEzIDE5LjAzLTM3LTM2LjggMzctMzYuNzkgMTkuMTMgMTguNjZhMjIgMjIgMCAwIDEgNy4xNyAxMC4zMiAyMiAyMiAwIDAgMSAuMjkgMTIuNTVtLTk1LjE1IDg0LjU3YTM3IDM3IDAgMCAxLTEyLjc0LTcuNTJsLTE5LjA4LTE4Ljk3IDM3LTM2LjggMzcgMzYuOC0xOS4xOCAxOS4wOGEyMiAyMiAwIDAgMS0xMC4zOCA3LjEzIDIyIDIyIDAgMCAxLTEyLjYyLjI4bS04NS4xLTk0LjYxYTM3IDM3IDAgMCAxIDcuNTYtMTMuMDRsMTkuMTMtMTguOTcgMzcgMzYuNzktMzcgMzYuOC0xOS4xOC0xOS4wOWEyMiAyMiAwIDAgMS03LjE5LTEwLjM0IDIyIDIyIDAgMCAxLS4zMi0xMi41N3ptOTUuMTUtODVhMzcgMzcgMCAwIDEgMTMuMTYgNy41MmwxOS4wOCAxOC45Ny0zNyAzNi44LTM3LTM2LjhMMTA5LjkgNDQuOWEyMiAyMiAwIDAgMSAxMC4zOC03LjEzIDIyIDIyIDAgMCAxIDEyLjYyLS4yOHptMTA0LjA3IDQ2LjE1LTY0LjgtNjQuMjNhNzQgNzQgMCAwIDAtMjYuNDMtMTUuNzdjLTIyLjA0LTcuMy00My45Mi0xLjYzLTYxLjY5IDE1Ljc3TDE5IDgzLjExQTczIDczIDAgMCAwIDMuMTMgMTA5LjRjLTcuMzUgMjEuOTItMS42NCA0My43NCAxNS44NiA2MS40bDY0LjQ5IDY0LjM5YTczIDczIDAgMCAwIDI2LjQyIDE2LjA4IDYwIDYwIDAgMCAwIDE4LjY2IDMuMSA2MSA2MSAwIDAgMCAyMy40OC01LjI0IDYwIDYwIDAgMCAwIDE5LjU1LTEzLjk0TDIzNi43NiAxNzFhNzMgNzMgMCAwIDAgMTYuMTItMjYuMjhjNy4zNS0yMS45MiAxLjYtNDMuNzQtMTYuMTItNjEuMzQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NSI+PHRpdGxlPkhhcm5lc3M8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTIxNy44IDEzMmEzNyAzNyAwIDAgMS03LjUgMTNsLTE5LjEgMTktMzctMzYuNyAzNy0zNi44IDE5LjEgMTguNmEyMiAyMiAwIDAgMSA3LjIgMTAuNCAyMiAyMiAwIDAgMSAuMyAxMi41bS05NS4yIDg0LjZBMzcgMzcgMCAwIDEgMTEwIDIwOWwtMTktMTkgMzctMzYuOCAzNyAzNi44LTE5LjMgMTlhMjIgMjIgMCAwIDEtMTAuMyA3LjIgMjIgMjIgMCAwIDEtMTIuNy4zbS04NS05NC42YTM3IDM3IDAgMCAxIDcuNS0xM2wxOS4xLTE5IDM3IDM2LjctMzcgMzYuOC0xOS4yLTE5QTIyIDIyIDAgMCAxIDM4IDEzNGEyMiAyMiAwIDAgMS0uNC0xMi42em05NS04NWEzNyAzNyAwIDAgMSAxMy4yIDcuNWwxOS4xIDE5LTM3IDM2LjctMzctMzYuNyAxOS0xOC42YTIyIDIyIDAgMCAxIDEwLjQtNy4xIDIyIDIyIDAgMCAxIDEyLjYtLjN6TTIzNi45IDgzIDE3MiAxOWE3NCA3NCAwIDAgMC0yNi41LTE2Yy0yMi03LjMtNDMuOS0xLjYtNjEuNyAxNS44TDE5IDgzYTczIDczIDAgMCAwLTE2IDI2LjRjLTcuMyAyMi0xLjYgNDMuNyAxNS45IDYxLjRsNjQuNSA2NC40YTczIDczIDAgMCAwIDI2LjQgMTYgNjAgNjAgMCAwIDAgMTguNyAzLjJBNjEgNjEgMCAwIDAgMTUyIDI0OWE2MCA2MCAwIDAgMCAxOS42LTE0bDY1LjItNjQuMWE3MyA3MyAwIDAgMCAxNi0yNi4zYzcuNC0yMS45IDEuNy00My43LTE2LTYxLjMiLz48L3N2Zz4K\") center / contain no-repeat";

export type HarnessLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Harness, brand colour #00ADE5. */
export function HarnessLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Harness", style, ...props }: HarnessLogoProps) {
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

export default HarnessLogo;
