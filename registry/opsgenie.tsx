// Opsgenie logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwNSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJvcHNnZW5pZS1hIiB4MT0iNTAlIiB4Mj0iNTAlIiB5MT0iMTYuNjIlIiB5Mj0iMTE5LjI4MyUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyNjg0ZmYiLz48c3RvcCBvZmZzZXQ9IjgyJSIgc3RvcC1jb2xvcj0iIzAwNTJjYyIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJvcHNnZW5pZS1iIiB4MT0iNDEuMTglIiB4Mj0iNjcuNzE0JSIgeTE9IjMxLjE2JSIgeTI9Ijc4LjY3OCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyNjg0ZmYiLz48c3RvcCBvZmZzZXQ9IjYyJSIgc3RvcC1jb2xvcj0iIzAwNTJjYyIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNy45OTYiIGN5PSI3Ni4wNTgiIHI9Ijc2LjA1OCIgZmlsbD0idXJsKCNvcHNnZW5pZS1hKSIvPjxwYXRoIGZpbGw9InVybCgjb3BzZ2VuaWUtYikiIGQ9Ik0xMjEuNTE2IDMwMi45NTNBMzY2LjkgMzY2LjkgMCAwIDEgMS4wNzYgMTc3LjA1NmE4LjUyNyA4LjUyNyAwIDAgMSAzLjcxLTExLjgxbDU3LjU5Ny0yOC4yNjVhOC41MjcgOC41MjcgMCAwIDEgMTEuMTI4IDMuNDEgMjg0Ljc1IDI4NC43NSAwIDAgMCAxMjMuNjM2IDExMS45MTMgMzY4LjggMzY4LjggMCAwIDEtNjIuNjcgNTAuNjQ5IDEyLjI0IDEyLjI0IDAgMCAxLTEyLjk2MSAwIi8+PHBhdGggZmlsbD0iIzI2ODRmZiIgZD0iTTEzNC40NzYgMzAyLjk1M2EzNjYuNjUgMzY2LjY1IDAgMCAwIDEyMC40NC0xMjUuODk3IDguNTI3IDguNTI3IDAgMCAwLTMuNjY3LTExLjgxbC01Ny42NC0yOC4yNjVhOC41MjcgOC41MjcgMCAwIDAtMTEuMTI3IDMuNDFBMjg0LjYgMjg0LjYgMCAwIDEgNTguODQ1IDI1Mi4zMDVhMzY2LjcgMzY2LjcgMCAwIDAgNjIuNjcgNTAuNjQ5IDEyLjI0IDEyLjI0IDAgMCAwIDEyLjk2MSAwIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwNSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJvcHNnZW5pZS1hIiB4MT0iNTAlIiB4Mj0iNTAlIiB5MT0iMTYuNjIlIiB5Mj0iMTE5LjI4MyUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyNjg0ZmYiLz48c3RvcCBvZmZzZXQ9IjgyJSIgc3RvcC1jb2xvcj0iIzAwNThkYiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJvcHNnZW5pZS1iIiB4MT0iNDEuMTglIiB4Mj0iNjcuNzE0JSIgeTE9IjMxLjE2JSIgeTI9Ijc4LjY3OCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyNjg0ZmYiLz48c3RvcCBvZmZzZXQ9IjYyJSIgc3RvcC1jb2xvcj0iIzAwNThkYiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNy45OTYiIGN5PSI3Ni4wNTgiIHI9Ijc2LjA1OCIgZmlsbD0idXJsKCNvcHNnZW5pZS1hKSIvPjxwYXRoIGZpbGw9InVybCgjb3BzZ2VuaWUtYikiIGQ9Ik0xMjEuNTE2IDMwMi45NTNBMzY2LjkgMzY2LjkgMCAwIDEgMS4wNzYgMTc3LjA1NmE4LjUyNyA4LjUyNyAwIDAgMSAzLjcxLTExLjgxbDU3LjU5Ny0yOC4yNjVhOC41MjcgOC41MjcgMCAwIDEgMTEuMTI4IDMuNDEgMjg0Ljc1IDI4NC43NSAwIDAgMCAxMjMuNjM2IDExMS45MTMgMzY4LjggMzY4LjggMCAwIDEtNjIuNjcgNTAuNjQ5IDEyLjI0IDEyLjI0IDAgMCAxLTEyLjk2MSAwIi8+PHBhdGggZmlsbD0iIzI2ODRmZiIgZD0iTTEzNC40NzYgMzAyLjk1M2EzNjYuNjUgMzY2LjY1IDAgMCAwIDEyMC40NC0xMjUuODk3IDguNTI3IDguNTI3IDAgMCAwLTMuNjY3LTExLjgxbC01Ny42NC0yOC4yNjVhOC41MjcgOC41MjcgMCAwIDAtMTEuMTI3IDMuNDFBMjg0LjYgMjg0LjYgMCAwIDEgNTguODQ1IDI1Mi4zMDVhMzY2LjcgMzY2LjcgMCAwIDAgNjIuNjcgNTAuNjQ5IDEyLjI0IDEyLjI0IDAgMCAwIDEyLjk2MSAwIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDAyIDBhNS45ODggNS45ODggMCAxIDEgMCAxMS45NzUgNS45ODggNS45ODggMCAwIDEgMC0xMS45NzVtOS43MjMgMTMuMDI2aC0uMDNsLTQuNTI3LTIuMjQyYS42Ny42NyAwIDAgMC0uODc2LjI2OCAyMi40IDIyLjQgMCAwIDEtNC4zMDYgNS4yMTcgMjIuNCAyMi40IDAgMCAxLTQuMjg2LTUuMi42Ny42NyAwIDAgMC0uODc2LS4yNjlsLTQuNTM1IDIuMjI2aC0uMDNhLjY3LjY3IDAgMCAwLS4yNDguOTAyIDI5IDI5IDAgMCAwIDQuNTUgNS45MzNsLS4wMDIuMDAxcS4wMzcuMDM3LjA3NS4wNzIuNTAyLjUwNCAxLjAyNy45ODEuMTIzLjExLjI0Ny4yMTdjLjMxNS4yNzguNjMyLjU1NS45Ni44Mi4xNDQuMTE3LjI5NS4yMjcuNDQxLjM0MS4yNzcuMjE2LjU1Mi40MzQuODM3LjYzOXEuNjYuNDc4IDEuMzQ2LjkxN2EuOTYuOTYgMCAwIDAgMS4wMDcuMDE3IDI5IDI5IDAgMCAwIDEuNDI4LS45OGwuMi0uMTUzcS41MzgtLjM5NyAxLjA2LS44MmMuMjM0LS4xOS40Ni0uMzkuNjg4LS41ODguMTctLjE0Ny4zNC0uMjkxLjUwNi0uNDQyLjI5NS0uMjY4LjU4LS41NDUuODY0LS44MjUuMDYxLS4wNi4xMjctLjExOC4xODgtLjE3OWwtLjAwNC0uMDAyYTI5IDI5IDAgMCAwIDQuNTY1LTUuOTQ5LjY3LjY3IDAgMCAwLS4yNjktLjkwMiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type OpsgenieLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Opsgenie, brand colour #172B4D. */
export function OpsgenieLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Opsgenie", style, ...props }: OpsgenieLogoProps) {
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

export default OpsgenieLogo;
