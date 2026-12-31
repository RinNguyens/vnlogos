// GitLab logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NyI+PHRpdGxlPkdpdExhYjwvdGl0bGU+PHBhdGggZmlsbD0iI2UyNDMyOSIgZD0ibTI1MS44NSA5Ny42NC0uMzMtLjk4LTM0Ljg1LTkwLjlhOC40IDguNCAwIDAgMC0zLjYyLTQuMjhRMjEwLjYgMCAyMDcuNjMgMGMtMS45OCAwLTMuNzguODItNS4yNiAxLjk3YTguNyA4LjcgMCAwIDAtMy4xMyA0Ljc3bC0yMy41IDcySDgwLjU2bC0yMy41LTcyYy0uNS0xLjgtMS42NS0zLjQ1LTMuMTMtNC43N0M1Mi40NS44MiA1MC42NCAwIDQ4LjY3IDBzLTMuNzguMzMtNS40MiAxLjQ4YTguNCA4LjQgMCAwIDAtMy42MiA0LjI3TDQuNzggOTYuNjVsLS4zMyAxQTY0LjcgNjQuNyAwIDAgMCAyNiAxNzIuNDNoLjMyYzAgLjE2IDUzLjEgMzkuOTQgNTMuMSAzOS45NGwyNi4zIDE5Ljg5IDE1Ljk1IDEyYTEwLjYgMTAuNiAwIDAgMCAxMi45OCAwbDE1Ljk1LTEyIDI2LjMtMTkuODkgNTMuNDItMzkuOTRhNjQuNiA2NC42IDAgMCAwIDIxLjM3LTc0Ljh6Ii8+PHBhdGggZmlsbD0iI2ZjNmQyNiIgZD0ibTI1MS44NSA5Ny42NC0uMzMtLjk4YTExOSAxMTkgMCAwIDAtNDYuODUgMjEuMDRjLS4xNyAwLTQxLjQzIDMxLjQtNzYuNiA1Ny44NmExODM3NyAxODM3NyAwIDAgMCA0OC42NSAzNi44Mmw1My40My0zOS45NGE2NC42IDY0LjYgMCAwIDAgMjEuMzctNzQuOHoiLz48cGF0aCBmaWxsPSIjZmNhMzI2IiBkPSJtNzkuMjUgMjEyLjM4IDI2LjMgMTkuODkgMTUuOTQgMTJhMTAuNiAxMC42IDAgMCAwIDEyLjk5IDBsMTUuOTQtMTIgMjYuMy0xOS44OXMtMjIuNjgtMTcuMS00OC42NS0zNi44MmMtMjYuMTQgMTkuNzMtNDguODIgMzYuODItNDguODIgMzYuODIiLz48cGF0aCBmaWxsPSIjZmM2ZDI2IiBkPSJNNTEuNDcgMTE3LjdBMTE3IDExNyAwIDAgMCA0LjYyIDk2LjY2bC0uMzMuOThhNjQuNyA2NC43IDAgMCAwIDIxLjUzIDc0LjhoLjMzYzAgLjE2IDUzLjEgMzkuOTQgNTMuMSAzOS45NGw0OC44Mi0zNi44MmMtMzUuMDItMjYuNDctNzYuMjgtNTcuNy03Ni42LTU3Ljg2Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjkzLjk3IDk3LjUyIDE5Mi4wNSAxODQuOTUiPjxwYXRoIGQ9Ik0yODIuODMsMTcwLjczbC0uMjctLjY5LTI2LjE0LTY4LjIyYTYuODEsNi44MSwwLDAsMC0yLjY5LTMuMjQsNyw3LDAsMCwwLTgsLjQzLDcsNywwLDAsMC0yLjMyLDMuNTJsLTE3LjY1LDU0SDE1NC4yOWwtMTcuNjUtNTRBNi44Niw2Ljg2LDAsMCwwLDEzNC4zMiw5OWE3LDcsMCwwLDAtOC0uNDMsNi44Nyw2Ljg3LDAsMCwwLTIuNjksMy4yNEw5Ny40NCwxNzBsLS4yNi42OWE0OC41NCw0OC41NCwwLDAsMCwxNi4xLDU2LjFsLjA5LjA3LjI0LjE3LDM5LjgyLDI5LjgyLDE5LjcsMTQuOTEsMTIsOS4wNmE4LjA3LDguMDcsMCwwLDAsOS43NiwwbDEyLTkuMDYsMTkuNy0xNC45MSw0MC4wNi0zMCwuMS0uMDhBNDguNTYsNDguNTYsMCwwLDAsMjgyLjgzLDE3MC43M1oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjMuNiA5LjYtLjAzLS4xTDIwLjMuOTlhMSAxIDAgMCAwLS4zNC0uNC45LjkgMCAwIDAtMSAuMDUgMSAxIDAgMCAwLS4yOS40NGwtMi4yIDYuNzVINy41NGwtMi4yLTYuNzVhMSAxIDAgMCAwLS4zLS40NC45LjkgMCAwIDAtMS0uMDUgMSAxIDAgMCAwLS4zMy40TC40MyA5LjVsLS4wMy4xYTYuMSA2LjEgMCAwIDAgMi4wMSA3bC4wMS4wMi4wMy4wMiA0Ljk4IDMuNzMgMi40NiAxLjg2IDEuNSAxLjEzYTEgMSAwIDAgMCAxLjIyIDBsMS41LTEuMTMgMi40Ni0xLjg2IDUtMy43NS4wMi0uMDFhNi4xIDYuMSAwIDAgMCAyLjAxLTciLz48L3N2Zz4K\") center / contain no-repeat";

export type GitlabLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** GitLab, brand colour #FC6D26. */
export function GitlabLogo({ size = 48, variant = "icon", color = "currentColor", alt = "GitLab", style, ...props }: GitlabLogoProps) {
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

export default GitlabLogo;
