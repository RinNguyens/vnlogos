// Panda logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OSI+PHRpdGxlPnBhbmRhY3NzPC90aXRsZT48cGF0aCBmaWxsPSIjZjZlNDU4IiBkPSJNMCAyOS42QTI5LjYgMjkuNiAwIDAgMSAyOS42IDBoMTk2LjhBMjkuNiAyOS42IDAgMCAxIDI1NiAyOS42djE5OS41YTI5LjYgMjkuNiAwIDAgMS0yOS42IDI5LjZIMjkuNkEyOS42IDI5LjYgMCAwIDEgMCAyMjl6Ii8+PHBhdGggZD0iTTE2NCA1Ny44YTExNyAxMTcgMCAwIDAtNjYuOSAyQTYyIDYyIDAgMCAwIDYxIDkzYTkwIDkwIDAgMCAwLTcuNCAzNi41Yy0uMiAxMy4zIDEuNSAyNi40IDQuMSAzOS40YTE5MiAxOTIgMCAwIDAgMTAuMiAzNC42cS41IDEuNSAyLjEgMS40aDU3LjNsLjYtLjEtLjItLjYtLjQtMS0zLjItNi42cS0zLjUtNy4zLTYuNy0xNC42YTE1NSAxNTUgMCAwIDEtMTIuNy00Ni42Yy0uNy03LjItLjYtMTQuNCAxLjQtMjEuNHEzLjMtMTIuMiAxNS4zLTE2IDExLjItMy4yIDIyLjQuMyAxMCAzLjIgMTIuNyAxMy40IDIgNy44LjQgMTUuNy0xLjIgNi4xLTUuNSAxMC42Yy01LjMgNS4zLTEyIDYuNS0xOS4xIDZxLTEuOSAwLTMuOC0uM2wtMi0uMi4xLjYuMSAxIDEgMy42cS45IDQuNiAyLjIgOC44YTE3MCAxNzAgMCAwIDAgNi4yIDE2LjcgMTA1IDEwNSAwIDAgMCA0OC43LTE1LjZxMTAuNi02LjQgMTYuNS0xNy4yYTU5IDU5IDAgMCAwIDUuNi0zNy4zcS0zLTIwLjItMTguMy0zMy41YTY1IDY1IDAgMCAwLTI0LjQtMTIuNyIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OSI+PHRpdGxlPnBhbmRhY3NzPC90aXRsZT48cGF0aCBmaWxsPSIjZjZlNDU4IiBkPSJNMCAyOS42QTI5LjYgMjkuNiAwIDAgMSAyOS42IDBoMTk2LjhBMjkuNiAyOS42IDAgMCAxIDI1NiAyOS42djE5OS41YTI5LjYgMjkuNiAwIDAgMS0yOS42IDI5LjZIMjkuNkEyOS42IDI5LjYgMCAwIDEgMCAyMjl6Ii8+PHBhdGggZD0iTTE2NCA1Ny44YTExNyAxMTcgMCAwIDAtNjYuOSAyQTYyIDYyIDAgMCAwIDYxIDkzYTkwIDkwIDAgMCAwLTcuNCAzNi41Yy0uMiAxMy4zIDEuNSAyNi40IDQuMSAzOS40YTE5MiAxOTIgMCAwIDAgMTAuMiAzNC42cS41IDEuNSAyLjEgMS40aDU3LjNsLjYtLjEtLjItLjYtLjQtMS0zLjItNi42cS0zLjUtNy4zLTYuNy0xNC42YTE1NSAxNTUgMCAwIDEtMTIuNy00Ni42Yy0uNy03LjItLjYtMTQuNCAxLjQtMjEuNHEzLjMtMTIuMiAxNS4zLTE2IDExLjItMy4yIDIyLjQuMyAxMCAzLjIgMTIuNyAxMy40IDIgNy44LjQgMTUuNy0xLjIgNi4xLTUuNSAxMC42Yy01LjMgNS4zLTEyIDYuNS0xOS4xIDZxLTEuOSAwLTMuOC0uM2wtMi0uMi4xLjYuMSAxIDEgMy42cS45IDQuNiAyLjIgOC44YTE3MCAxNzAgMCAwIDAgNi4yIDE2LjcgMTA1IDEwNSAwIDAgMCA0OC43LTE1LjZxMTAuNi02LjQgMTYuNS0xNy4yYTU5IDU5IDAgMCAwIDUuNi0zNy4zcS0zLTIwLjItMTguMy0zMy41YTY1IDY1IDAgMCAwLTI0LjQtMTIuNyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU5Ij48ZGVmcz48bWFzayBpZD0icGFuZGFjc3MtbW9uby1jdXQiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjU5IiB4PSIwIiB5PSIwIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48dGl0bGU+cGFuZGFjc3M8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDI5LjZBMjkuNiAyOS42IDAgMCAxIDI5LjYgMGgxOTYuOEEyOS42IDI5LjYgMCAwIDEgMjU2IDI5LjZ2MTk5LjVhMjkuNiAyOS42IDAgMCAxLTI5LjYgMjkuNkgyOS42QTI5LjYgMjkuNiAwIDAgMSAwIDIyOXoiLz48cGF0aCBkPSJNMTY0IDU3LjhhMTE3IDExNyAwIDAgMC02Ni45IDJBNjIgNjIgMCAwIDAgNjEgOTNhOTAgOTAgMCAwIDAtNy40IDM2LjVjLS4yIDEzLjMgMS41IDI2LjQgNC4xIDM5LjRhMTkyIDE5MiAwIDAgMCAxMC4yIDM0LjZxLjUgMS41IDIuMSAxLjRoNTcuM2wuNi0uMS0uMi0uNi0uNC0xLTMuMi02LjZxLTMuNS03LjMtNi43LTE0LjZhMTU1IDE1NSAwIDAgMS0xMi43LTQ2LjZjLS43LTcuMi0uNi0xNC40IDEuNC0yMS40cTMuMy0xMi4yIDE1LjMtMTYgMTEuMi0zLjIgMjIuNC4zIDEwIDMuMiAxMi43IDEzLjQgMiA3LjguNCAxNS43LTEuMiA2LjEtNS41IDEwLjZjLTUuMyA1LjMtMTIgNi41LTE5LjEgNnEtMS45IDAtMy44LS4zbC0yLS4yLjEuNi4xIDEgMSAzLjZxLjkgNC42IDIuMiA4LjhhMTcwIDE3MCAwIDAgMCA2LjIgMTYuNyAxMDUgMTA1IDAgMCAwIDQ4LjctMTUuNnExMC42LTYuNCAxNi41LTE3LjJhNTkgNTkgMCAwIDAgNS42LTM3LjNxLTMtMjAuMi0xOC4zLTMzLjVhNjUgNjUgMCAwIDAtMjQuNC0xMi43Ii8+PC9tYXNrPjwvZGVmcz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0wIDBoMjU2djI1OUgweiIgbWFzaz0idXJsKCNwYW5kYWNzcy1tb25vLWN1dCkiLz48L3N2Zz4K\") center / contain no-repeat";

export type PandacssLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Panda, brand colour #F6E458. */
export function PandacssLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Panda", style, ...props }: PandacssLogoProps) {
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

export default PandacssLogo;
