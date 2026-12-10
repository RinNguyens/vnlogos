// Gradio logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNCI+PHRpdGxlPmdyYWRpbzwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJncmFkaW8tYSIgeDE9Ii02LjQ1MiUiIHgyPSI4NS4yMzYlIiB5MT0iNDkuNzg0JSIgeTI9IjQ5Ljc4NCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmOWQxMDAiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmOTc3MDAiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iZ3JhZGlvLWIiIHgxPSIxMDYuMDc5JSIgeDI9IjE0LjI2OCUiIHkxPSI0OS43ODQlIiB5Mj0iNDkuNzg0JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2Y5ZDEwMCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2Y5NzcwMCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJncmFkaW8tYyIgeDE9Ii0xMi44NzElIiB4Mj0iMTY5Ljc5NiUiIHkxPSI3NS44NjMlIiB5Mj0iNzQuODc4JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2Y5ZDEwMCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2Y5NzcwMCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjZ3JhZGlvLWEpIiBkPSJNMTE5Ljg3MSA2NC43OGExNi4zNSAxNi4zNSAwIDAgMSAxNi4yNTggMGwxMTEuNjU0IDY0YzEwLjk1NiA2LjI4IDEwLjk1NiAyMi4wODMgMCAyOC4zNjNsLTExMS42NTQgNjRhMTYuMzUgMTYuMzUgMCAwIDEtMTYuMjU4IDBsLTExMS42NTQtNjRjLTEwLjk1Ni02LjI4LTEwLjk1Ni0yMi4wODMgMC0yOC4zNjR6bTguMTI2IDMzLjAxNC03OC43ODMgNDUuMTY0IDc4Ljc4MyA0NS4xNTUgNzguNzg0LTQ1LjE1NXoiLz48cGF0aCBmaWxsPSJ1cmwoI2dyYWRpby1iKSIgZD0iTTExOS44NzEgMi4xNjVhMTYuMzUgMTYuMzUgMCAwIDEgMTYuMjU4IDBsMTExLjY1NCA2NGMxMC45NTYgNi4yOCAxMC45NTYgMjIuMDgzIDAgMjguMzYzbC0xMTEuNjU0IDY0YTE2LjM1IDE2LjM1IDAgMCAxLTE2LjI1OCAwbC0xMTEuNjU0LTY0Yy0xMC45NTYtNi4yOC0xMC45NTYtMjIuMDgzIDAtMjguMzYzem04LjEyNiAzMy4wMTVMNDkuMjE0IDgwLjM0M2w3OC43ODMgNDUuMTU2IDc4Ljc4NC00NS4xNTZ6Ii8+PHBhdGggZmlsbD0idXJsKCNncmFkaW8tYykiIGQ9Im0xMjAuMTkgNjQuNzU1IDE2LjE3NCAyOC40MTItMTExLjkzIDYzLjcyMy0xNi4xNzUtMjguNDEyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMS41MjdhMS41MyAxLjUzIDAgMCAwLS43Ni4yMDNMLjc3IDcuNzMyQTEuNTMgMS41MyAwIDAgMCAwIDkuMDIxdi4wODhBMS41MyAxLjUzIDAgMCAwIC43NyAxMC40bDIuOCAxLjYtMi44IDEuNjFjLS41MTQuMjktLjc3LjgxLS43NyAxLjMzIDAgLjUxLjI1NiAxLjAzLjc3IDEuMzJsMTAuNDcgNi4wMWMuNDcuMjcgMS4wNS4yNyAxLjUyIDBsMTAuNDctNi4wMWMuNS0uMjguNzYtLjc4Ljc3LTEuMjl2LS4wN2MtLjAxLS41LS4yNy0xLjAxLS43Ny0xLjI5TDIwLjQyIDEybDIuODEtMS42QTEuNTMgMS41MyAwIDAgMCAyNCA5LjIyM1Y4LjkxYTEuNTMgMS41MyAwIDAgMC0uNzctMS4xNzhMMTIuNzYgMS43M2ExLjUzIDEuNTMgMCAwIDAtLjc2LS4yMDNtMCAzLjI5OSA3LjM5IDQuMjM1LTIuMDUgMS4xNzktNC41OC0yLjYzOGExLjUyIDEuNTIgMCAwIDAtMS41MiAwTDYuNjUyIDEwLjI0IDQuNjEzIDkuMDYxem0wIDUuODc0IDIuMjcgMS4zTDEyIDEzLjMgOS43MzQgMTJ6bS01LjM0OCAzLjA3IDQuNTg4IDIuNjJhMS41MyAxLjUzIDAgMCAwIDEuNTIgMGw0LjU4LTIuNjIgMi4wNSAxLjE3TDEyIDE5LjE3bC03LjM4Ny00LjIzeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
