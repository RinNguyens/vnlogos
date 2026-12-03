// R logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MyI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJyLWEiIHgxPSIzNy45NzMlIiB4Mj0iOTEuMTIxJSIgeTE9IjE2Ljk5OSUiIHkyPSI3Ni4zMjYlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjYzljYmNlIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjN2I3YTgxIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNyLWEpIiBkPSJNMTQ5LjMzMyAxNDkuMzMzYy01My4zMzMgMC05OC42NTktMjYuNzEzLTk4LjY1OS01OC43MTNTOTAuNjY3IDMyIDE0NCAzMmM2Ny4zNTcgMCA5OC41NzIgMjUuOTExIDk4LjU3MiA1Ny45MTFzLTM0LjQwNyA1OS40MjItOTMuMjM5IDU5LjQyMk0xMjggMEM1OC42NjcgMCAwIDM3LjMzMyAwIDg1LjMzM2MwIDQ1LjMzNCA1OC4zMTIgODIuOTY5IDEyNy42NDYgODIuOTY5IDY5LjMzMyAwIDEyOC4zNTQtMzQuOTY5IDEyOC4zNTQtODIuOTY5UzE5Ny4zMzMgMCAxMjggMCIvPjxwYXRoIGZpbGw9IiMyMTY1YjYiIGQ9Ik0xMDUuOTQ2IDUxLjgyOXYxNDEuMTA5aDQyLjY0M3YtNTQuODc1YzEwLjY2MSAwIDE3LjAxMS0yLjMyOCAyMy45ODYgMTAuNDUyIDEwLjY2MSAxOC4yOTIgMjMuOTg3IDQ0LjQyMyAyMy45ODcgNDQuNDIzSDI0Ny4ycy0zMS45ODItNTIuMjYyLTM0LjY0Ny01NC44NzVjLTQuOTE1LTUuMjI3LTEwLjY2MS01LjIyNy0xOC42NTYtNy44NCAxNS45OTEtMi42MTMgMzAuODk5LTkuMjQ4IDM2LjA4Mi0yMy40NjQgNC41MzEtMTMuMDY1IDMuOTk4LTI5LjY4NS01LjcxNC00MC44My04LjQxMS04LjgxOS0xNy4wNDItMTQuMS0zOC4zNjQtMTQuMXptNDIuNjQzIDI5LjM4OGgyNy45ODRjNi42MzYgMCAxMS45OTMgNi41MzMgMTEuOTkzIDEzLjA2NSAwIDYuNTMzLTUuMzMgMTMuMDY2LTExLjk5MyAxMy4wNjZoLTI3Ljk4NHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MyI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJyLWEiIHgxPSIzNy45NzMlIiB4Mj0iOTEuMTIxJSIgeTE9IjE2Ljk5OSUiIHkyPSI3Ni4zMjYlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSJjdXJyZW50Q29sb3IiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9ImN1cnJlbnRDb2xvciIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTE0OS4zMzMgMTQ5LjMzM2MtNTMuMzMzIDAtOTguNjU5LTI2LjcxMy05OC42NTktNTguNzEzUzkwLjY2NyAzMiAxNDQgMzJjNjcuMzU3IDAgOTguNTcyIDI1LjkxMSA5OC41NzIgNTcuOTExcy0zNC40MDcgNTkuNDIyLTkzLjIzOSA1OS40MjJNMTI4IDBDNTguNjY3IDAgMCAzNy4zMzMgMCA4NS4zMzNjMCA0NS4zMzQgNTguMzEyIDgyLjk2OSAxMjcuNjQ2IDgyLjk2OSA2OS4zMzMgMCAxMjguMzU0LTM0Ljk2OSAxMjguMzU0LTgyLjk2OVMxOTcuMzMzIDAgMTI4IDAiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xMDUuOTQ2IDUxLjgyOXYxNDEuMTA5aDQyLjY0M3YtNTQuODc1YzEwLjY2MSAwIDE3LjAxMS0yLjMyOCAyMy45ODYgMTAuNDUyIDEwLjY2MSAxOC4yOTIgMjMuOTg3IDQ0LjQyMyAyMy45ODcgNDQuNDIzSDI0Ny4ycy0zMS45ODItNTIuMjYyLTM0LjY0Ny01NC44NzVjLTQuOTE1LTUuMjI3LTEwLjY2MS01LjIyNy0xOC42NTYtNy44NCAxNS45OTEtMi42MTMgMzAuODk5LTkuMjQ4IDM2LjA4Mi0yMy40NjQgNC41MzEtMTMuMDY1IDMuOTk4LTI5LjY4NS01LjcxNC00MC44My04LjQxMS04LjgxOS0xNy4wNDItMTQuMS0zOC4zNjQtMTQuMXptNDIuNjQzIDI5LjM4OGgyNy45ODRjNi42MzYgMCAxMS45OTMgNi41MzMgMTEuOTkzIDEzLjA2NSAwIDYuNTMzLTUuMzMgMTMuMDY2LTExLjk5MyAxMy4wNjZoLTI3Ljk4NHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type RLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** R, brand colour #C9CBCE. */
export function RLogo({ size = 48, variant = "icon", color = "currentColor", alt = "R", style, ...props }: RLogoProps) {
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

export default RLogo;
