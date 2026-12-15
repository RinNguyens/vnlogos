// Fly.io logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyNDE3NWIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjk5IDBjLTIuNDUtLjAxLTUgLjkzLTYuNTQgMi45YTcuNiA3LjYgMCAwIDAtMS41IDUuMzVjLjMgMi4xMiAxLjQ4IDMuOTYgMi42OCA1LjY4YTQyIDQyIDAgMCAwIDQuMjIgNC44M2MtMS4wNy44My0xLjk1IDIuMjgtMS4zNiAzLjY0LjgyIDIuMzIgNC42NyAyLjA1IDUuMTItLjM3LjQtMS4yOS0uNy0yLjU0LTEuNDItMy4zMSAyLjM4LTIuNDMgNC43LTUuMDQgNi4xNi04LjE1LjYtMS4zMi45LTIuOC42Mi00LjI0QTcgNyAwIDAgMCAxNiAuODcgOSA5IDAgMCAwIDEyIDBtLS4yNCAxLjU4VjE3LjFDOS44OCAxMy40OCA3LjcyIDkuMjcgOC43MyA1LjA3Yy4zNS0xLjU0IDEuMjUtMy4zMSAzLjAyLTMuNW0yIC4wNWE2IDYgMCAwIDEgMy45IDIuNDggNi4xIDYuMSAwIDAgMSAuMSA2LjUyIDMwIDMwIDAgMCAxLTQuOTEgNi40MWMxLjQ3LTIuOTcgMy4wNy02LjEgMy4xOC05LjUtLjA0LTIuMDgtLjQ0LTQuNi0yLjI3LTUuOTFNMTEuOTcgMjAuMWMuODUuMzUgMS42IDEuOTkuMTUgMi4xOC0uNjYuMTUtMS4zNi0uNi0xLTEuMjMuMjItLjM1LjUtLjczLjg1LS45NSIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2MzQ5ZDEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjk4NyAwYy0yLjQ1LS4wMS01LjAwMi45MjUtNi41NDEgMi44OTctMS4xNyAxLjUwMi0xLjY2NCAzLjQ3NC0xLjQ5IDUuMzU2LjI5IDIuMTEyIDEuNDc2IDMuOTYgMi42NzYgNS42NzJhNDEuNSA0MS41IDAgMCAwIDQuMjE2IDQuODMxYy0xLjA2My44MzItMS45NDMgMi4yODYtMS4zNTcgMy42NDQuODIxIDIuMzIgNC42NjUgMi4wNSA1LjEyMi0uMzcyLjM5LTEuMjg4LS42OTQtMi41MzMtMS40MjgtMy4zMDkgMi4zODgtMi40MzEgNC43MDYtNS4wMzYgNi4xNy04LjE0NS41OTUtMS4zMi45MDItMi44MDIuNjE0LTQuMjQtLjI4LTIuMzQxLTEuODIzLTQuNDczLTMuOTY3LTUuNDZDMTQuNzYuMjY2IDEzLjM2NC4wMTYgMTEuOTg3IDBtLS4yMzYgMS41Nzd2MTUuNTM0QzkuODgxIDEzLjQ4MyA3LjcyNCA5LjI2NiA4LjczIDUuMDY5Yy4zNS0xLjUzOSAxLjI1My0zLjMwOSAzLjAyLTMuNDkybTEuOTk2LjA0YzEuNTM0LjM1NyAzLjAzMSAxLjA5NiAzLjkwNiAyLjQ4IDEuMyAxLjkzIDEuMzE4IDQuNTUuMSA2LjUyMS0xLjI2OCAyLjM5NS0zLjA2IDQuNDYzLTQuOTE2IDYuNDE1IDEuNDcyLTIuOTc0IDMuMDc0LTYuMTA2IDMuMTgyLTkuNS0uMDQzLTIuMDgtLjQzOC00LjYxMi0yLjI3Mi01LjkxNk0xMS45NyAyMC4xMDNjLjg0OC4zNDIgMS41OTcgMS45ODMuMTUzIDIuMTczLS42NjQuMTUtMS4zNjctLjU5OS0uOTk1LTEuMjIyLjIxMy0uMzU1LjQ4OC0uNzMuODQyLS45NSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOTkgMGMtMi40NS0uMDEtNSAuOTMtNi41NCAyLjlhNy42IDcuNiAwIDAgMC0xLjUgNS4zNWMuMyAyLjEyIDEuNDggMy45NiAyLjY4IDUuNjhhNDIgNDIgMCAwIDAgNC4yMiA0LjgzYy0xLjA3LjgzLTEuOTUgMi4yOC0xLjM2IDMuNjQuODIgMi4zMiA0LjY3IDIuMDUgNS4xMi0uMzcuNC0xLjI5LS43LTIuNTQtMS40Mi0zLjMxIDIuMzgtMi40MyA0LjctNS4wNCA2LjE2LTguMTUuNi0xLjMyLjktMi44LjYyLTQuMjRBNyA3IDAgMCAwIDE2IC44NyA5IDkgMCAwIDAgMTIgMG0tLjI0IDEuNThWMTcuMUM5Ljg4IDEzLjQ4IDcuNzIgOS4yNyA4LjczIDUuMDdjLjM1LTEuNTQgMS4yNS0zLjMxIDMuMDItMy41bTIgLjA1YTYgNiAwIDAgMSAzLjkgMi40OCA2LjEgNi4xIDAgMCAxIC4xIDYuNTIgMzAgMzAgMCAwIDEtNC45MSA2LjQxYzEuNDctMi45NyAzLjA3LTYuMSAzLjE4LTkuNS0uMDQtMi4wOC0uNDQtNC42LTIuMjctNS45MU0xMS45NyAyMC4xYy44NS4zNSAxLjYgMS45OS4xNSAyLjE4LS42Ni4xNS0xLjM2LS42LTEtMS4yMy4yMi0uMzUuNS0uNzMuODUtLjk1Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
