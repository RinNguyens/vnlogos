// Insomnia logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJpbnNvbW5pYS1hIiB4MT0iNTAlIiB4Mj0iNTAlIiB5MT0iMTAwJSIgeTI9IjAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjNzQwMGUxIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjNDAwMGJmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyOCAyNDkuNDkxYzY3LjA5OCAwIDEyMS40OTItNTQuMzkzIDEyMS40OTItMTIxLjQ5MVMxOTUuMDk4IDYuNTA4IDEyOCA2LjUwOCA2LjUwOSA2MC45MDIgNi41MDkgMTI4IDYwLjkwMiAyNDkuNDkxIDEyOCAyNDkuNDkxIi8+PHBhdGggZmlsbD0iIzQwMDBiZiIgZD0iTTEyOCAwQzU3LjMwOCAwIDAgNTcuMzA4IDAgMTI4czU3LjMwOCAxMjggMTI4IDEyOCAxMjgtNTcuMzA3IDEyOC0xMjhDMjU2IDU3LjMwOCAxOTguNjkzIDAgMTI4IDBtMCAxMy4wMTdjNjMuNTAzIDAgMTE0Ljk4MyA1MS40OCAxMTQuOTgzIDExNC45ODNTMTkxLjUwMyAyNDIuOTgzIDEyOCAyNDIuOTgzIDEzLjAxNyAxOTEuNTAzIDEzLjAxNyAxMjggNjQuNDk3IDEzLjAxNyAxMjggMTMuMDE3Ii8+PHBhdGggZmlsbD0idXJsKCNpbnNvbW5pYS1hKSIgZD0iTTEyOS40NDYgMzYuODgxYzUwLjMyNCAwIDkxLjExOSA0MC43OTYgOTEuMTE5IDkxLjExOXMtNDAuNzk1IDkxLjExOC05MS4xMiA5MS4xMThjLTUwLjMyMyAwLTkxLjExOC00MC43OTUtOTEuMTE4LTkxLjExOCAwLTEyLjI5OCAyLjQzNy0yNC4wMjggNi44NTQtMzQuNzMzIDYuNDQ5IDguNzgzIDE2Ljg1IDE0LjQ4NCAyOC41ODEgMTQuNDg0IDE5LjU3IDAgMzUuNDM1LTE1Ljg2NSAzNS40MzUtMzUuNDM1IDAtMTEuNzMyLTUuNzAxLTIyLjEzMi0xNC40ODQtMjguNTgxIDEwLjcwNS00LjQxNyAyMi40MzQtNi44NTQgMzQuNzMzLTYuODU0Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJpbnNvbW5pYS1hIiB4MT0iNTAlIiB4Mj0iNTAlIiB5MT0iMTAwJSIgeTI9IjAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjODQwMWZmIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjNjgxY2ZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyOCAyNDkuNDkxYzY3LjA5OCAwIDEyMS40OTItNTQuMzkzIDEyMS40OTItMTIxLjQ5MVMxOTUuMDk4IDYuNTA4IDEyOCA2LjUwOCA2LjUwOSA2MC45MDIgNi41MDkgMTI4IDYwLjkwMiAyNDkuNDkxIDEyOCAyNDkuNDkxIi8+PHBhdGggZmlsbD0iIzY4MWNmZiIgZD0iTTEyOCAwQzU3LjMwOCAwIDAgNTcuMzA4IDAgMTI4czU3LjMwOCAxMjggMTI4IDEyOCAxMjgtNTcuMzA3IDEyOC0xMjhDMjU2IDU3LjMwOCAxOTguNjkzIDAgMTI4IDBtMCAxMy4wMTdjNjMuNTAzIDAgMTE0Ljk4MyA1MS40OCAxMTQuOTgzIDExNC45ODNTMTkxLjUwMyAyNDIuOTgzIDEyOCAyNDIuOTgzIDEzLjAxNyAxOTEuNTAzIDEzLjAxNyAxMjggNjQuNDk3IDEzLjAxNyAxMjggMTMuMDE3Ii8+PHBhdGggZmlsbD0idXJsKCNpbnNvbW5pYS1hKSIgZD0iTTEyOS40NDYgMzYuODgxYzUwLjMyNCAwIDkxLjExOSA0MC43OTYgOTEuMTE5IDkxLjExOXMtNDAuNzk1IDkxLjExOC05MS4xMiA5MS4xMThjLTUwLjMyMyAwLTkxLjExOC00MC43OTUtOTEuMTE4LTkxLjExOCAwLTEyLjI5OCAyLjQzNy0yNC4wMjggNi44NTQtMzQuNzMzIDYuNDQ5IDguNzgzIDE2Ljg1IDE0LjQ4NCAyOC41ODEgMTQuNDg0IDE5LjU3IDAgMzUuNDM1LTE1Ljg2NSAzNS40MzUtMzUuNDM1IDAtMTEuNzMyLTUuNzAxLTIyLjEzMi0xNC40ODQtMjguNTgxIDEwLjcwNS00LjQxNyAyMi40MzQtNi44NTQgMzQuNzMzLTYuODU0Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMTM2IDMuNDU4YTguNTQyIDguNTQyIDAgMSAxLTcuOSA1LjI4NkEzLjMyMiAzLjMyMiAwIDEgMCA4Ljg4IDQuMWE4LjUgOC41IDAgMCAxIDMuMjU2LS42NDJNMTIgMEM1LjM3MyAwIDAgNS4zNzMgMCAxMnM1LjM3MyAxMiAxMiAxMiAxMi01LjM3MyAxMi0xMlMxOC42MjcgMCAxMiAwbTAgMS4yMmM1Ljk1MyAwIDEwLjc4IDQuODI3IDEwLjc4IDEwLjc4UzE3Ljk1MyAyMi43OCAxMiAyMi43OCAxLjIyIDE3Ljk1MyAxLjIyIDEyIDYuMDQ3IDEuMjIgMTIgMS4yMiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type InsomniaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Insomnia, brand colour #4000BF. */
export function InsomniaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Insomnia", style, ...props }: InsomniaLogoProps) {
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

export default InsomniaLogo;
