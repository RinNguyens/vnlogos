// StyleX logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwNSI+PHRpdGxlPnN0eWxleDwvdGl0bGU+PHBhdGggZmlsbD0iIzViZDNmMyIgZD0iTTIwOC42MTkgMTU5LjExNmMxLjY3MyAzLjkyIDkuMTQ2IDE5LjQ4MyAxMC42ODIgMjMuMzAxLTkuMzQ3IDE1LjQ5NC0xMS41NCAxOS41MTUtMzEuMDc3IDQ0LjA3NUMxMDguNzEgMzA4LjgyNCA0Ny4zNjMgMzIyLjEyOCA5Ljc3IDI4My42NjVRNC4yNiAyNzcuNzc5IDAgMjY4LjM2cTEuMiAyLjE2IDMuMTcgNC43NjFsLjQ3NS42MThxLjEyMS4xNTcuMjQ1LjMxNGwuNTA3LjYzNy41MjguNjQ4LjU0OS42Ni41Ny42NzMuNTkyLjY4NS42MTMuNjk3LjYzNS43MDkuNjU2LjcyMS4zMzYuMzY2LjY4OC43NC4zNTIuMzc0LjcyLjc1OC4zNjcuMzgzYzQ2LjQzOCA0Mi4wNCA5Mi43NiA1Ljk3MyAxNTUuNjUzLTYzLjcxNXExNC4yMzktMTYuNTYgNDEuOTYzLTU5LjI3M20yNC4yODYtMTMzLjAxYzI5LjQzIDI1LjI5NiAyOS40MyA2NC41NDggNy4zNTMgMTIwLjYwOS0xLjY5Mi00LjEyMi05LjE0NC0yMC42LTExLjAxMy0yNC44MjIgMTcuMzgtNDcuNjEzIDE3Ljc4My03MC4yNDgtNy4yMTItOTIuODItMTQuMzgtMTIuOTg2LTI0LjU5LTEzLjUyLTQ0LjAzMi0xMC4zNThsLTEuMjczLjIxMnEtLjMyLjA1My0uNjQuMTFsLTEuMjg3LjIzLTEuMjk4LjIzOC0uNjUzLjEyNC0xNS4zMyAzLjAzNnYtLjAyOGwuMzM5LS4xMjNjMzAuNzY0LTExLjIwOCA1Ny4xODMtMTIuMTAzIDc1LjA0NiAzLjU5MyIvPjxwYXRoIGZpbGw9IiNkNTczZGUiIGQ9Ik0yMTMuNDkgMTA3LjMxOGM0Ni42NTcgODcuOTggNDkuNjAxIDEzNS41ODYgMzQuMDYgMTY4Ljg5LTUuNTk4IDEyLTE5LjU2IDIwLjI5NC0yNS41NjYgMjMuNTItMTUuMDc0IDguMDk1LTQ2LjI4NSA0LjA2NC03NC4xODUtNC4xMWwtNC4xODItMS43ODFjMTQuMDIgNC41MDkgNDQuNDg4IDEwLjQgNjAuOTE0IDUuODkgNTMuOTQ2LTE0LjgwOCA0Ny41MjgtNzguOTM5LTYuNjkzLTE3OS42NTVTODQuMjkzLTguMjczIDM3LjUzIDEwLjcxN2MtNC40OSAxLjgyMy04LjQwNSA0LjMxNC0xMS43NzMgNy40bC4zNi0uMzgzLjcyMy0uNzYuMzYyLS4zNzMuNzI3LS43MzdjNS4yMTUtNS4yMzIgMTAuNjIzLTkuMzE2IDE2LjE5Ni0xMS4xOTZDODYuNDEzLTkuNTk1IDE1OS4wMSA0LjU4NCAyMTMuNDkgMTA3LjMxOCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwNSI+PHRpdGxlPnN0eWxleDwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjA4LjYxOSAxNTkuMTE2YzEuNjczIDMuOTIgOS4xNDYgMTkuNDgzIDEwLjY4MiAyMy4zMDEtOS4zNDcgMTUuNDk0LTExLjU0IDE5LjUxNS0zMS4wNzcgNDQuMDc1QzEwOC43MSAzMDguODI0IDQ3LjM2MyAzMjIuMTI4IDkuNzcgMjgzLjY2NVE0LjI2IDI3Ny43NzkgMCAyNjguMzZxMS4yIDIuMTYgMy4xNyA0Ljc2MWwuNDc1LjYxOHEuMTIxLjE1Ny4yNDUuMzE0bC41MDcuNjM3LjUyOC42NDguNTQ5LjY2LjU3LjY3My41OTIuNjg1LjYxMy42OTcuNjM1LjcwOS42NTYuNzIxLjMzNi4zNjYuNjg4Ljc0LjM1Mi4zNzQuNzIuNzU4LjM2Ny4zODNjNDYuNDM4IDQyLjA0IDkyLjc2IDUuOTczIDE1NS42NTMtNjMuNzE1cTE0LjIzOS0xNi41NiA0MS45NjMtNTkuMjczbTI0LjI4Ni0xMzMuMDFjMjkuNDMgMjUuMjk2IDI5LjQzIDY0LjU0OCA3LjM1MyAxMjAuNjA5LTEuNjkyLTQuMTIyLTkuMTQ0LTIwLjYtMTEuMDEzLTI0LjgyMiAxNy4zOC00Ny42MTMgMTcuNzgzLTcwLjI0OC03LjIxMi05Mi44Mi0xNC4zOC0xMi45ODYtMjQuNTktMTMuNTItNDQuMDMyLTEwLjM1OGwtMS4yNzMuMjEycS0uMzIuMDUzLS42NC4xMWwtMS4yODcuMjMtMS4yOTguMjM4LS42NTMuMTI0LTE1LjMzIDMuMDM2di0uMDI4bC4zMzktLjEyM2MzMC43NjQtMTEuMjA4IDU3LjE4My0xMi4xMDMgNzUuMDQ2IDMuNTkzIi8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjEzLjQ5IDEwNy4zMThjNDYuNjU3IDg3Ljk4IDQ5LjYwMSAxMzUuNTg2IDM0LjA2IDE2OC44OS01LjU5OCAxMi0xOS41NiAyMC4yOTQtMjUuNTY2IDIzLjUyLTE1LjA3NCA4LjA5NS00Ni4yODUgNC4wNjQtNzQuMTg1LTQuMTFsLTQuMTgyLTEuNzgxYzE0LjAyIDQuNTA5IDQ0LjQ4OCAxMC40IDYwLjkxNCA1Ljg5IDUzLjk0Ni0xNC44MDggNDcuNTI4LTc4LjkzOS02LjY5My0xNzkuNjU1Uzg0LjI5My04LjI3MyAzNy41MyAxMC43MTdjLTQuNDkgMS44MjMtOC40MDUgNC4zMTQtMTEuNzczIDcuNGwuMzYtLjM4My43MjMtLjc2LjM2Mi0uMzczLjcyNy0uNzM3YzUuMjE1LTUuMjMyIDEwLjYyMy05LjMxNiAxNi4xOTYtMTEuMTk2Qzg2LjQxMy05LjU5NSAxNTkuMDEgNC41ODQgMjEzLjQ5IDEwNy4zMTgiLz48L3N2Zz4K\") center / contain no-repeat";

export type StylexLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** StyleX, brand colour #5BD3F3. */
export function StylexLogo({ size = 48, variant = "icon", color = "currentColor", alt = "StyleX", style, ...props }: StylexLogoProps) {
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

export default StylexLogo;
