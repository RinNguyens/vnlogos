// CocoaPods logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2ZhMmEwMCIgZD0iTTI1NS4zNDkgMjU1LjM1SDBWMGgyNTUuMzQ5eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNjAuOTkzIDEzNS45ODRjLTMuODM3IDIxLjA1Mi0yMS45MTcgMzguMjc0LTQ5LjgwNyAzOC4yNzQtMzMuMzE2IDAtNTMuMzc1LTI0LjQ3MS01My4zNzUtNTIuMzYxIDAtMjcuMzMgMTkuMDY2LTUyLjM4OSA1My4wODQtNTIuMzg5IDI5LjE4IDAgNDcuMjYxIDE4LjM1NyA0OS45NTYgNDEuMjY3SDEzNi44Yy0yLjEyOC0xMS42NjctMTAuOTU5LTIwLjQ4NC0yNS42MTMtMjAuNDg0LTE5LjA4IDAtMjkuODkgMTUuMDg2LTI5Ljg5IDMxLjYwNiAwIDE3LjQ5OSAxMi4wOTQgMzEuNTkzIDMwLjE3NCAzMS41OTMgMTMuMzc3IDAgMjIuMi03LjY4OSAyNS4wNDUtMTcuNTA2em0yNy45MzctNjQuMTQ5LTE0LjY5OCA2LjI5OCAxOC40MiA0My4wNzYtMTguNDI3IDQzLjA5IDE0LjcwNCA2LjI4NSAxMi4zNjMtMjkuMTE3LjA2NC4xMzQgOC41NTQtMjAuMzkyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iY29jb2Fwb2RzLW1vbm8tY3V0IiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiI+PGcgZmlsbD0iIzAwMCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI1NS4zNDkgMjU1LjM1SDBWMGgyNTUuMzQ5eiIvPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Ik0xNjAuOTkzIDEzNS45ODRjLTMuODM3IDIxLjA1Mi0yMS45MTcgMzguMjc0LTQ5LjgwNyAzOC4yNzQtMzMuMzE2IDAtNTMuMzc1LTI0LjQ3MS01My4zNzUtNTIuMzYxIDAtMjcuMzMgMTkuMDY2LTUyLjM4OSA1My4wODQtNTIuMzg5IDI5LjE4IDAgNDcuMjYxIDE4LjM1NyA0OS45NTYgNDEuMjY3SDEzNi44Yy0yLjEyOC0xMS42NjctMTAuOTU5LTIwLjQ4NC0yNS42MTMtMjAuNDg0LTE5LjA4IDAtMjkuODkgMTUuMDg2LTI5Ljg5IDMxLjYwNiAwIDE3LjQ5OSAxMi4wOTQgMzEuNTkzIDMwLjE3NCAzMS41OTMgMTMuMzc3IDAgMjIuMi03LjY4OSAyNS4wNDUtMTcuNTA2em0yNy45MzctNjQuMTQ5LTE0LjY5OCA2LjI5OCAxOC40MiA0My4wNzYtMTguNDI3IDQzLjA5IDE0LjcwNCA2LjI4NSAxMi4zNjMtMjkuMTE3LjA2NC4xMzQgOC41NTQtMjAuMzkyeiIvPjwvZz48L21hc2s+PC9kZWZzPjxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiIG1hc2s9InVybCgjY29jb2Fwb2RzLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CocoapodsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** CocoaPods, brand colour #FA2A00. */
export function CocoapodsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "CocoaPods", style, ...props }: CocoapodsLogoProps) {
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

export default CocoapodsLogo;
