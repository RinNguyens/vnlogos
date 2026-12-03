// Sourcetree logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyMiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzb3VyY2V0cmVlLWEiIHgxPSI0OS45MjglIiB4Mj0iNDkuOTI4JSIgeTE9IjkwLjcyMSUiIHkyPSIzNi4yODglIj48c3RvcCBvZmZzZXQ9IjE4JSIgc3RvcC1jb2xvcj0iIzAwNTJjYyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzI2ODRmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiMyNjg0ZmYiIGQ9Ik0yNTUuNDYyIDEyNy41MkMyNTUuNDYyIDU3LjA5NCAxOTguMzY5IDAgMTI3Ljk0MiAwIDY1LjE3LS4wODkgMTEuNjc3IDQ1LjUzMSAxLjg1NSAxMDcuNTI4czI2Ljk0OSAxMjEuOTE3IDg2LjY3MiAxNDEuMjM2djYzLjg5NWE4Ljk3IDguOTcgMCAwIDAgOC45NjggOC45NjhoNjAuNTMyYTguOTcgOC45NyAwIDAgMCA4Ljk2OC04Ljk2OHYtNjMuODVjNTIuNjc0LTE2Ljk2MSA4OC40MDYtNjUuOTUgODguNDY2LTEyMS4yODhtLTEyNy41MiA0My4wOWMtMjMuODExIDAtNDMuMTEzLTE5LjMwMS00My4xMTMtNDMuMTEyIDAtMjMuODEgMTkuMzAyLTQzLjExMiA0My4xMTItNDMuMTEyczQzLjExMiAxOS4zMDIgNDMuMTEyIDQzLjExMi0xOS4zMDIgNDMuMTEzLTQzLjExMiA0My4xMTMiLz48cGF0aCBmaWxsPSJ1cmwoI3NvdXJjZXRyZWUtYSkiIGQ9Ik0xMjcuOTQxIDB2ODQuNDNjMjMuODEgMCA0My4xMTIgMTkuMzAyIDQzLjExMiA0My4xMTJzLTE5LjMwMiA0My4xMTItNDMuMTEyIDQzLjExMmEzOS40MTMgMzkuNDEzIDAgMCAxIDM5LjQxMyAzOS40MTR2MzguNzg1YzU5Ljc0Ni0xOS4zMjIgOTYuNTMzLTc5LjI2MiA4Ni43MS0xNDEuMjgxQzI0NC4yNDMgNDUuNTUzIDE5MC43MzUtLjA4NSAxMjcuOTQyIDAiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyMiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzb3VyY2V0cmVlLWEiIHgxPSI0OS45MjglIiB4Mj0iNDkuOTI4JSIgeTE9IjkwLjcyMSUiIHkyPSIzNi4yODglIj48c3RvcCBvZmZzZXQ9IjE4JSIgc3RvcC1jb2xvcj0iIzAwNThkYiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzI2ODRmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiMyNjg0ZmYiIGQ9Ik0yNTUuNDYyIDEyNy41MkMyNTUuNDYyIDU3LjA5NCAxOTguMzY5IDAgMTI3Ljk0MiAwIDY1LjE3LS4wODkgMTEuNjc3IDQ1LjUzMSAxLjg1NSAxMDcuNTI4czI2Ljk0OSAxMjEuOTE3IDg2LjY3MiAxNDEuMjM2djYzLjg5NWE4Ljk3IDguOTcgMCAwIDAgOC45NjggOC45NjhoNjAuNTMyYTguOTcgOC45NyAwIDAgMCA4Ljk2OC04Ljk2OHYtNjMuODVjNTIuNjc0LTE2Ljk2MSA4OC40MDYtNjUuOTUgODguNDY2LTEyMS4yODhtLTEyNy41MiA0My4wOWMtMjMuODExIDAtNDMuMTEzLTE5LjMwMS00My4xMTMtNDMuMTEyIDAtMjMuODEgMTkuMzAyLTQzLjExMiA0My4xMTItNDMuMTEyczQzLjExMiAxOS4zMDIgNDMuMTEyIDQzLjExMi0xOS4zMDIgNDMuMTEzLTQzLjExMiA0My4xMTMiLz48cGF0aCBmaWxsPSJ1cmwoI3NvdXJjZXRyZWUtYSkiIGQ9Ik0xMjcuOTQxIDB2ODQuNDNjMjMuODEgMCA0My4xMTIgMTkuMzAyIDQzLjExMiA0My4xMTJzLTE5LjMwMiA0My4xMTItNDMuMTEyIDQzLjExMmEzOS40MTMgMzkuNDEzIDAgMCAxIDM5LjQxMyAzOS40MTR2MzguNzg1YzU5Ljc0Ni0xOS4zMjIgOTYuNTMzLTc5LjI2MiA4Ni43MS0xNDEuMjgxQzI0NC4yNDMgNDUuNTUzIDE5MC43MzUtLjA4NSAxMjcuOTQyIDAiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOTk5IDBDNi43NTYgMCAyLjQ3NCA0LjI0NSAyLjQ3NCA5LjUyNWMwIDQuMjEgMi43NjkgNy43OTIgNi41NzIgOS4wNDd2NC43NjRjMCAuMzcuMjk1LjY2NC42NjQuNjY0aDQuNTA2YS42Ni42NiAwIDAgMCAuNjY0LS42NjR2LTQuNzY0bC4wNzQtLjAyN3YuMDY0YzMuNjk0LTEuMjIgNi40MTItNC42MzQgNi41NjUtOC42ODdxLjAwNy0uMTg3LjAwNy0uMzc1di0uMDIycS0uMDAxLS4yMjgtLjAxMy0uNDU1QzIxLjI3NSA0LjAzNyAxNy4xMjUgMCAxMS45OTkgMG0wIDYuMzUyYTMuMjE0IDMuMjE0IDAgMCAxIDIuNjY0IDUuMDA1di4wMDJBMy4yMiAzLjIyIDAgMCAxIDEyIDEyLjc3NWEzLjIxMiAzLjIxMiAwIDAgMSAwLTYuNDI0eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SourcetreeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Sourcetree, brand colour #0052CC. */
export function SourcetreeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Sourcetree", style, ...props }: SourcetreeLogoProps) {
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

export default SourcetreeLogo;
