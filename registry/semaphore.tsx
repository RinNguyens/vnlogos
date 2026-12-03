// Semaphore logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2MCI+PHBhdGggZmlsbD0iI2YwNjMzMiIgZD0ibTI2LjUyMyA2Ni42MTggNDQuMzUgNDQuOTk1YzEyLjc3OCAxMi45OTUgMzMuNzE4IDEyLjk5NSA0Ni40OTYgMEwxNTIuNDgzIDc1LjljNS4wNDctNS4xMzMgMTMuMzE2LTUuMTMzIDE4LjM2MyAwbDE3LjM5NSAxNy42OTJMMTQ0IDEzOC42OTdjLTEzLjc0NSAxMy45NzgtMzEuNzg1IDIwLjg1OS00OS44MjYgMjAuODU5LTE4LjA0IDAtMzYuMDgtNi45OS00OS44MjUtMjAuOTY4TDAgOTMuNTkzeiIvPjxwYXRoIGZpbGw9IiMwMjlkNzQiIGQ9Ik0yMTEuNjUgMjAuOTY4IDI1NiA2Ni4wNzJsLTI2LjYzIDI3LjA4NC00NC4zNS00NS4xMDNjLTEyLjg4Ni0xMy4xMDYtMzMuNjEtMTMuMTA2LTQ2LjQ5NiAwTDEwMy40MSA4My43NjRjLTUuMDQ3IDUuMTMzLTEzLjMxNiA1LjEzMy0xOC4zNjMgMEw2Ny42NTEgNjYuMDcybDQ0LjM1LTQ1LjEwNGMyNy40ODktMjcuOTU3IDcyLjE2LTI3Ljk1NyA5OS42NSAwIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2MCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMjYuNTIzIDY2LjYxOCA0NC4zNSA0NC45OTVjMTIuNzc4IDEyLjk5NSAzMy43MTggMTIuOTk1IDQ2LjQ5NiAwTDE1Mi40ODMgNzUuOWM1LjA0Ny01LjEzMyAxMy4zMTYtNS4xMzMgMTguMzYzIDBsMTcuMzk1IDE3LjY5MkwxNDQgMTM4LjY5N2MtMTMuNzQ1IDEzLjk3OC0zMS43ODUgMjAuODU5LTQ5LjgyNiAyMC44NTktMTguMDQgMC0zNi4wOC02Ljk5LTQ5LjgyNS0yMC45NjhMMCA5My41OTN6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjExLjY1IDIwLjk2OCAyNTYgNjYuMDcybC0yNi42MyAyNy4wODQtNDQuMzUtNDUuMTAzYy0xMi44ODYtMTMuMTA2LTMzLjYxLTEzLjEwNi00Ni40OTYgMEwxMDMuNDEgODMuNzY0Yy01LjA0NyA1LjEzMy0xMy4zMTYgNS4xMzMtMTguMzYzIDBMNjcuNjUxIDY2LjA3Mmw0NC4zNS00NS4xMDRjMjcuNDg5LTI3Ljk1NyA3Mi4xNi0yNy45NTcgOTkuNjUgMCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SemaphoreLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Semaphore, brand colour #F06332. */
export function SemaphoreLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Semaphore", style, ...props }: SemaphoreLogoProps) {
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

export default SemaphoreLogo;
