// Bitwarden logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxNzVkZGMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIxLjcyMi4yOTZBLjk2Ljk2IDAgMCAwIDIxLjAxOCAwSDIuOTgyYS45Ni45NiAwIDAgMC0uNzAzLjI5Ni45Ni45NiAwIDAgMC0uMjk3LjcwMnYxMnEwIDEuMzQyLjUyMyAyLjY2NS41MjQgMS4zMTkgMS4zIDIuMzQ1Ljc3NSAxLjAyMSAxLjg0OCAxLjk5M2EyMiAyMiAwIDAgMCAxLjk4IDEuNjA5cS45MDcuNjQgMS44OTMgMS4yMTIuOTg2LjU3MSAxLjQuNzcyYy4yNzYuMTM0LjUuMjQxLjY2NC4zMTFhLjkyLjkyIDAgMCAwIC44MTQgMHEuMjUxLS4xMS42NjctLjMxMWMuMjc1LS4xMzQuNzQzLS4zOTQgMS40MDEtLjc3MmEyNSAyNSAwIDAgMCAxLjg5NC0xLjIxMkEyMiAyMiAwIDAgMCAxOC4zNDggMjBxMS4wNzMtLjk3IDEuODQ3LTEuOTkzYy43NzQtMS4wMjMuOTQ5LTEuNDYzIDEuMy0yLjM0NXEuNTI0LTEuMzE4LjUyNC0yLjY2NVYxLjAwMWEuOTUuOTUgMCAwIDAtLjI5Ny0uNzA1bS0yLjMyNSAxMi44MTVjMCA0LjM0NC03LjM5NyA4LjA4Ny03LjM5NyA4LjA4N1YyLjU3aDcuMzk3djEwLjU0eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9Ii0yOS4yIDYuNiA0NDguNyA0NDguNyI+PHBhdGggZD0iTTM3Ni40IDEyLjJhMTggMTggMCAwIDAtMTMuMS01LjZIMjYuN3EtNy42IDAtMTMuMSA1LjZUOCAyNS4zdjIyNC40cTAgMjUuMSA5LjggNDkuOGExODEgMTgxIDAgMCAwIDI0LjMgNDMuOCAyNTggMjU4IDAgMCAwIDM0LjUgMzcuMiAzOTQgMzk0IDAgMCAwIDcyLjQgNTIuN3ExOC40IDEwLjYgMjYuMiAxNC41IDcuOCAzLjggMTIuNCA1LjggMy41IDEuOCA3LjYgMS44dDcuNi0xLjhxNC43LTIgMTIuNC01Ljh0MjYuMi0xNC41YTQwNyA0MDcgMCAwIDAgNzIuNC01Mi43IDI4MiAyODIgMCAwIDAgMzQuNS0zNy4yIDE4OCAxODggMCAwIDAgMjQuMi00My44IDEzNSAxMzUgMCAwIDAgOS44LTQ5LjhWMjUuM3EtLjQtNy42LTUuOS0xMy4xTTMzMyAyNTEuOEMzMzMgMzMzIDE5NSA0MDMgMTk1IDQwM1Y1NC42aDEzOHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNzIuM2ExIDEgMCAwIDAtLjctLjNIMi45OGExIDEgMCAwIDAtLjcuMyAxIDEgMCAwIDAtLjMuN3YxMnEwIDEuMzQuNTIgMi42Ni41MyAxLjMyIDEuMyAyLjM1Ljc4IDEuMDIgMS44NSAyYTIyIDIyIDAgMCAwIDEuOTggMS42cS45MS42NCAxLjkgMS4yMXQxLjQuNzcuNjYuMzFhMSAxIDAgMCAwIC44MSAwcS4yNS0uMS42Ny0uMy40Mi0uMjEgMS40LS43OGEyNSAyNSAwIDAgMCAxLjktMS4yMUEyMiAyMiAwIDAgMCAxOC4zNSAyMHExLjA3LS45NyAxLjg0LTJjLjc4LTEuMDIuOTUtMS40NiAxLjMtMi4zNHEuNTMtMS4zMi41My0yLjY2VjFhMSAxIDAgMCAwLS4zLS43TTE5LjQgMTMuMWMwIDQuMzUtNy40IDguMDktNy40IDguMDlWMi41N2g3LjR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type BitwardenLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bitwarden, brand colour #175DDC. */
export function BitwardenLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bitwarden", style, ...props }: BitwardenLogoProps) {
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

export default BitwardenLogo;
