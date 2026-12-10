// Qdrant logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NiI+PHRpdGxlPnFkcmFudDwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJxZHJhbnQtYSIgeDE9IjgxLjU2MiUiIHgyPSItMTguMDg2JSIgeTE9IjQ0Ljg0MiUiIHkyPSI0NC44NDIlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmYzMzY0Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjYzkxNTQwIiBzdG9wLW9wYWNpdHk9IjAiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSIjMjQzODZjIiBkPSJtMjAxLjMxNyAyNzEuNzIyLTUuODk0LTE2Mi41MS0xMC42NzUtNDIuODQ0TDI1NiA3My45MTF2MTk2LjU4MmwtNDMuNTI1IDI1LjEyeiIvPjxwYXRoIGZpbGw9IiM3NTg5YmUiIGQ9Ik0yNTUuOTk1IDczLjkgMjEyLjQ3IDk5LjAzN2wtODkuODItMTkuNzAyTDE3LjUxNiAxMjIuMTQgMCA3My45bDYzLjk4OC0zNi45NUwxMjcuOTk2IDBsNjMuOTkgMzYuOTV6Ii8+PHBhdGggZmlsbD0iI2IyYmZlOCIgZD0ibS4wMDMgNzMuOSA0My41MjUgMjUuMTM3IDI1LjIzMSA3NS4wMzcgODUuMTkgNjguMTYyLTI1Ljk0OCA1My4zNjMtNjQuMDA4LTM2Ljk1Mi02My45OS0zNi45NXYtMTQ3LjgiLz48cGF0aCBmaWxsPSIjMjQzODZjIiBkPSJNMTU2Ljg1NyAyMDIuODA3IDEyOCAyNDUuMzQ3djUwLjI1Nmw0MC45NDYtMjMuNjI1IDIxLjA5Ny0zMS41MDMiLz48cGF0aCBmaWxsPSIjNzU4OWJlIiBkPSJtMTI4LjAxOSAxOTUuMTA3LTQwLjk2My03MC45MjIgOC44MjMtMjMuNTA3IDMzLjU0Mi0xNi4yNjIgMzkuNTI1IDM5Ljc3eiIvPjxwYXRoIGZpbGw9IiNiMmJmZTgiIGQ9Ik04Ny4wNTYgMTI0LjE3OSAxMjggMTQ3LjgwNHY0Ny4yODhsLTM3Ljg3IDEuNjI5LTIyLjkwNi0yOS4yNXoiLz48cGF0aCBmaWxsPSIjMjQzODZjIiBkPSJtMTI4LjAwMSAxNDcuOCA0MC45NDYtMjMuNjIzIDI3Ljg2NiA0Ni40LTMzLjcyMiAyNy44NjItMzUuMDktMy4zNXoiLz48cGF0aCBmaWxsPSIjZGMyNDRjIiBkPSJtMTY4Ljk0NyAyNzEuOTc1IDQzLjUyNSAyMy42MjZWOTkuMDRsLTQyLjI0NS0yNC4zOEwxMjggNTAuMjc2IDg1Ljc1NiA3NC42NTggNDMuNTMgOTkuMDR2OTcuNTQybDQyLjIyNiAyNC4zODEgNDIuMjQ1IDI0LjM4MyA0MC45NDYtMjMuNjQ2em0wLTEwMC41MzFMMTI4IDE5NS4wODhsLTQwLjk0NS0yMy42NDR2LTQ3LjI2OUwxMjggMTAwLjUzMWw0MC45NDYgMjMuNjQ0eiIvPjxwYXRoIGZpbGw9InVybCgjcWRyYW50LWEpIiBkPSJNMTI4LjAxOSAyNDUuMzYzdi01MC4yNjRsLTQwLjczMy0yMy40NDJ2NTAuMTh6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NiI+PHRpdGxlPnFkcmFudDwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJxZHJhbnQtYSIgeDE9IjgxLjU2MiUiIHgyPSItMTguMDg2JSIgeTE9IjQ0Ljg0MiUiIHkyPSI0NC44NDIlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmYzMzY0Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjYzkxNTQwIiBzdG9wLW9wYWNpdHk9IjAiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSIjM2I1Y2IxIiBkPSJtMjAxLjMxNyAyNzEuNzIyLTUuODk0LTE2Mi41MS0xMC42NzUtNDIuODQ0TDI1NiA3My45MTF2MTk2LjU4MmwtNDMuNTI1IDI1LjEyeiIvPjxwYXRoIGZpbGw9IiM3NTg5YmUiIGQ9Ik0yNTUuOTk1IDczLjkgMjEyLjQ3IDk5LjAzN2wtODkuODItMTkuNzAyTDE3LjUxNiAxMjIuMTQgMCA3My45bDYzLjk4OC0zNi45NUwxMjcuOTk2IDBsNjMuOTkgMzYuOTV6Ii8+PHBhdGggZmlsbD0iI2IyYmZlOCIgZD0ibS4wMDMgNzMuOSA0My41MjUgMjUuMTM3IDI1LjIzMSA3NS4wMzcgODUuMTkgNjguMTYyLTI1Ljk0OCA1My4zNjMtNjQuMDA4LTM2Ljk1Mi02My45OS0zNi45NXYtMTQ3LjgiLz48cGF0aCBmaWxsPSIjM2I1Y2IxIiBkPSJNMTU2Ljg1NyAyMDIuODA3IDEyOCAyNDUuMzQ3djUwLjI1Nmw0MC45NDYtMjMuNjI1IDIxLjA5Ny0zMS41MDMiLz48cGF0aCBmaWxsPSIjNzU4OWJlIiBkPSJtMTI4LjAxOSAxOTUuMTA3LTQwLjk2My03MC45MjIgOC44MjMtMjMuNTA3IDMzLjU0Mi0xNi4yNjIgMzkuNTI1IDM5Ljc3eiIvPjxwYXRoIGZpbGw9IiNiMmJmZTgiIGQ9Ik04Ny4wNTYgMTI0LjE3OSAxMjggMTQ3LjgwNHY0Ny4yODhsLTM3Ljg3IDEuNjI5LTIyLjkwNi0yOS4yNXoiLz48cGF0aCBmaWxsPSIjM2I1Y2IxIiBkPSJtMTI4LjAwMSAxNDcuOCA0MC45NDYtMjMuNjIzIDI3Ljg2NiA0Ni40LTMzLjcyMiAyNy44NjItMzUuMDktMy4zNXoiLz48cGF0aCBmaWxsPSIjZGMyNDRjIiBkPSJtMTY4Ljk0NyAyNzEuOTc1IDQzLjUyNSAyMy42MjZWOTkuMDRsLTQyLjI0NS0yNC4zOEwxMjggNTAuMjc2IDg1Ljc1NiA3NC42NTggNDMuNTMgOTkuMDR2OTcuNTQybDQyLjIyNiAyNC4zODEgNDIuMjQ1IDI0LjM4MyA0MC45NDYtMjMuNjQ2em0wLTEwMC41MzFMMTI4IDE5NS4wODhsLTQwLjk0NS0yMy42NDR2LTQ3LjI2OUwxMjggMTAwLjUzMWw0MC45NDYgMjMuNjQ0eiIvPjxwYXRoIGZpbGw9InVybCgjcWRyYW50LWEpIiBkPSJNMTI4LjAxOSAyNDUuMzYzdi01MC4yNjRsLTQwLjczMy0yMy40NDJ2NTAuMTh6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTIgMTYuNSAzLjg5Ny0yLjI1di00LjVMMTIgNy41IDguMTAzIDkuNzV2NC41ek0xLjYwNyAxOCAxMiAyNGwzLjg5Ny0yLjI1di00LjVMMTIgMTkuNWwtNi40OTUtMy43NXYtNy41TDEyIDQuNWw2LjQ5NSAzLjc1djE1TDIyLjM5MyAyMVY2TDEyIDAgMS42MDcgNloiLz48L3N2Zz4K\") center / contain no-repeat";

export type QdrantLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Qdrant, brand colour #DC244C. */
export function QdrantLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Qdrant", style, ...props }: QdrantLogoProps) {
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

export default QdrantLogo;
