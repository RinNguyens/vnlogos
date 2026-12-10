// NGINX logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MSI+PHBhdGggZmlsbD0iIzAwOTYzOSIgZD0iTTIuMDU0IDIxOC4xODdjMS4zMiAyLjM0NyAzLjIyNyA0LjEwOCA1LjU3NSA1LjQyOGwxMTIuOTYyIDY1LjEzN2M0LjY5NSAyLjc4NyAxMC40MTYgMi43ODcgMTQuOTY0IDBsMTEyLjk2My02NS4xMzdjNC42OTUtMi42NCA3LjQ4Mi03LjYyOSA3LjQ4Mi0xMy4wNTdWODAuMjg0YzAtNS40MjgtMi43ODctMTAuNDE2LTcuNDgyLTEzLjA1NkwxMzUuNTU1IDIuMDljLTQuNjk0LTIuNzg4LTEwLjQxNi0yLjc4OC0xNC45NjQgMEw3LjYzIDY3LjIyOEMyLjc4NyA2OS44NjggMCA3NC44NTYgMCA4MC4yODR2MTMwLjQyYzAgMi42NDIuNTg3IDUuMTM2IDIuMDU0IDcuNDgzIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTkxLjgzNyAxOTUuMTU0YTE0LjQ2MyAxNC40NjMgMCAwIDEtMTQuNTI0IDE0LjUyNCAxNC40NjMgMTQuNDYzIDAgMCAxLTE0LjUyMy0xNC41MjRWOTUuNTQyYzAtNy43NzYgNi44OTUtMTQuMDg0IDE2LjQzLTE0LjA4NCA2Ljg5NiAwIDE0Ljk2NSAyLjc4NyAxOS44MDYgOC44MDJsNC40IDUuMjgyIDYwLjczNyA3Mi42MThWOTUuODM1YTE0LjQ2MyAxNC40NjMgMCAwIDEgMTQuNTI0LTE0LjUyNCAxNC40NjMgMTQuNDYzIDAgMCAxIDE0LjUyMyAxNC41MjR2OTkuNjEzYzAgNy43NzUtNi44OTUgMTQuMDgzLTE2LjQzIDE0LjA4My02Ljg5NiAwLTE0Ljk2NS0yLjc4Ny0xOS44MDYtOC44MDJsLTY1LjEzNy03Ny43NTR6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMCAxLjYwNSA2djEyTDEyIDI0bDEwLjM5NS02VjZ6bTYgMTYuNTljMCAuNzA1LS42NDYgMS4yOS0xLjUyOSAxLjI5LS42MzEgMC0xLjM1MS0uMjU1LTEuODAxLS44MWwtNi03LjE0MXY2LjY2YzAgLjcyMS0uNTcgMS4yOS0xLjI3NCAxLjI5SDcuMzJjLS43MjEgMC0xLjI5LS42LTEuMjktMS4yOVY3LjQxYzAtLjcwNS42My0xLjI5IDEuNS0xLjI5LjY0NiAwIDEuMzguMjU1IDEuODMuODFsNS45NyA3LjE0MVY3LjQxYzAtLjcyMS42LTEuMjkgMS4yOS0xLjI5aC4wNzVjLjcyIDAgMS4yOS42IDEuMjkgMS4yOXY5LjE4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type NginxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** NGINX, brand colour #009639. */
export function NginxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "NGINX", style, ...props }: NginxLogoProps) {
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

export default NginxLogo;
