// OpenTelemetry logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk9wZW5UZWxlbWV0cnk8L3RpdGxlPjxwYXRoIGZpbGw9IiNmNWE4MDAiIGQ9Ik0xMzUuNDQgMTM5LjkxOGMtMTAuOTA2IDEwLjkwNS0xMC45MDYgMjguNTg3IDAgMzkuNDkyIDEwLjkwNyAxMC45MDYgMjguNTkgMTAuOTA2IDM5LjQ5NyAwIDEwLjkwNi0xMC45MDUgMTAuOTA2LTI4LjU4NyAwLTM5LjQ5MnMtMjguNTktMTAuOTA1LTM5LjQ5NyAwbTI5LjUyNSAyOS41NDhjLTUuNCA1LjQtMTQuMTUyIDUuNC0xOS41NTMgMHMtNS40MDEtMTQuMTUxIDAtMTkuNTUyIDE0LjE1Mi01LjQgMTkuNTUzIDBjNS40MDIgNS4zNzUgNS40MDIgMTQuMTUxIDAgMTkuNTUyTTE3NC40NyAyLjUxMmwtMTcuMTEyIDE3LjExYy0zLjM1IDMuMzUtMy4zNSA4Ljg1NSAwIDEyLjIwNGw2Ni44MTQgNjYuODA4YzMuMzUgMy4zNSA4Ljg1NSAzLjM1IDEyLjIwNSAwbDE3LjExMy0xNy4xMTFjMy4zNS0zLjM1IDMuMzUtOC44NTQgMC0xMi4yMDNMMTg2LjY1IDIuNTEyYy0zLjM1LTMuMzUtOC44My0zLjM1LTEyLjE4IDBNNTQuNTc3IDIyMS4xNjJjMy4wMzgtMy4wMzggMy4wMzgtNy45OTcgMC0xMS4wMzVsLTguNjk5LTguNjk5Yy0zLjAzOC0zLjAzNy03Ljk5OC0zLjAzNy0xMS4wMzYgMGwtMTcuOTcgMTcuOTY4LS4wMjYuMDI2LTQuOTMzLTQuOTMzYy0yLjcyNy0yLjcyNy03LjE2Ny0yLjcyNy05Ljg2OCAwLTIuNzI3IDIuNzI2LTIuNzI3IDcuMTY2IDAgOS44NjZsMjkuNjAzIDI5LjZjMi43MjcgMi43MjcgNy4xNjcgMi43MjcgOS44NjggMCAyLjctMi43MjYgMi43MjYtNy4xNjYgMC05Ljg2NmwtNC45MzQtNC45MzQuMDI2LS4wMjZ6Ii8+PHBhdGggZmlsbD0iIzQyNWNjNyIgZD0iTTE0NS4xIDUxLjYzOCAxMDcuMDg0IDg5LjY1Yy0zLjM3NiAzLjM3NS0zLjM3NiA4LjkzMiAwIDEyLjMwN2wyMy40NzQgMjMuNDcyYzE2LjU5NC0xMS45NDMgMzkuODYtMTAuNDYzIDU0Ljc5MiA0LjQ2NmwxOS4wMDgtMTkuMDA2YzMuMzc2LTMuMzc1IDMuMzc2LTguOTMyIDAtMTIuMzA3bC00Ni45NS00Ni45NDRjLTMuMzc1LTMuNDAyLTguOTMyLTMuNDAyLTEyLjMwOCAwbS0yNC40MSA4My42ODQtMTMuODY2LTEzLjg2NWMtMy4yNDYtMy4yNDYtOC41Ny0zLjI0Ni0xMS44MTUgMGwtNDguODk3IDQ4LjkxOGMtMy4yNDYgMy4yNDUtMy4yNDYgOC41NjggMCAxMS44MTRsMjcuNzA3IDI3LjcwNGMzLjI0NiAzLjI0NiA4LjU3IDMuMjQ2IDExLjgxNSAwbDMxLjQ0Ny0zMS40OTVjLTYuNjQ4LTEzLjczNi01LjQ1My0zMC4zMjcgMy42MS00My4wNzYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk9wZW5UZWxlbWV0cnk8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTEzNS40NCAxMzkuOTE4Yy0xMC45MDYgMTAuOTA1LTEwLjkwNiAyOC41ODcgMCAzOS40OTIgMTAuOTA3IDEwLjkwNiAyOC41OSAxMC45MDYgMzkuNDk3IDAgMTAuOTA2LTEwLjkwNSAxMC45MDYtMjguNTg3IDAtMzkuNDkycy0yOC41OS0xMC45MDUtMzkuNDk3IDBtMjkuNTI1IDI5LjU0OGMtNS40IDUuNC0xNC4xNTIgNS40LTE5LjU1MyAwcy01LjQwMS0xNC4xNTEgMC0xOS41NTIgMTQuMTUyLTUuNCAxOS41NTMgMGM1LjQwMiA1LjM3NSA1LjQwMiAxNC4xNTEgMCAxOS41NTJNMTc0LjQ3IDIuNTEybC0xNy4xMTIgMTcuMTFjLTMuMzUgMy4zNS0zLjM1IDguODU1IDAgMTIuMjA0bDY2LjgxNCA2Ni44MDhjMy4zNSAzLjM1IDguODU1IDMuMzUgMTIuMjA1IDBsMTcuMTEzLTE3LjExMWMzLjM1LTMuMzUgMy4zNS04Ljg1NCAwLTEyLjIwM0wxODYuNjUgMi41MTJjLTMuMzUtMy4zNS04LjgzLTMuMzUtMTIuMTggME01NC41NzcgMjIxLjE2MmMzLjAzOC0zLjAzOCAzLjAzOC03Ljk5NyAwLTExLjAzNWwtOC42OTktOC42OTljLTMuMDM4LTMuMDM3LTcuOTk4LTMuMDM3LTExLjAzNiAwbC0xNy45NyAxNy45NjgtLjAyNi4wMjYtNC45MzMtNC45MzNjLTIuNzI3LTIuNzI3LTcuMTY3LTIuNzI3LTkuODY4IDAtMi43MjcgMi43MjYtMi43MjcgNy4xNjYgMCA5Ljg2NmwyOS42MDMgMjkuNmMyLjcyNyAyLjcyNyA3LjE2NyAyLjcyNyA5Ljg2OCAwIDIuNy0yLjcyNiAyLjcyNi03LjE2NiAwLTkuODY2bC00LjkzNC00LjkzNC4wMjYtLjAyNnoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xNDUuMSA1MS42MzggMTA3LjA4NCA4OS42NWMtMy4zNzYgMy4zNzUtMy4zNzYgOC45MzIgMCAxMi4zMDdsMjMuNDc0IDIzLjQ3MmMxNi41OTQtMTEuOTQzIDM5Ljg2LTEwLjQ2MyA1NC43OTIgNC40NjZsMTkuMDA4LTE5LjAwNmMzLjM3Ni0zLjM3NSAzLjM3Ni04LjkzMiAwLTEyLjMwN2wtNDYuOTUtNDYuOTQ0Yy0zLjM3NS0zLjQwMi04LjkzMi0zLjQwMi0xMi4zMDggMG0tMjQuNDEgODMuNjg0LTEzLjg2Ni0xMy44NjVjLTMuMjQ2LTMuMjQ2LTguNTctMy4yNDYtMTEuODE1IDBsLTQ4Ljg5NyA0OC45MThjLTMuMjQ2IDMuMjQ1LTMuMjQ2IDguNTY4IDAgMTEuODE0bDI3LjcwNyAyNy43MDRjMy4yNDYgMy4yNDYgOC41NyAzLjI0NiAxMS44MTUgMGwzMS40NDctMzEuNDk1Yy02LjY0OC0xMy43MzYtNS40NTMtMzAuMzI3IDMuNjEtNDMuMDc2Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type OpentelemetryLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** OpenTelemetry, brand colour #F5A800. */
export function OpentelemetryLogo({ size = 48, variant = "icon", color = "currentColor", alt = "OpenTelemetry", style, ...props }: OpentelemetryLogoProps) {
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

export default OpentelemetryLogo;
