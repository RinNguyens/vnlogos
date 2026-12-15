// Struts logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MCI+PHBhdGggZmlsbD0iIzIwMmE1YSIgZD0iTTI0MSA3My45IDEzMC40IDkuNyA5LjcgNzcuM3YxMzUuMmwxMjAuNyA2Ny43IDExNi02Ny43di0xNDF6Ii8+PHBhdGggZmlsbD0iIzJjNDQ4YSIgZD0ibTkuNyA3Ny4zIDEyMC43IDY3LjYgMTE2LTY3LjYtMTE2LTY3LjZ6Ii8+PHBhdGggZmlsbD0iIzI4M2E3OSIgZD0ibTI0Ni4zIDcxLjUtMzguNiAyMC4zLS41IDguNy03Ni44IDQ0LjR2MTM1LjJsMTE2LTY3LjZ6Ii8+PHBhdGggZmlsbD0iIzIwMmE1YSIgZD0iTTkuNyA3Ny4zdjEzNS4ybDEyMC43IDY3LjdWMTQ0Ljl6Ii8+PHBhdGggZmlsbD0iIzM1NThhNyIgZD0iTTAgMjEyLjV2LTQzLjRsMTMwLjQgNzcuMnY0My41ek0wIDc3LjN2MjQuMWwxMzAuNCA3Ny4zdi0yNC4xeiIvPjxwYXRoIGZpbGw9IiM0MTZmYjUiIGQ9Ik0yNTYgMjEyLjV2LTI0LjFsLTEwNS44LTQ2LTE5LjggMTIuMnYyMy42bDY0LjMgMjguNS02NC4zIDM5LjZ2NDMuNXoiLz48cGF0aCBmaWxsPSIjNDc3ZmMxIiBkPSJtMTk0LjcgMjA2LjctNy44LTIuOS01Ni41IDMyLjlMOS43IDE2OXYtNS44TDAgMTY5bDEzMC40IDc3LjJ6TTU3IDg3bDczLjQtNDMuNCA3Ny4zIDQ4LjMgMzguNi0yMC4zTDEzMC40IDAgMCA3Ny4zbDEzMC40IDc3LjMgMTkuOC0xMi4xeiIvPjxwYXRoIGZpbGw9IiMyMDJhNWEiIGQ9Im0yMDcuMiAxMDAuNS41LTguNy03Ny4zLTQ4LjNMNTcgODYuOWw4LjIgNC45TDEzMC40IDUzeiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MCI+PHBhdGggZmlsbD0iIzQ2NWJiZCIgZD0iTTI0MSA3My45IDEzMC40IDkuNyA5LjcgNzcuM3YxMzUuMmwxMjAuNyA2Ny43IDExNi02Ny43di0xNDF6Ii8+PHBhdGggZmlsbD0iIzNiNWJiOCIgZD0ibTkuNyA3Ny4zIDEyMC43IDY3LjYgMTE2LTY3LjYtMTE2LTY3LjZ6Ii8+PHBhdGggZmlsbD0iIzNmNWJiZSIgZD0ibTI0Ni4zIDcxLjUtMzguNiAyMC4zLS41IDguNy03Ni44IDQ0LjR2MTM1LjJsMTE2LTY3LjZ6Ii8+PHBhdGggZmlsbD0iIzQ2NWJiZCIgZD0iTTkuNyA3Ny4zdjEzNS4ybDEyMC43IDY3LjdWMTQ0Ljl6Ii8+PHBhdGggZmlsbD0iIzM5NWViMyIgZD0iTTAgMjEyLjV2LTQzLjRsMTMwLjQgNzcuMnY0My41ek0wIDc3LjN2MjQuMWwxMzAuNCA3Ny4zdi0yNC4xeiIvPjxwYXRoIGZpbGw9IiM0MTZmYjUiIGQ9Ik0yNTYgMjEyLjV2LTI0LjFsLTEwNS44LTQ2LTE5LjggMTIuMnYyMy42bDY0LjMgMjguNS02NC4zIDM5LjZ2NDMuNXoiLz48cGF0aCBmaWxsPSIjNDc3ZmMxIiBkPSJtMTk0LjcgMjA2LjctNy44LTIuOS01Ni41IDMyLjlMOS43IDE2OXYtNS44TDAgMTY5bDEzMC40IDc3LjJ6TTU3IDg3bDczLjQtNDMuNCA3Ny4zIDQ4LjMgMzguNi0yMC4zTDEzMC40IDAgMCA3Ny4zbDEzMC40IDc3LjMgMTkuOC0xMi4xeiIvPjxwYXRoIGZpbGw9IiM0NjViYmQiIGQ9Im0yMDcuMiAxMDAuNS41LTguNy03Ny4zLTQ4LjNMNTcgODYuOWw4LjIgNC45TDEzMC40IDUzeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjkwIj48ZGVmcz48bWFzayBpZD0ic3RydXRzLW1vbm8tY3V0IiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI5MCIgeD0iMCIgeT0iMCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI0MSA3My45IDEzMC40IDkuNyA5LjcgNzcuM3YxMzUuMmwxMjAuNyA2Ny43IDExNi02Ny43di0xNDF6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTkuNyA3Ny4zIDEyMC43IDY3LjYgMTE2LTY3LjYtMTE2LTY3LjZ6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTI0Ni4zIDcxLjUtMzguNiAyMC4zLS41IDguNy03Ni44IDQ0LjR2MTM1LjJsMTE2LTY3LjZ6TTkuNyA3Ny4zdjEzNS4ybDEyMC43IDY3LjdWMTQ0Ljl6Ii8+PHBhdGggZD0iTTAgMjEyLjV2LTQzLjRsMTMwLjQgNzcuMnY0My41ek0wIDc3LjN2MjQuMWwxMzAuNCA3Ny4zdi0yNC4xeiIvPjxwYXRoIGQ9Ik0yNTYgMjEyLjV2LTI0LjFsLTEwNS44LTQ2LTE5LjggMTIuMnYyMy42bDY0LjMgMjguNS02NC4zIDM5LjZ2NDMuNXoiLz48cGF0aCBkPSJtMTk0LjcgMjA2LjctNy44LTIuOS01Ni41IDMyLjlMOS43IDE2OXYtNS44TDAgMTY5bDEzMC40IDc3LjJ6TTU3IDg3bDczLjQtNDMuNCA3Ny4zIDQ4LjMgMzguNi0yMC4zTDEzMC40IDAgMCA3Ny4zbDEzMC40IDc3LjMgMTkuOC0xMi4xeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0yMDcuMiAxMDAuNS41LTguNy03Ny4zLTQ4LjNMNTcgODYuOWw4LjIgNC45TDEzMC40IDUzeiIvPjwvbWFzaz48L2RlZnM+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMCAwaDI1NnYyOTBIMHoiIG1hc2s9InVybCgjc3RydXRzLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type StrutsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Struts, brand colour #202A5A. */
export function StrutsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Struts", style, ...props }: StrutsLogoProps) {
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

export default StrutsLogo;
