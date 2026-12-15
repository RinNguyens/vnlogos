// Meta logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE3MSI+PHRpdGxlPk1ldGE8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0ibWV0YS1hIiB4MT0iMTMuODglIiB4Mj0iODkuMTQlIiB5MT0iNTUuOTMlIiB5Mj0iNTguNjklIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMDA2NGUxIi8+PHN0b3Agb2Zmc2V0PSI0MCUiIHN0b3AtY29sb3I9IiMwMDY0ZTEiLz48c3RvcCBvZmZzZXQ9IjgzJSIgc3RvcC1jb2xvcj0iIzAwNzNlZSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzAwODJmYiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJtZXRhLWIiIHgxPSI1NC4zMSUiIHgyPSI1NC4zMSUiIHkxPSI4Mi43OCUiIHkyPSIzOS4zMSUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMwMDgyZmIiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMwMDY0ZTAiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSIjMDA4MWZiIiBkPSJNMjcuNjUgMTEyLjE0YzAgOS43NyAyLjE1IDE3LjI4IDQuOTUgMjEuODIgMy42OCA1Ljk0IDkuMTYgOC40NiAxNC43NSA4LjQ2IDcuMjEgMCAxMy44MS0xLjc5IDI2LjUyLTE5LjM3IDEwLjE5LTE0LjEgMjIuMTktMzMuODcgMzAuMjYtNDYuMjdsMTMuNjgtMjEuMDFjOS41LTE0LjYgMjAuNDktMzAuODIgMzMuMS00MS44MUMxNjEuMiA0Ljk4IDE3Mi4zIDAgMTgzLjQ3IDBjMTguNzYgMCAzNi42MyAxMC44NyA1MC4zIDMxLjI2QzI0OC43NCA1My41OCAyNTYgODEuNyAyNTYgMTEwLjczYzAgMTcuMjUtMy40IDI5LjkzLTkuMTkgMzkuOTQtNS41OSA5LjctMTYuNDkgMTkuMzctMzQuODIgMTkuMzd2LTI3LjYyYzE1LjcgMCAxOS42Mi0xNC40MiAxOS42Mi0zMC45MiAwLTIzLjUyLTUuNDktNDkuNjMtMTcuNTctNjguMjgtOC41Ny0xMy4yMy0xOS42OC0yMS4zMS0zMS45LTIxLjMxLTEzLjIyIDAtMjMuODYgOS45Ny0zNS44MiAyNy43NS02LjM1IDkuNDQtMTIuODggMjAuOTYtMjAuMiAzMy45NGwtOC4wNyAxNC4zYy0xNi4yIDI4LjcyLTIwLjMxIDM1LjI2LTI4LjQxIDQ2LjA2LTE0LjIgMTguOTEtMjYuMzMgMjYuMDgtNDIuMjkgMjYuMDgtMTguOTMgMC0zMC45LTguMi0zOC4zMi0yMC41NkMyLjk3IDEzOS40MSAwIDEyNi4yIDAgMTExLjE1eiIvPjxwYXRoIGZpbGw9InVybCgjbWV0YS1hKSIgZD0iTTIxLjggMzMuMkMzNC40OCAxMy42OCA1Mi43NyAwIDczLjc2IDAgODUuOSAwIDk3Ljk5IDMuNiAxMTAuNiAxMy45YzEzLjggMTEuMjYgMjguNSAyOS44IDQ2Ljg1IDYwLjM3bDYuNTggMTAuOTZjMTUuODggMjYuNDYgMjQuOTIgNDAuMDcgMzAuMiA0Ni41IDYuOCA4LjI0IDExLjU3IDEwLjcgMTcuNzUgMTAuNyAxNS43IDAgMTkuNjItMTQuNDMgMTkuNjItMzAuOTRsMjQuMzktLjc2YzAgMTcuMjUtMy40IDI5LjkzLTkuMTkgMzkuOTQtNS41OSA5LjctMTYuNDkgMTkuMzctMzQuODIgMTkuMzctMTEuMzkgMC0yMS40OS0yLjQ4LTMyLjY1LTEzLTguNTgtOC4xLTE4LjYxLTIyLjQ1LTI2LjMzLTM1LjM2bC0yMi45Ni0zOC4zNWMtMTEuNTItMTkuMjUtMjIuMDktMzMuNi0yOC4yLTQwLjFDOTUuMjcgMzYuMjQgODYuOCAyNy44IDczLjMgMjcuOGMtMTAuOTIgMC0yMC4yIDcuNjctMjcuOTYgMTkuNHoiLz48cGF0aCBmaWxsPSJ1cmwoI21ldGEtYikiIGQ9Ik03My4zMSAyNy44Yy0xMC45MiAwLTIwLjIgNy42Ny0yNy45NiAxOS40LTEwLjk4IDE2LjU2LTE3LjcgNDEuMjQtMTcuNyA2NC45NCAwIDkuNzcgMi4xNSAxNy4yOCA0Ljk1IDIxLjgyTDkuMDMgMTQ5LjQ4QzIuOTcgMTM5LjQxIDAgMTI2LjIgMCAxMTEuMTUgMCA4My43NyA3LjUxIDU1LjI0IDIxLjggMzMuMiAzNC40OCAxMy42NyA1Mi43NyAwIDczLjc2IDB6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNi45MiA0LjAzYy0xLjk3IDAtMy42OSAxLjI4LTQuODggMy4xMUExMy43IDEzLjcgMCAwIDAgMCAxNC40NHEwIDEuMDguMjEgMS45OGE3IDcgMCAwIDAgLjI3Ljg2IDUgNSAwIDAgMCAuMzcuNzYgMy45IDMuOSAwIDAgMCAzLjU5IDEuOTNjMS41IDAgMi42My0uNjcgMy45Ni0yLjQ0YTM0IDM0IDAgMCAwIDIuNjctNC4zMmwuNzUtMS4zNC4xOS0uMzMuMTguMyAyLjE1IDMuNmExNyAxNyAwIDAgMCAyLjQ3IDMuMzFjMS4wNS45OSAyIDEuMjIgMy4wNiAxLjIyYTMuNyAzLjcgMCAwIDAgMi40Ni0uODQgNCA0IDAgMCAwIC44LS45N2MuNTUtLjk0Ljg3LTIuMTMuODctMy43NSAwLTIuNzItLjY4LTUuMzYtMi4wOC03LjQ1LTEuMjktMS45MS0yLjk2LTIuOTMtNC43Mi0yLjkzYTQuNyA0LjcgMCAwIDAtMy4wNSAxLjMgMTMgMTMgMCAwIDAtMS44MiAyLjA2IDEzIDEzIDAgMCAwLTEuOTYtMi4wNiA1LjMgNS4zIDAgMCAwLTMuNDYtMS4zem0xMC4xNiAyLjA1YzEuMTQgMCAyLjE4Ljc2IDIuOTkgMiAxLjEzIDEuNzUgMS42NCA0LjIgMS42NCA2LjQgMCAxLjU1LS4zNiAyLjktMS44NCAyLjktLjU4IDAtMS4wMi0uMjMtMS42Ni0xLS41LS42LTEuMzQtMS44OC0yLjgzLTQuMzZsLS42Mi0xLjAzYTQ1IDQ1IDAgMCAwLTEuMjUtMS45OGwuMi0uMzNjMS4xMy0xLjY2IDIuMTMtMi42IDMuMzctMi42bS0xMC4yLjU2YzEuMjYgMCAyLjA1Ljc5IDIuNjcgMS40NC4zLjMzLjc0Ljg3IDEuMjMgMS41OGwtMS4wMiAxLjU3Yy0uNzUgMS4xNi0xLjg4IDMuMDEtMi44MyA0LjM0LTEuMiAxLjY0LTEuODEgMS44MS0yLjQ5IDEuODEtLjUyIDAtMS4wNC0uMjMtMS4zOC0uOGE0IDQgMCAwIDEtLjQ3LTIuMDRjMC0yLjIyLjYzLTQuNTMgMS42Ni02LjA5LjQ2LS42OC45Ny0xLjIyIDEuNTQtMS41M2EyIDIgMCAwIDEgMS4wOC0uMjgiLz48L3N2Zz4K\") center / contain no-repeat";

export type MetaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Meta, brand colour #0467DF. */
export function MetaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Meta", style, ...props }: MetaLogoProps) {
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

export default MetaLogo;
