// Fly.io logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyNDE3NWIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjk4NyAwYy0yLjQ1LS4wMS01LjAwMi45MjUtNi41NDEgMi44OTctMS4xNyAxLjUwMi0xLjY2NCAzLjQ3NC0xLjQ5IDUuMzU2LjI5IDIuMTEyIDEuNDc2IDMuOTYgMi42NzYgNS42NzJhNDEuNSA0MS41IDAgMCAwIDQuMjE2IDQuODMxYy0xLjA2My44MzItMS45NDMgMi4yODYtMS4zNTcgMy42NDQuODIxIDIuMzIgNC42NjUgMi4wNSA1LjEyMi0uMzcyLjM5LTEuMjg4LS42OTQtMi41MzMtMS40MjgtMy4zMDkgMi4zODgtMi40MzEgNC43MDYtNS4wMzYgNi4xNy04LjE0NS41OTUtMS4zMi45MDItMi44MDIuNjE0LTQuMjQtLjI4LTIuMzQxLTEuODIzLTQuNDczLTMuOTY3LTUuNDZDMTQuNzYuMjY2IDEzLjM2NC4wMTYgMTEuOTg3IDBtLS4yMzYgMS41Nzd2MTUuNTM0QzkuODgxIDEzLjQ4MyA3LjcyNCA5LjI2NiA4LjczIDUuMDY5Yy4zNS0xLjUzOSAxLjI1My0zLjMwOSAzLjAyLTMuNDkybTEuOTk2LjA0YzEuNTM0LjM1NyAzLjAzMSAxLjA5NiAzLjkwNiAyLjQ4IDEuMyAxLjkzIDEuMzE4IDQuNTUuMSA2LjUyMS0xLjI2OCAyLjM5NS0zLjA2IDQuNDYzLTQuOTE2IDYuNDE1IDEuNDcyLTIuOTc0IDMuMDc0LTYuMTA2IDMuMTgyLTkuNS0uMDQzLTIuMDgtLjQzOC00LjYxMi0yLjI3Mi01LjkxNk0xMS45NyAyMC4xMDNjLjg0OC4zNDIgMS41OTcgMS45ODMuMTUzIDIuMTczLS42NjQuMTUtMS4zNjctLjU5OS0uOTk1LTEuMjIyLjIxMy0uMzU1LjQ4OC0uNzMuODQyLS45NSIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2MzQ5ZDEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjk4NyAwYy0yLjQ1LS4wMS01LjAwMi45MjUtNi41NDEgMi44OTctMS4xNyAxLjUwMi0xLjY2NCAzLjQ3NC0xLjQ5IDUuMzU2LjI5IDIuMTEyIDEuNDc2IDMuOTYgMi42NzYgNS42NzJhNDEuNSA0MS41IDAgMCAwIDQuMjE2IDQuODMxYy0xLjA2My44MzItMS45NDMgMi4yODYtMS4zNTcgMy42NDQuODIxIDIuMzIgNC42NjUgMi4wNSA1LjEyMi0uMzcyLjM5LTEuMjg4LS42OTQtMi41MzMtMS40MjgtMy4zMDkgMi4zODgtMi40MzEgNC43MDYtNS4wMzYgNi4xNy04LjE0NS41OTUtMS4zMi45MDItMi44MDIuNjE0LTQuMjQtLjI4LTIuMzQxLTEuODIzLTQuNDczLTMuOTY3LTUuNDZDMTQuNzYuMjY2IDEzLjM2NC4wMTYgMTEuOTg3IDBtLS4yMzYgMS41Nzd2MTUuNTM0QzkuODgxIDEzLjQ4MyA3LjcyNCA5LjI2NiA4LjczIDUuMDY5Yy4zNS0xLjUzOSAxLjI1My0zLjMwOSAzLjAyLTMuNDkybTEuOTk2LjA0YzEuNTM0LjM1NyAzLjAzMSAxLjA5NiAzLjkwNiAyLjQ4IDEuMyAxLjkzIDEuMzE4IDQuNTUuMSA2LjUyMS0xLjI2OCAyLjM5NS0zLjA2IDQuNDYzLTQuOTE2IDYuNDE1IDEuNDcyLTIuOTc0IDMuMDc0LTYuMTA2IDMuMTgyLTkuNS0uMDQzLTIuMDgtLjQzOC00LjYxMi0yLjI3Mi01LjkxNk0xMS45NyAyMC4xMDNjLjg0OC4zNDIgMS41OTcgMS45ODMuMTUzIDIuMTczLS42NjQuMTUtMS4zNjctLjU5OS0uOTk1LTEuMjIyLjIxMy0uMzU1LjQ4OC0uNzMuODQyLS45NSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOTg3IDBjLTIuNDUtLjAxLTUuMDAyLjkyNS02LjU0MSAyLjg5Ny0xLjE3IDEuNTAyLTEuNjY0IDMuNDc0LTEuNDkgNS4zNTYuMjkgMi4xMTIgMS40NzYgMy45NiAyLjY3NiA1LjY3MmE0MS41IDQxLjUgMCAwIDAgNC4yMTYgNC44MzFjLTEuMDYzLjgzMi0xLjk0MyAyLjI4Ni0xLjM1NyAzLjY0NC44MjEgMi4zMiA0LjY2NSAyLjA1IDUuMTIyLS4zNzIuMzktMS4yODgtLjY5NC0yLjUzMy0xLjQyOC0zLjMwOSAyLjM4OC0yLjQzMSA0LjcwNi01LjAzNiA2LjE3LTguMTQ1LjU5NS0xLjMyLjkwMi0yLjgwMi42MTQtNC4yNC0uMjgtMi4zNDEtMS44MjMtNC40NzMtMy45NjctNS40NkMxNC43Ni4yNjYgMTMuMzY0LjAxNiAxMS45ODcgMG0tLjIzNiAxLjU3N3YxNS41MzRDOS44ODEgMTMuNDgzIDcuNzI0IDkuMjY2IDguNzMgNS4wNjljLjM1LTEuNTM5IDEuMjUzLTMuMzA5IDMuMDItMy40OTJtMS45OTYuMDRjMS41MzQuMzU3IDMuMDMxIDEuMDk2IDMuOTA2IDIuNDggMS4zIDEuOTMgMS4zMTggNC41NS4xIDYuNTIxLTEuMjY4IDIuMzk1LTMuMDYgNC40NjMtNC45MTYgNi40MTUgMS40NzItMi45NzQgMy4wNzQtNi4xMDYgMy4xODItOS41LS4wNDMtMi4wOC0uNDM4LTQuNjEyLTIuMjcyLTUuOTE2TTExLjk3IDIwLjEwM2MuODQ4LjM0MiAxLjU5NyAxLjk4My4xNTMgMi4xNzMtLjY2NC4xNS0xLjM2Ny0uNTk5LS45OTUtMS4yMjIuMjEzLS4zNTUuNDg4LS43My44NDItLjk1Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type FlyIoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Fly.io, brand colour #24175B. */
export function FlyIoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Fly.io", style, ...props }: FlyIoLogoProps) {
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

export default FlyIoLogo;
