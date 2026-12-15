// SonarCloud logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMiI+PHRpdGxlPlNvbmFyQ2xvdWQ8L3RpdGxlPjxwYXRoIGZpbGw9IiNmMzcwMmEiIGQ9Ik0yMzkgMTA0LjE4YTc1LjYgNzUuNiAwIDAgMC0zNi4wMy0yNS4xNHYtLjkyQzIwMi45NyAzNS4wOCAxNjkuMzEgMCAxMjcuODEgMCA4Ni4yOCAwIDUyLjYgMzUgNTIuNiA3OC4xNHYxLjA2QzIyLjIgODkuMTYgMCAxMTguNzcgMCAxNTMuN2MwIDQzLjA0IDMzLjcgNzguMTQgNzUuMiA3OC4xNGE3My43IDczLjcgMCAwIDAgNTIuODItMjIuNSA3My40IDczLjQgMCAwIDAgNTIuNzcgMjIuNWM0MS40MiAwIDc1LjIxLTM1LjAxIDc1LjIxLTc4LjE0IDAtMTgtNi4xLTM1LjU5LTE3LTQ5LjUybS01OC4yMSAxMDcuOWMtMzAuOTYgMC01Ni4xOC0yNi4yLTU2LjE4LTU4LjRhOS43IDkuNyAwIDAgMC05LjUtOS44NSA5LjY3IDkuNjcgMCAwIDAtOS41MSA5Ljg3IDgwLjQgODAuNCAwIDAgMCAxMC42IDM5Ljk3IDU1IDU1IDAgMCAxLTQxIDE4LjVjLTMwLjk5IDAtNTYuMjItMjYuMjEtNTYuMjItNTguNCAwLTMyLjE3IDI1LjIzLTU4LjM3IDU2LjIxLTU4LjM3YTU2IDU2IDAgMCAxIDE5LjQ5IDMuNTZjLjA4IDAgLjE0LjA4LjIxLjA4IDIuMTcuNzYgNS4yMiAyLjI0IDYuMTYgMy4wNmE5LjE1IDkuMTUgMCAwIDAgMTMuMzMtMS4wNiAxMC4wNSAxMC4wNSAwIDAgMC0xLjA0LTEzLjg4Yy00LjE1LTMuNjQtMTAuNjEtNi4xMy0xMi4yLTYuN2E3MyA3MyAwIDAgMC0yNS44Ny00LjczcS0xLjgtLjAyLTMuNi4wN2MxLjI4LTMxLjEgMjUuOTUtNTUuOTcgNTYuMjItNTUuOTcgMzAuOTYgMCA1Ni4xOCAyNi4yIDU2LjE4IDU4LjRhNTkuNCA1OS40IDAgMCAxLTIzLjYzIDQ3LjYgMTAuMSAxMC4xIDAgMCAwLTIuMjQgMTMuNjkgOS41IDkuNSAwIDAgMCA3Ljc2IDQuMTVjMS45IDAgMy44LS41OCA1LjUtMS44M2E3OC43IDc4LjcgMCAwIDAgMjguOS00Mi44OGMyMS43IDguMzcgMzYuNzggMzAuMTggMzYuNzggNTQuODEtLjA4IDMyLjExLTI1LjMgNTguMy01Ni4zNSA1OC4zIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMiI+PHRpdGxlPlNvbmFyQ2xvdWQ8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTIzOSAxMDQuMkE3NiA3NiAwIDAgMCAyMDMgNzl2LS45YzAtNDMtMzMuNy03OC4xLTc1LjItNzguMVM1Mi42IDM1IDUyLjYgNzguMXYxLjFBNzggNzggMCAwIDAgMCAxNTMuN2MwIDQzIDMzLjcgNzguMSA3NS4yIDc4LjFhNzQgNzQgMCAwIDAgNTIuOC0yMi41IDczIDczIDAgMCAwIDUyLjggMjIuNWM0MS40IDAgNzUuMi0zNSA3NS4yLTc4LjEgMC0xOC02LjEtMzUuNi0xNy00OS41TTE4MC44IDIxMmMtMzEgMC01Ni4yLTI2LjItNTYuMi01OC40YTkuNyA5LjcgMCAwIDAtOS41LTkuOSA5LjcgOS43IDAgMCAwLTkuNSA5LjkgODAgODAgMCAwIDAgMTAuNiA0MCA1NSA1NSAwIDAgMS00MSAxOC41Yy0zMSAwLTU2LjItMjYuMi01Ni4yLTU4LjRhNTcuNCA1Ny40IDAgMCAxIDU2LjItNTguNHExMCAwIDE5LjUgMy42aC4yYzIuMi44IDUuMiAyLjMgNi4yIDMuMWE5IDkgMCAwIDAgMTMuMy0xIDEwIDEwIDAgMCAwLTEtMTQgNDMgNDMgMCAwIDAtMTIuMy02LjYgNzMgNzMgMCAwIDAtMjUuOC00LjhsLTMuNi4xYzEuMy0zMS4xIDI2LTU2IDU2LjItNTYgMzEgMCA1Ni4yIDI2LjIgNTYuMiA1OC40YTU5IDU5IDAgMCAxLTIzLjcgNDcuNiAxMCAxMCAwIDAgMC0yLjIgMTMuNyAxMCAxMCAwIDAgMCA3LjggNC4ycTIuOSAwIDUuNS0xLjlBNzkgNzkgMCAwIDAgMjAwLjQgOTlhNTkgNTkgMCAwIDEgMzYuNyA1NC44IDU3LjUgNTcuNSAwIDAgMS01Ni4zIDU4LjMiLz48L3N2Zz4K\") center / contain no-repeat";

export type SonarcloudLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** SonarCloud, brand colour #F3702A. */
export function SonarcloudLogo({ size = 48, variant = "icon", color = "currentColor", alt = "SonarCloud", style, ...props }: SonarcloudLogoProps) {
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

export default SonarcloudLogo;
