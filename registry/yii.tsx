// Yii logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJ5aWktYSIgeDE9IjUwJSIgeDI9IjUwJSIgeTE9IjAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzczYjcyMyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2Q4ZWU2MSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJ5aWktYiIgeDE9Ijg0LjklIiB4Mj0iMTMuNiUiIHkxPSIyNi4zJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiM5OGM5ZWEiLz48c3RvcCBvZmZzZXQ9IjY4LjklIiBzdG9wLWNvbG9yPSIjMDI2ZmIyIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMDg2ZWI2Ii8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9InlpaS1jIiB4MT0iMCUiIHgyPSI4NS45JSIgeTE9IjYuMyUiIHkyPSI2OS45JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2Q3MzcyMSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2Y3ZDc2OCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJ5aWktZCIgeDE9IjMxJSIgeDI9Ijg2LjglIiB5MT0iMzElIiB5Mj0iODEuNyUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNkNGM4ODMiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNhMWQxYTciLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI3lpaS1hKSIgZD0iTTIyMS44IDBjMTguNiA5LjUgMzQuNiAzNC40IDMzLjggNjguMS0yLjQgNDEuNi0zMi42IDc3LjQtNjUuNCAxMTAuNC0xLjgtNDAuMi0xMC42LTY1LjktMjQuMi0xMDJDMTUzIDQwLjIgMTkwLjggMS4yIDIyMS44IDAiLz48cGF0aCBmaWxsPSJ1cmwoI3lpaS1iKSIgZD0iTTEyMS4yIDE3Ny4xYzEwLTEyLjQgMTctMjMuNSAyMi0zMy41IDMzLjkgMTcuNyAyNS45IDE0LjQgNDIuMiAzMy4zcTAgLjkuMiAxLjdjMS4zIDI2LjItMTcuOCA4Ni42LTkyLjggOTQuOWExMzEgMTMxIDAgMCAxIDI4LjQtOTYuNCIvPjxwYXRoIGZpbGw9InVybCgjeWlpLWMpIiBkPSJNLjQgMjUuMmM1My41LTIxLjEgMTExIC42IDE0NC4zIDQ1LjdhMTk4IDE5OCAwIDAgMSA5LjEgMTMuNmM1LjIgMzMuMiAxLjMgNTEuNi04LjggNjEuNGExOTUgMTk1IDAgMCAwLTIxLjMtOS4xYy0xNy42LTYuNC0zMy45LTEwLjYtNTctMTcuNS01NS4yLTE1LTY4LjgtNjIuMy02Ni4zLTk0Ii8+PHBhdGggZmlsbD0idXJsKCN5aWktZCkiIGQ9Im0xNTEuOCA4MS4zIDEgMS42LjUuNyAyLjUgNC4yLjEuMi4yLjQuMy4zLjUgMXYuMWwuOSAxLjQgMS43IDMuMi4xLjEuNiAxLjIuNyAxLjMuMi40LjQuNy41IDEgLjQuOCAxLjQgMi44LjEuMiAyLjQgNSAuNiAxLjN2LjFsLjQuOC41IDEgLjIuNi40IDEgLjMuNi42IDEuNC43IDEuNnYuMmwyIDV2LjFsLjYgMS40di4xbC40LjggMSAyLjh2LjRsMS4yIDN2LjRsMSAyLjkuMi40di4ybC41IDEuNS41IDEuNi40IDEuNS40IDEuNC4yLjQuMi44LjggMi44LjEuNy40IDEuM3YuMWwxLjMgNXYuNGwxLjUgNi42di4ybDEuNyAxMC4yLjQgMy4ydi40bC4zIDEuNS4xIDEuNHYuNWwuMiAxdi43bC4yIDEuNGExMTYgMTE2IDAgMCAwLTQzLTMzLjkgOTQgOTQgMCAwIDAgOS4yLTYzLjQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuODggMGMtLjg0LjU1LTEuOCAxLjUtMi4zNiAyLjM0LTEuMTcgMS43NC0xLjQ0IDMtLjggNC44Ni4yMS42NC41NyAxLjMuODMgMS44OCAxLjAyIDIuMjcgMi4wNiA0LjMyIDEuODEgNy4yOCAyLjE2LTIuNzYgMy4wMi0zLjg4IDMuOTMtNi41N0E4LjIgOC4yIDAgMCAwIDE3Ljg4IDBNNS42NCA0LjY2YTkgOSAwIDAgMC0zLjM4LjY1Yy0uMiAyLjY2IDEuMDIgNy4yNCA1LjUyIDguNTEgMS44Mi41NiAzLjI3LjQxIDUuMDUuOS0uNTcgMS4wMi0xLjQgMS45OS0xLjkgMi45N3MtLjU5IDEuOTUtLjU0IDMuMDUuMyAyLjE5LjU0IDMuMjZxMS4zOS0uMzEgMi40My0uOThhNy4xIDcuMSAwIDAgMCAzLjI1LTQuOTZsLjAyLS4xM3YuMDItLjA2bC4wMi0uMTcuMDMtLjM2di0uMDhsLjAyLS4zM3YtLjA3bC4wMi0uMzR2LS44MmwtLjA0LS40NmExMSAxMSAwIDAgMC0uNTMtMi42N2wtLjE4LS41cS0uMjgtLjctLjQ4LTEuMTRsLS4yNy0uNTctLjE0LS4yNi0uNDQtLjctLjEyLS4xOGExMSAxMSAwIDAgMC04Ljg4LTQuNTkiLz48L3N2Zz4K\") center / contain no-repeat";

export type YiiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Yii, brand colour #40B3D8. */
export function YiiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Yii", style, ...props }: YiiLogoProps) {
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

export default YiiLogo;
