// Authy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkF1dGh5PC90aXRsZT48cGF0aCBmaWxsPSIjZjIyZTQ2IiBkPSJNMjU2IDEyOGMwIDcwLjctNTcuMyAxMjgtMTI4IDEyOFMwIDE5OC43IDAgMTI4IDU3LjMgMCAxMjggMHMxMjggNTcuMyAxMjggMTI4Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTExNy4wMiAxMDAuODkgMzAuNyAzMC42OGExMS4zNiAxMS4zNiAwIDAgMCAxNi4wNi0xNi4wNmwtMzAuNy0zMC42OUE1Ny4zNyA1Ny4zNyAwIDAgMCA1My4yIDgzLjdsLS42LjU1LS4yOC4zLS4zLjI3LS41My42YTU3LjQgNTcuNCAwIDAgMCAxLjExIDc5LjlMODMuMyAxOTZhMTEuMzYgMTEuMzYgMCAwIDAgMTYuMDYtMTYuMDZsLTMwLjY5LTMwLjdhMzQuNiAzNC42IDAgMCAxLS4yOC00OC42MyAzNC42IDM0LjYgMCAwIDEgNDguNjMuMjgiLz48cGF0aCBmaWxsPSIjZjViMWIyIiBkPSJNMTU2LjY0IDYwLjAyYTExLjM0IDExLjM0IDAgMCAwIDAgMTYuMDZsMzAuNjkgMzAuNjlhMzQuNjMgMzQuNjMgMCAwIDEgLjI3IDQ4LjY0IDM0LjYgMzQuNiAwIDAgMS00OC42My0uMjlsLTMwLjY5LTMwLjY5YTExLjM2IDExLjM2IDAgMSAwLTE2LjA2IDE2LjA3bDMwLjY4IDMwLjdhNTcuNCA1Ny40IDAgMCAwIDc5Ljg5IDEuMWwuNi0uNTQuMjgtLjI5LjI5LS4yOXEuMy0uMjcuNTQtLjZhNTcuNCA1Ny40IDAgMCAwLTEuMS03OS44OGwtMzAuNy0zMC42OGExMS4zNSAxMS4zNSAwIDAgMC0xNi4wNiAwIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYXV0aHktbW9uby1jdXQiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjU2IiB4PSIwIiB5PSIwIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48dGl0bGU+QXV0aHk8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yNTYgMTI4YzAgNzAuNy01Ny4zIDEyOC0xMjggMTI4UzAgMTk4LjcgMCAxMjggNTcuMyAwIDEyOCAwczEyOCA1Ny4zIDEyOCAxMjgiLz48cGF0aCBkPSJtMTE3LjAyIDEwMC44OSAzMC43IDMwLjY4YTExLjM2IDExLjM2IDAgMCAwIDE2LjA2LTE2LjA2bC0zMC43LTMwLjY5QTU3LjM3IDU3LjM3IDAgMCAwIDUzLjIgODMuN2wtLjYuNTUtLjI4LjMtLjMuMjctLjUzLjZhNTcuNCA1Ny40IDAgMCAwIDEuMTEgNzkuOUw4My4zIDE5NmExMS4zNiAxMS4zNiAwIDAgMCAxNi4wNi0xNi4wNmwtMzAuNjktMzAuN2EzNC42IDM0LjYgMCAwIDEtLjI4LTQ4LjYzIDM0LjYgMzQuNiAwIDAgMSA0OC42My4yOCIvPjxwYXRoIGQ9Ik0xNTYuNjQgNjAuMDJhMTEuMzQgMTEuMzQgMCAwIDAgMCAxNi4wNmwzMC42OSAzMC42OWEzNC42MyAzNC42MyAwIDAgMSAuMjcgNDguNjQgMzQuNiAzNC42IDAgMCAxLTQ4LjYzLS4yOWwtMzAuNjktMzAuNjlhMTEuMzYgMTEuMzYgMCAxIDAtMTYuMDYgMTYuMDdsMzAuNjggMzAuN2E1Ny40IDU3LjQgMCAwIDAgNzkuODkgMS4xbC42LS41NC4yOC0uMjkuMjktLjI5cS4zLS4yNy41NC0uNmE1Ny40IDU3LjQgMCAwIDAtMS4xLTc5Ljg4bC0zMC43LTMwLjY4YTExLjM1IDExLjM1IDAgMCAwLTE2LjA2IDAiLz48L21hc2s+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgyNTZ2MjU2SDB6IiBtYXNrPSJ1cmwoI2F1dGh5LW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AuthyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Authy, brand colour #F22E46. */
export function AuthyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Authy", style, ...props }: AuthyLogoProps) {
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

export default AuthyLogo;
