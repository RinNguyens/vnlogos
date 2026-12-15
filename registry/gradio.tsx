// Gradio logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNCI+PHRpdGxlPmdyYWRpbzwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJncmFkaW8tYSIgeDE9Ii02LjQ1JSIgeDI9Ijg1LjI0JSIgeTE9IjQ5Ljc4JSIgeTI9IjQ5Ljc4JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2Y5ZDEwMCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2Y5NzcwMCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJncmFkaW8tYiIgeDE9IjEwNi4wOCUiIHgyPSIxNC4yNyUiIHkxPSI0OS43OCUiIHkyPSI0OS43OCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmOWQxMDAiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmOTc3MDAiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iZ3JhZGlvLWMiIHgxPSItMTIuODclIiB4Mj0iMTY5LjglIiB5MT0iNzUuODYlIiB5Mj0iNzQuODglIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZjlkMTAwIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZjk3NzAwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNncmFkaW8tYSkiIGQ9Ik0xMTkuODcgNjQuNzhhMTYuNCAxNi40IDAgMCAxIDE2LjI2IDBsMTExLjY1IDY0YTE2LjM1IDE2LjM1IDAgMCAxIDAgMjguMzZsLTExMS42NSA2NGExNi40IDE2LjQgMCAwIDEtMTYuMjYgMGwtMTExLjY1LTY0YTE2LjM1IDE2LjM1IDAgMCAxIDAtMjguMzZ6TTEyOCA5Ny43OWwtNzguOCA0NS4xN0wxMjggMTg4LjFsNzguNzgtNDUuMTV6Ii8+PHBhdGggZmlsbD0idXJsKCNncmFkaW8tYikiIGQ9Ik0xMTkuODcgMi4xN2ExNi40IDE2LjQgMCAwIDEgMTYuMjYgMGwxMTEuNjUgNjRhMTYuMzUgMTYuMzUgMCAwIDEgMCAyOC4zNmwtMTExLjY1IDY0YTE2LjQgMTYuNCAwIDAgMS0xNi4yNiAwbC0xMTEuNjUtNjRhMTYuMzUgMTYuMzUgMCAwIDEgMC0yOC4zNnptOC4xMyAzM0w0OS4yIDgwLjM0IDEyOCAxMjUuNWw3OC43OC00NS4xNnoiLz48cGF0aCBmaWxsPSJ1cmwoI2dyYWRpby1jKSIgZD0ibTEyMC4xOSA2NC43NiAxNi4xNyAyOC40TDI0LjQzIDE1Ni45IDguMjYgMTI4LjQ4eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMS41M2ExLjUgMS41IDAgMCAwLS43Ni4ybC0xMC40NyA2QTEuNSAxLjUgMCAwIDAgMCA5LjAzdi4wOGExLjUgMS41IDAgMCAwIC43NyAxLjI5bDIuOCAxLjYtMi44IDEuNjFhMS41MiAxLjUyIDAgMCAwIDAgMi42NWwxMC40NyA2LjAxYy40Ny4yNyAxLjA1LjI3IDEuNTIgMGwxMC40Ny02LjAxYy41LS4yOC43Ni0uNzguNzctMS4yOXYtLjA3YTEuNSAxLjUgMCAwIDAtLjc3LTEuMjlMMjAuNDIgMTJsMi44MS0xLjZBMS41IDEuNSAwIDAgMCAyNCA5LjIydi0uMzFhMS41IDEuNSAwIDAgMC0uNzctMS4xOGwtMTAuNDctNmExLjUgMS41IDAgMCAwLS43Ni0uMm0wIDMuMyA3LjM5IDQuMjMtMi4wNSAxLjE4LTQuNTgtMi42NGExLjUgMS41IDAgMCAwLTEuNTIgMGwtNC41OSAyLjY0LTIuMDQtMS4xOHptMCA1Ljg3IDIuMjcgMS4zTDEyIDEzLjMgOS43MyAxMnptLTUuMzUgMy4wNyA0LjU5IDIuNjJhMS41IDEuNSAwIDAgMCAxLjUyIDBsNC41OC0yLjYyIDIuMDUgMS4xN0wxMiAxOS4xN2wtNy4zOS00LjIzeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GradioLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Gradio, brand colour #F97316. */
export function GradioLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Gradio", style, ...props }: GradioLogoProps) {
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

export default GradioLogo;
