// xAI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE5NiI+PHRpdGxlPlgtQUk8L3RpdGxlPjxwYXRoIGQ9Ik01MTIgLjE4Yy01OS4wNjcgNC44MTUtMjkxLjI1OSAzMy42LTQ1Mi4yNTYgMTk1LjQ1SDBsNi42NzUtNi42NTNDNDAuMzY3IDE1Ni40MjggMTg5LjQ0OCAxOC40ODEgNTEyIDB6TTE1NS45MTcgMTM4LjA3OGw3OS4wNDggNTcuNTUzaC00Ni44MDdsLTE0LjE5OC0xMC4zMjhIOTQuNjg3YTU1MCA1NTAgMCAwIDEgMTYuOTQtMTQuNDM2aDQyLjQ2M2wtMjEuOTc0LTE1Ljk4NGE1ODkgNTg5IDAgMCAxIDIzLjgtMTYuODA1bTQwLjQzNy0yNC44OTdMMzA5LjggMTk1LjYzaC00Ni44MjhsLTkyLjI2MS02Ny4xNmE2MzUgNjM1IDAgMCAxIDI1LjY0Mi0xNS4yOU0xNy44MzkgNzEuNzdsNDYuNzY0LjAyMiAzNi4wOTQgMjYuMjNBNjQ1IDY0NSAwIDAgMCA3NS40NiAxMTMuNjd6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE5NiI+PHRpdGxlPlgtQUk8L3RpdGxlPjxwYXRoIGQ9Ik01MTIgLjE4Yy01OS4wNjcgNC44MTUtMjkxLjI1OSAzMy42LTQ1Mi4yNTYgMTk1LjQ1SDBsNi42NzUtNi42NTNDNDAuMzY3IDE1Ni40MjggMTg5LjQ0OCAxOC40ODEgNTEyIDB6TTE1NS45MTcgMTM4LjA3OGw3OS4wNDggNTcuNTUzaC00Ni44MDdsLTE0LjE5OC0xMC4zMjhIOTQuNjg3YTU1MCA1NTAgMCAwIDEgMTYuOTQtMTQuNDM2aDQyLjQ2M2wtMjEuOTc0LTE1Ljk4NGE1ODkgNTg5IDAgMCAxIDIzLjgtMTYuODA1bTQwLjQzNy0yNC44OTdMMzA5LjggMTk1LjYzaC00Ni44MjhsLTkyLjI2MS02Ny4xNmE2MzUgNjM1IDAgMCAxIDI1LjY0Mi0xNS4yOU0xNy44MzkgNzEuNzdsNDYuNzY0LjAyMiAzNi4wOTQgMjYuMjNBNjQ1IDY0NSAwIDAgMCA3NS40NiAxMTMuNjd6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyBmaWxsPSJjdXJyZW50Q29sb3IiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCA1MTIgMTk2Ij48dGl0bGU+WC1BSTwvdGl0bGU+PHBhdGggZD0iTTUxMiAuMThjLTU5LjA2NyA0LjgxNS0yOTEuMjU5IDMzLjYtNDUyLjI1NiAxOTUuNDVIMGw2LjY3NS02LjY1M0M0MC4zNjcgMTU2LjQyOCAxODkuNDQ4IDE4LjQ4MSA1MTIgMHpNMTU1LjkxNyAxMzguMDc4bDc5LjA0OCA1Ny41NTNoLTQ2LjgwN2wtMTQuMTk4LTEwLjMyOEg5NC42ODdhNTUwIDU1MCAwIDAgMSAxNi45NC0xNC40MzZoNDIuNDYzbC0yMS45NzQtMTUuOTg0YTU4OSA1ODkgMCAwIDEgMjMuOC0xNi44MDVtNDAuNDM3LTI0Ljg5N0wzMDkuOCAxOTUuNjNoLTQ2LjgyOGwtOTIuMjYxLTY3LjE2YTYzNSA2MzUgMCAwIDEgMjUuNjQyLTE1LjI5TTE3LjgzOSA3MS43N2w0Ni43NjQuMDIyIDM2LjA5NCAyNi4yM0E2NDUgNjQ1IDAgMCAwIDc1LjQ2IDExMy42N3oiLz48L3N2Zz4K\") center / contain no-repeat";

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
