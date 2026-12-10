// Looker logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDQxMyI+PHBhdGggZmlsbD0iIzM0YTg1MyIgZD0iTTEyNy4xMjggMGEzNi4wODggMzYuMDg4IDAgMCAwLTI5LjkzNSA1Ni4yMmwxNS40MTMtMTUuMzkzYTE1IDE1IDAgMCAxLS43Ni00Ljc2YzAtOC40MDUgNi44MTMtMTUuMjE4IDE1LjIxNy0xNS4yMThzMTUuMjE4IDYuODEzIDE1LjIxOCAxNS4yMTctNi44MTMgMTUuMjE4LTE1LjIxOCAxNS4yMThjLTEuNjEuMDA0LTMuMjEtLjI1My00LjczOS0uNzZsLTE1LjM5MiAxNS4zOTFBMzYuMDY2IDM2LjA2NiAwIDEgMCAxMjcuMTI4IDAiLz48cGF0aCBmaWxsPSIjZmJiYzA0IiBkPSJNMTEyLjc4IDEwNS4xMTJhNTYuMDcgNTYuMDcgMCAwIDAtMTEuMjQtMzMuNzg0bC0yMCAxOS45OGM2LjI1NSAxMS40NCA0LjAwNCAyNS42Ni01LjQ3OCAzNC42MWwxMC44NyAyNi41NjVhNTYuMzcgNTYuMzcgMCAwIDAgMjUuODQ4LTQ3LjM3Ii8+PHBhdGggZmlsbD0iI2VhNDMzNSIgZD0iTTU2Ljg4NyAxMzMuNzg3aC0uNTIyQTI4LjY5NyAyOC42OTcgMCAxIDEgNzIuMTI3IDgxLjExbDE5LjgwNS0xOS44MDVDNzIuNjc0IDQ1LjY5NCA0NS40NzggNDQuNDkgMjQuOTE1IDU4LjM0cy0yOS42NjkgMzkuNTAzLTIyLjQ0IDYzLjIxN2M3LjIzIDIzLjcxNSAyOS4wOTkgMzkuOTI2IDUzLjg5IDM5Ljk1YTU3LjcgNTcuNyAwIDAgMCAxMS4zOTItMS4xMzF6Ii8+PHBhdGggZmlsbD0iIzQyODVmNCIgZD0iTTEyNy44OSAxNTYuNzY2YTEyOCAxMjggMCAwIDAtMzYuOTU4IDUuNDEzbDE1Ljg0OCAzOC43MTlhODcuNCA4Ny40IDAgMCAxIDIxLjA4OC0yLjU2NWM0MS4xODMuMDEyIDc2LjYyMyAyOS4xMTIgODQuNjQ4IDY5LjUwNiA4LjAyNiA0MC4zOTMtMTMuNTk5IDgwLjgzMS01MS42NSA5Ni41ODUtMzguMDUgMTUuNzU0LTgxLjkzMSAyLjQzNy0xMDQuODA4LTMxLjgwOHMtMTguMzgtNzkuODggMTAuNzQyLTEwOWE4Ny4yIDg3LjIgMCAwIDEgMjAuNTg4LTE1LjIxOGwtMTUuNjc0LTM4LjYxYy01OC40MjcgMjguNjE1LTg2LjA5IDk2LjUxLTY0LjI5OSAxNTcuODA4IDIxLjc5MyA2MS4zIDg2LjEwNSA5Ni40OTcgMTQ5LjQ4MyA4MS44MDlzMTA1LjY1My03NC41ODYgOTguMjYtMTM5LjIyM2MtNy4zOTQtNjQuNjM2LTYyLjEwMi0xMTMuNDQtMTI3LjE2LTExMy40Mzh6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOTQ4IDBBMi4xIDIuMSAwIDAgMCA5Ljg1IDIuMTA0YTIuMSAyLjEgMCAwIDAgLjM1NiAxLjE2NmwuODk1LS44OTZhLjg4NC44ODQgMCAxIDEgLjU2NS41NjRsLS44OTUuODk1QTIuMDk2IDIuMDk2IDAgMCAwIDEzLjExOS4zNTkgMi4xIDIuMSAwIDAgMCAxMS45NDkgMG0tLjgzNiA2LjExM2EzLjI2IDMuMjYgMCAwIDAtLjY1Mi0xLjk2NUw5LjI5NSA1LjMxYTEuNjcgMS42NyAwIDAgMS0uMzE3IDIuMDEybC42MzIgMS41NDVhMy4yOCAzLjI4IDAgMCAwIDEuNTAzLTIuNzU0bS0zLjI1IDEuNjY2aC0uMDNBMS42NyAxLjY3IDAgMCAxIDcuODMgNC40NGExLjY3IDEuNjcgMCAwIDEgLjkyLjI3NUw5LjkgMy41NjRhMy4yOCAzLjI4IDAgMCAwLTQuMTMzIDUuMDk0IDMuMjggMy4yOCAwIDAgMCAyLjcyOC42NjZ6bTQuMTI5IDEuMzM2Yy0uNzI4IDAtMS40NTIuMTA2LTIuMTUuMzE1bC45MjIgMi4yNTJhNS4wMiA1LjAyIDAgMSAxLTEuMTI3LjQzNWwtLjkxLTIuMjQ0YTcuNDQgNy40NCAwIDAgMC0zLjQxIDkuOTU2di4wMDFhNy40NCA3LjQ0IDAgMCAwIDkuOTU3IDMuNDFoLjAwMWE3LjQ0IDcuNDQgMCAwIDAgMy40MTItOS45NTdBNy40NCA3LjQ0IDAgMCAwIDEyIDkuMTEzaC0uMDA4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type LookerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Looker, brand colour #4285F4. */
export function LookerLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Looker", style, ...props }: LookerLogoProps) {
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

export default LookerLogo;
