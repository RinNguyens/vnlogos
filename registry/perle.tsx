// Perle logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjQgMy4xMiAyNDMuNSAyNDMuNSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJwZXJsZS1nMCIgeDE9IjI1IiB4Mj0iMjI2LjUiIHkxPSIwIiB5Mj0iMCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZkMzAzMSIvPjxzdG9wIG9mZnNldD0iLjIiIHN0b3AtY29sb3I9IiNmYzQ5NDYiLz48c3RvcCBvZmZzZXQ9Ii40IiBzdG9wLWNvbG9yPSIjZmQ0ZjMzIi8+PHN0b3Agb2Zmc2V0PSIuNiIgc3RvcC1jb2xvcj0iI2ZkNTkyNiIvPjxzdG9wIG9mZnNldD0iLjgiIHN0b3AtY29sb3I9IiNmZDYyMTciLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmZTZiMDkiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI3BlcmxlLWcwKSIgZD0iTTQuNzUgMy44OCA2LjQgNS43NWMzLjMzIDMuNjUgNC42OCA1LjIyIDcuMjIgOC4zN0M0OSA1OC4wNyA2MSAxMTQuNzIgNDYuNjggMTcwLjVjLS42IDIuMzUtMyAxMC4zLTMuNDMgMTEuMzUtLjEzLjI3LS41NyAxLjUzLTEuMDIgMi43N2ExNzUgMTc1IDAgMCAxLTI3LjQ1IDQ5LjVjLTIuNjMgMy4zMy04LjA4IDkuNjYtOS4xNiAxMC42My0uMzcuMzUtLjc5Ljg1LS45MiAxLjEzLS4xNS4yNy42My0uMzUgMS43LTEuMzhhMTgxIDE4MSAwIDAgMSAxNS4xLTEyLjQ3YzI2Ljk1LTE5LjU4IDU3LjE4LTMwLjc1IDkwLjg4LTMzLjU4IDQuODctLjQgMjEuODItLjQgMjYuNzQgMCAzNS40MSAyLjkzIDY3LjYzIDE1LjM3IDk0Ljk4IDM2LjY1YTIzMSAyMzEgMCAwIDEgMTEuNTIgOS43OGMyLjE4IDIuMDUgMi4wNiAxLjgyLS44Mi0xLjMzLTguMTItOC45LTE2Ljk3LTIwLjk4LTIyLjM1LTMwLjUyLTEzLjM1LTIzLjY1LTIwLjc1LTQ3LjU2LTIyLjk1LTczLjkxLS42LTcuMTUtLjU1LTIzLjQuMS0zMC4xMi45NS05LjkgMi45NS0yMS4yMyA1LjE4LTI5LjNsMS4yMi00LjQ1Yy45NS0zLjUzIDQuNDgtMTMuOCA1LjY1LTE2LjM3LjE4LS40My43My0xLjcxIDEuMi0yLjg4IDMuNjMtOC44OCAxMC42My0yMS44MyAxNS43Ny0yOS4yNS40My0uNjMgMS40Ni0yLjA4IDIuMjYtMy4yNWExNzAgMTcwIDAgMCAxIDE0Ljc0LTE4LjI1YzIuMjMtMi4zNSAxLjkzLTIuMjUtLjc0LjI1LTIwLjcgMTkuMjctNDguMzUgMzQuMS03Ni4zOCA0MC45NS0zNi40NyA4Ljk1LTcyLjEyIDYuNTUtMTA4LTcuMi04LjIyLTMuMTUtMjEuMjItOS43NS0yOC43NS0xNC42QTE4NCAxODQgMCAwIDEgNy4yNSA2LjAyYy0uODItLjg3LTIuOTUtMi43Mi0yLjUtMi4xNG0xMjYuMTMgODQuODlhMzUuMyAzNS4zIDAgMCAxIDI4LjY3IDMxLjY1YzEuNjggMTguMDEtMTEuMDggMzQuNi0yOS4wNSAzNy44NS0yLjM4LjQ1LTkuNzcuNDUtMTIuMTIuMDMtMTguMDgtMy4yOC0zMC43My0xOS43LTI5LjE1LTM3LjggMS44NS0yMC44NSAyMS4zLTM1LjY4IDQxLjY1LTMxLjczIi8+PC9zdmc+Cg==";

export type PerleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Perle, brand colour #FC4A42. */
export function PerleLogo({ size = 48, alt = "Perle", style, ...props }: PerleLogoProps) {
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

export default PerleLogo;
