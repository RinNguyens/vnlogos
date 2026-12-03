// Bitwarden logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxNzVkZGMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIxLjcyMi4yOTZBLjk2Ljk2IDAgMCAwIDIxLjAxOCAwSDIuOTgyYS45Ni45NiAwIDAgMC0uNzAzLjI5Ni45Ni45NiAwIDAgMC0uMjk3LjcwMnYxMnEwIDEuMzQyLjUyMyAyLjY2NS41MjQgMS4zMTkgMS4zIDIuMzQ1Ljc3NSAxLjAyMSAxLjg0OCAxLjk5M2EyMiAyMiAwIDAgMCAxLjk4IDEuNjA5cS45MDcuNjQgMS44OTMgMS4yMTIuOTg2LjU3MSAxLjQuNzcyYy4yNzYuMTM0LjUuMjQxLjY2NC4zMTFhLjkyLjkyIDAgMCAwIC44MTQgMHEuMjUxLS4xMS42NjctLjMxMWMuMjc1LS4xMzQuNzQzLS4zOTQgMS40MDEtLjc3MmEyNSAyNSAwIDAgMCAxLjg5NC0xLjIxMkEyMiAyMiAwIDAgMCAxOC4zNDggMjBxMS4wNzMtLjk3IDEuODQ3LTEuOTkzYy43NzQtMS4wMjMuOTQ5LTEuNDYzIDEuMy0yLjM0NXEuNTI0LTEuMzE4LjUyNC0yLjY2NVYxLjAwMWEuOTUuOTUgMCAwIDAtLjI5Ny0uNzA1bS0yLjMyNSAxMi44MTVjMCA0LjM0NC03LjM5NyA4LjA4Ny03LjM5NyA4LjA4N1YyLjU3aDcuMzk3djEwLjU0eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNzIyLjI5NkEuOTYuOTYgMCAwIDAgMjEuMDE4IDBIMi45ODJhLjk2Ljk2IDAgMCAwLS43MDMuMjk2Ljk2Ljk2IDAgMCAwLS4yOTcuNzAydjEycTAgMS4zNDIuNTIzIDIuNjY1LjUyNCAxLjMxOSAxLjMgMi4zNDUuNzc1IDEuMDIxIDEuODQ4IDEuOTkzYTIyIDIyIDAgMCAwIDEuOTggMS42MDlxLjkwNy42NCAxLjg5MyAxLjIxMi45ODYuNTcxIDEuNC43NzJjLjI3Ni4xMzQuNS4yNDEuNjY0LjMxMWEuOTIuOTIgMCAwIDAgLjgxNCAwcS4yNTEtLjExLjY2Ny0uMzExYy4yNzUtLjEzNC43NDMtLjM5NCAxLjQwMS0uNzcyYTI1IDI1IDAgMCAwIDEuODk0LTEuMjEyQTIyIDIyIDAgMCAwIDE4LjM0OCAyMHExLjA3My0uOTcgMS44NDctMS45OTNjLjc3NC0xLjAyMy45NDktMS40NjMgMS4zLTIuMzQ1cS41MjQtMS4zMTguNTI0LTIuNjY1VjEuMDAxYS45NS45NSAwIDAgMC0uMjk3LS43MDVtLTIuMzI1IDEyLjgxNWMwIDQuMzQ0LTcuMzk3IDguMDg3LTcuMzk3IDguMDg3VjIuNTdoNy4zOTd2MTAuNTR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type BitwardenLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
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

export default BitwardenLogo;
