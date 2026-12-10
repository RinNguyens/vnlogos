// Authy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkF1dGh5PC90aXRsZT48cGF0aCBmaWxsPSIjZjIyZTQ2IiBkPSJNMjU2IDEyNy45OThDMjU2IDE5OC42OTYgMTk4LjY5NCAyNTYgMTI3Ljk5NyAyNTYgNTcuMzA0IDI1NiAwIDE5OC42OTYgMCAxMjcuOTk4IDAgNTcuMzA1IDU3LjMwNCAwIDEyNy45OTcgMCAxOTguNjk0IDAgMjU2IDU3LjMwNSAyNTYgMTI3Ljk5OCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0xMTcuMDI0IDEwMC44OSAzMC42OTEgMzAuNjhjNC40MyA0LjQzNiAxMS42MjMgNC40MzYgMTYuMDY0IDAgNC40MzEtNC40MzUgNC40NDEtMTEuNjIyIDAtMTYuMDU4TDEzMy4wODYgODQuODJjLTIxLjk2MS0yMS45NjYtNTcuNDU1LTIyLjMyLTc5Ljg4Mi0xLjExNmExMCAxMCAwIDAgMC0uNjA1LjU0OGMtLjA5OC4wOTgtLjE3OC4yMDItLjI3NS4yOS0uMS4wOTYtLjIwMi4xODItLjI5Ny4yNzhhOSA5IDAgMCAwLS41NC41OTdjLTIxLjIxNSAyMi40MzctMjAuODUgNTcuOTMyIDEuMTEzIDc5Ljg5N0w4My4yOTIgMTk2YzQuNDQgNC40MzMgMTEuNjIzIDQuNDMzIDE2LjA2MiAwIDQuNDQyLTQuNDM3IDQuNDQyLTExLjYzMy4wMTEtMTYuMDZsLTMwLjY5My0zMC42OTFjLTEzLjM5OC0xMy4zOTMtMTMuNDg4LTM1LjEyOS0uMjc4LTQ4LjYzNyAxMy41MDYtMTMuMjEgMzUuMjMtMTMuMTE0IDQ4LjYzLjI3OSIvPjxwYXRoIGZpbGw9IiNmNWIxYjIiIGQ9Ik0xNTYuNjM2IDYwLjAxN2MtNC40MzUgNC40MzctNC40MzUgMTEuNjIzLjAxMiAxNi4wNTlsMzAuNjgxIDMwLjY5M2MxMy4zOSAxMy4zOTIgMTMuNDc3IDM1LjEyNS4yNjggNDguNjM2LTEzLjUxIDEzLjItMzUuMjI3IDEzLjExMi00OC42MjMtLjI4MmwtMzAuNjkyLTMwLjY4OWMtNC40MzgtNC40MzctMTEuNjMzLTQuNDM3LTE2LjA2NiAwLTQuNDQzIDQuNDMzLTQuNDQzIDExLjY0MiAwIDE2LjA2NWwzMC42ODIgMzAuNjk0YzIxLjk2OCAyMS45NjUgNTcuNDU4IDIyLjMyMiA3OS44ODkgMS4xMTYuMjA4LS4xODQuNDA0LS4zNTUuNjEtLjU0OS4wOTQtLjA5NS4xODItLjE5Mi4yNzMtLjI5LjEtLjA5NS4xOTctLjE4My4yOS0uMjg5LjE5Ny0uMTgzLjM2NS0uMzg0LjU0LS41OTQgMjEuMjE1LTIyLjQyOCAyMC44Ni01Ny45MTEtMS4xMDItNzkuODg5bC0zMC42OTItMzAuNjgyYy00LjQzNi00LjQ0My0xMS42MzgtNC40NDMtMTYuMDcuMDAxIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYXV0aHktbW9uby1jdXQiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjAiIHk9IjAiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjU2Ij48ZyBmaWxsPSIjMDAwIj48dGl0bGU+QXV0aHk8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yNTYgMTI3Ljk5OEMyNTYgMTk4LjY5NiAxOTguNjk0IDI1NiAxMjcuOTk3IDI1NiA1Ny4zMDQgMjU2IDAgMTk4LjY5NiAwIDEyNy45OTggMCA1Ny4zMDUgNTcuMzA0IDAgMTI3Ljk5NyAwIDE5OC42OTQgMCAyNTYgNTcuMzA1IDI1NiAxMjcuOTk4Ii8+PHBhdGggZmlsbD0iIzAwMCIgZD0ibTExNy4wMjQgMTAwLjg5IDMwLjY5MSAzMC42OGM0LjQzIDQuNDM2IDExLjYyMyA0LjQzNiAxNi4wNjQgMCA0LjQzMS00LjQzNSA0LjQ0MS0xMS42MjIgMC0xNi4wNThMMTMzLjA4NiA4NC44MmMtMjEuOTYxLTIxLjk2Ni01Ny40NTUtMjIuMzItNzkuODgyLTEuMTE2YTEwIDEwIDAgMCAwLS42MDUuNTQ4Yy0uMDk4LjA5OC0uMTc4LjIwMi0uMjc1LjI5LS4xLjA5Ni0uMjAyLjE4Mi0uMjk3LjI3OGE5IDkgMCAwIDAtLjU0LjU5N2MtMjEuMjE1IDIyLjQzNy0yMC44NSA1Ny45MzIgMS4xMTMgNzkuODk3TDgzLjI5MiAxOTZjNC40NCA0LjQzMyAxMS42MjMgNC40MzMgMTYuMDYyIDAgNC40NDItNC40MzcgNC40NDItMTEuNjMzLjAxMS0xNi4wNmwtMzAuNjkzLTMwLjY5MWMtMTMuMzk4LTEzLjM5My0xMy40ODgtMzUuMTI5LS4yNzgtNDguNjM3IDEzLjUwNi0xMy4yMSAzNS4yMy0xMy4xMTQgNDguNjMuMjc5Ii8+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTE1Ni42MzYgNjAuMDE3Yy00LjQzNSA0LjQzNy00LjQzNSAxMS42MjMuMDEyIDE2LjA1OWwzMC42ODEgMzAuNjkzYzEzLjM5IDEzLjM5MiAxMy40NzcgMzUuMTI1LjI2OCA0OC42MzYtMTMuNTEgMTMuMi0zNS4yMjcgMTMuMTEyLTQ4LjYyMy0uMjgybC0zMC42OTItMzAuNjg5Yy00LjQzOC00LjQzNy0xMS42MzMtNC40MzctMTYuMDY2IDAtNC40NDMgNC40MzMtNC40NDMgMTEuNjQyIDAgMTYuMDY1bDMwLjY4MiAzMC42OTRjMjEuOTY4IDIxLjk2NSA1Ny40NTggMjIuMzIyIDc5Ljg4OSAxLjExNi4yMDgtLjE4NC40MDQtLjM1NS42MS0uNTQ5LjA5NC0uMDk1LjE4Mi0uMTkyLjI3My0uMjkuMS0uMDk1LjE5Ny0uMTgzLjI5LS4yODkuMTk3LS4xODMuMzY1LS4zODQuNTQtLjU5NCAyMS4yMTUtMjIuNDI4IDIwLjg2LTU3LjkxMS0xLjEwMi03OS44ODlsLTMwLjY5Mi0zMC42ODJjLTQuNDM2LTQuNDQzLTExLjYzOC00LjQ0My0xNi4wNy4wMDEiLz48L2c+PC9tYXNrPjwvZGVmcz48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgZmlsbD0iY3VycmVudENvbG9yIiBtYXNrPSJ1cmwoI2F1dGh5LW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
