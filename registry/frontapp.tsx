// Front logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM2NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJmcm9udGFwcC1hIiB4MT0iMTIuNTE5JSIgeDI9Ijg4LjIyOCUiIHkxPSI4NS4yMTMlIiB5Mj0iMTAuMDIzJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmMDA1NyIgc3RvcC1vcGFjaXR5PSIuMTYiLz48c3RvcCBvZmZzZXQ9Ijg2LjEzNSUiIHN0b3AtY29sb3I9IiNmZjAwNTciLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSIjMDAxYjM4IiBkPSJNMCA2MC44NTRDMCAyNy4yNDUgMjcuMjQ1IDAgNjAuODU0IDBoMTk1LjE0M3Y4Ni42YzAgMTYuODA0LTEzLjYyMyAzMC40MjctMzAuNDI3IDMwLjQyN2gtNzkuNzYyYy0xNS44MDUuMjUtMjguNTY1IDEzLjAzMy0yOC43ODEgMjguODQ2djE4OS40MWMwIDE2LjgwNC0xMy42MjIgMzAuNDI3LTMwLjQyNyAzMC40MjdIMHoiLz48Y2lyY2xlIGN4PSIxNDcuMDEzIiBjeT0iMTQ3LjAxNSIgcj0iNzguOTkzIiBmaWxsPSJ1cmwoI2Zyb250YXBwLWEpIiB0cmFuc2Zvcm09InJvdGF0ZSg5MCAxNDcuMDEzIDE0Ny4wMTUpIi8+PGNpcmNsZSBjeD0iMTQ3LjAxMyIgY3k9IjE0Ny4wMTUiIHI9Ijc4Ljk5MyIgZmlsbD0idXJsKCNmcm9udGFwcC1hKSIgb3BhY2l0eT0iLjUiIHRyYW5zZm9ybT0icm90YXRlKDkwIDE0Ny4wMTMgMTQ3LjAxNSkiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM2NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJmcm9udGFwcC1hIiB4MT0iMTIuNTE5JSIgeDI9Ijg4LjIyOCUiIHkxPSI4NS4yMTMlIiB5Mj0iMTAuMDIzJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmMDA1NyIgc3RvcC1vcGFjaXR5PSIuMTYiLz48c3RvcCBvZmZzZXQ9Ijg2LjEzNSUiIHN0b3AtY29sb3I9IiNmZjAwNTciLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNMCA2MC44NTRDMCAyNy4yNDUgMjcuMjQ1IDAgNjAuODU0IDBoMTk1LjE0M3Y4Ni42YzAgMTYuODA0LTEzLjYyMyAzMC40MjctMzAuNDI3IDMwLjQyN2gtNzkuNzYyYy0xNS44MDUuMjUtMjguNTY1IDEzLjAzMy0yOC43ODEgMjguODQ2djE4OS40MWMwIDE2LjgwNC0xMy42MjIgMzAuNDI3LTMwLjQyNyAzMC40MjdIMHoiLz48Y2lyY2xlIGN4PSIxNDcuMDEzIiBjeT0iMTQ3LjAxNSIgcj0iNzguOTkzIiBmaWxsPSJ1cmwoI2Zyb250YXBwLWEpIiB0cmFuc2Zvcm09InJvdGF0ZSg5MCAxNDcuMDEzIDE0Ny4wMTUpIi8+PGNpcmNsZSBjeD0iMTQ3LjAxMyIgY3k9IjE0Ny4wMTUiIHI9Ijc4Ljk5MyIgZmlsbD0idXJsKCNmcm9udGFwcC1hKSIgb3BhY2l0eT0iLjUiIHRyYW5zZm9ybT0icm90YXRlKDkwIDE0Ny4wMTMgMTQ3LjAxNSkiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM2NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJmcm9udGFwcC1hIiB4MT0iMTIuNTE5JSIgeDI9Ijg4LjIyOCUiIHkxPSI4NS4yMTMlIiB5Mj0iMTAuMDIzJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iY3VycmVudENvbG9yIiBzdG9wLW9wYWNpdHk9Ii4xNiIvPjxzdG9wIG9mZnNldD0iODYuMTM1JSIgc3RvcC1jb2xvcj0iY3VycmVudENvbG9yIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMCA2MC44NTRDMCAyNy4yNDUgMjcuMjQ1IDAgNjAuODU0IDBoMTk1LjE0M3Y4Ni42YzAgMTYuODA0LTEzLjYyMyAzMC40MjctMzAuNDI3IDMwLjQyN2gtNzkuNzYyYy0xNS44MDUuMjUtMjguNTY1IDEzLjAzMy0yOC43ODEgMjguODQ2djE4OS40MWMwIDE2LjgwNC0xMy42MjIgMzAuNDI3LTMwLjQyNyAzMC40MjdIMHoiLz48Y2lyY2xlIGN4PSIxNDcuMDEzIiBjeT0iMTQ3LjAxNSIgcj0iNzguOTkzIiBmaWxsPSJjdXJyZW50Q29sb3IiIHRyYW5zZm9ybT0icm90YXRlKDkwIDE0Ny4wMTMgMTQ3LjAxNSkiLz48Y2lyY2xlIGN4PSIxNDcuMDEzIiBjeT0iMTQ3LjAxNSIgcj0iNzguOTkzIiBmaWxsPSJjdXJyZW50Q29sb3IiIG9wYWNpdHk9Ii41IiB0cmFuc2Zvcm09InJvdGF0ZSg5MCAxNDcuMDEzIDE0Ny4wMTUpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type FrontappLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Front, brand colour #FF0057. */
export function FrontappLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Front", style, ...props }: FrontappLogoProps) {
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

export default FrontappLogo;
