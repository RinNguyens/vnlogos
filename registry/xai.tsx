// xAI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE5NiI+PHRpdGxlPlgtQUk8L3RpdGxlPjxwYXRoIGQ9Ik01MTIgLjJDNDUzIDUgMjIwLjcgMzMuOCA1OS43IDE5NS42SDBsNi43LTYuNkM0MC40IDE1Ni40IDE4OS40IDE4LjUgNTEyIDB6TTE1NiAxMzhsNzkgNTcuNWgtNDYuOEwxNzQgMTg1LjNIOTQuN2E1NTAgNTUwIDAgMCAxIDE3LTE0LjRIMTU0bC0yMi0xNmE1ODkgNTg5IDAgMCAxIDI0LTE2LjltNDAuNS0yNSAxMTMuNCA4Mi41SDI2M2wtOTIuMy02Ny4xYTYzNSA2MzUgMCAwIDEgMjUuNy0xNS4zTTE3LjggNzEuOGg0Ni44TDEwMC43IDk4YTY0NSA2NDUgMCAwIDAtMjUuMiAxNS43eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE5NiI+PHRpdGxlPlgtQUk8L3RpdGxlPjxwYXRoIGQ9Ik01MTIgLjJDNDUzIDUgMjIwLjcgMzMuOCA1OS43IDE5NS42SDBsNi43LTYuNkM0MC40IDE1Ni40IDE4OS40IDE4LjUgNTEyIDB6TTE1NiAxMzhsNzkgNTcuNWgtNDYuOEwxNzQgMTg1LjNIOTQuN2E1NTAgNTUwIDAgMCAxIDE3LTE0LjRIMTU0bC0yMi0xNmE1ODkgNTg5IDAgMCAxIDI0LTE2LjltNDAuNS0yNSAxMTMuNCA4Mi41SDI2M2wtOTIuMy02Ny4xYTYzNSA2MzUgMCAwIDEgMjUuNy0xNS4zTTE3LjggNzEuOGg0Ni44TDEwMC43IDk4YTY0NSA2NDUgMCAwIDAtMjUuMiAxNS43eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCA1MTIgMTk2Ij48dGl0bGU+WC1BSTwvdGl0bGU+PHBhdGggZD0iTTUxMiAuMkM0NTMgNSAyMjAuNyAzMy44IDU5LjcgMTk1LjZIMGw2LjctNi42QzQwLjQgMTU2LjQgMTg5LjQgMTguNSA1MTIgMHpNMTU2IDEzOGw3OSA1Ny41aC00Ni44TDE3NCAxODUuM0g5NC43YTU1MCA1NTAgMCAwIDEgMTctMTQuNEgxNTRsLTIyLTE2YTU4OSA1ODkgMCAwIDEgMjQtMTYuOW00MC41LTI1IDExMy40IDgyLjVIMjYzbC05Mi4zLTY3LjFhNjM1IDYzNSAwIDAgMSAyNS43LTE1LjNNMTcuOCA3MS44aDQ2LjhMMTAwLjcgOThhNjQ1IDY0NSAwIDAgMC0yNS4yIDE1Ljd6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type XaiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** xAI. */
export function XaiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "xAI", style, ...props }: XaiLogoProps) {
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

export default XaiLogo;
