// Ant Design logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48dGl0bGU+R3JvdXA8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYW50LWRlc2lnbi1hIiB4MT0iNjIuMSUiIHgyPSIxMDguMiUiIHkxPSIwJSIgeTI9IjM3Ljg2JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzQyODVlYiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzJlYzdmZiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJhbnQtZGVzaWduLWIiIHgxPSI2OS42NCUiIHgyPSI1NC4wNCUiIHkxPSIwJSIgeTI9IjEwOC40NiUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyOWNkZmYiLz48c3RvcCBvZmZzZXQ9IjM3Ljg2JSIgc3RvcC1jb2xvcj0iIzE0OGVmZiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzBhNjBmZiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJhbnQtZGVzaWduLWMiIHgxPSI2OS42OSUiIHgyPSIxNi43MiUiIHkxPSItMTIuOTclIiB5Mj0iMTE3LjM5JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZhODE2ZSIvPjxzdG9wIG9mZnNldD0iNDEuNDclIiBzdG9wLWNvbG9yPSIjZjc0YTVjIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZjUxZDJjIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImFudC1kZXNpZ24tZCIgeDE9IjY4LjEzJSIgeDI9IjMwLjQ0JSIgeTE9Ii0zNS42OSUiIHkyPSIxMTQuOTQlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmE4ZTdkIi8+PHN0b3Agb2Zmc2V0PSI1MS4yNiUiIHN0b3AtY29sb3I9IiNmNzRhNWMiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmNTFkMmMiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48ZyBmaWxsPSJub25lIj48cGF0aCBmaWxsPSJ1cmwoI2FudC1kZXNpZ24tYSkiIGQ9Ik0xMTYuODUgNC41NSA0LjUzIDExNi43OGExNS40IDE1LjQgMCAwIDAgMCAyMS44bDExMi4zMiAxMTIuMjRhMTUuNDMgMTUuNDMgMCAwIDAgMjEuODMgMGw0Ny4xLTQ3LjA2YTEzLjg1IDEzLjg1IDAgMCAwLTE5LjU4LTE5LjU3bC0zNS43MSAzNS42N2EzLjY2IDMuNjYgMCAwIDEtNS4yOSAwbC04OS43LTg5LjYyYTMuNjYgMy42NiAwIDAgMSAwLTUuMjhsODkuNy04OS42MmEzLjY3IDMuNjcgMCAwIDEgNS4yOSAwTDE2Ni4xOSA3MWExMy44NCAxMy44NCAwIDEgMCAxOS41OS0xOS41N0wxMzguNjggNC40YTE1LjU3IDE1LjU3IDAgMCAwLTIxLjgzLjE2Ii8+PHBhdGggZmlsbD0idXJsKCNhbnQtZGVzaWduLWIpIiBkPSJNMTE2Ljg1IDQuNTUgNC41MyAxMTYuNzhhMTUuNCAxNS40IDAgMCAwIDAgMjEuOGwxMTIuMzIgMTEyLjI0YTE1LjQzIDE1LjQzIDAgMCAwIDIxLjgzIDBsNDcuMS00Ny4wNmExMy44NSAxMy44NSAwIDAgMC0xOS41OC0xOS41N2wtMzUuNzEgMzUuNjdhMy42NiAzLjY2IDAgMCAxLTUuMjkgMGwtODkuNy04OS42MmEzLjY2IDMuNjYgMCAwIDEgMC01LjI4bDg5LjctODkuNjJjMy43NC0zLjIzIDkuODUtOS43NiAxOC44Mi0xMS4zcTEwLTEuNyAyMS44NSA3LjVMMTM4LjcgNC40YTE1LjYgMTUuNiAwIDAgMC0yMS44NC4xNiIvPjxwYXRoIGZpbGw9InVybCgjYW50LWRlc2lnbi1jKSIgZD0iTTE5Ni42NSAxNzMuNzVjNS40IDUuNCAxNC4xNyA1LjQgMTkuNTggMGwzNC43NC0zNC43YTE1LjQgMTUuNCAwIDAgMCAwLTIxLjgybC0zNS4wNC0zNC44OWExMy45IDEzLjkgMCAwIDAtMTkuNi4wMiAxMy44MyAxMy44MyAwIDAgMCAwIDE5LjU3bDIzLjY2IDIzLjY1YTMuNjYgMy42NiAwIDAgMSAwIDUuMjhsLTIzLjM0IDIzLjMzYTEzLjgzIDEzLjgzIDAgMCAwIDAgMTkuNTYiLz48ZWxsaXBzZSBjeD0iMTI4LjMzIiBjeT0iMTI4LjI0IiBmaWxsPSJ1cmwoI2FudC1kZXNpZ24tZCkiIHJ4PSIzMC4zMyIgcnk9IjMwLjMiLz48L2c+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuNDUgNi42OGExLjMgMS4zIDAgMCAwIDAtMS44NGwtMS44Ny0xLjg3TDEzLjAzLjQyYTEuNDYgMS40NiAwIDAgMC0yLjA1LjAyTC40MyAxMC45OGExLjQ0IDEuNDQgMCAwIDAgMCAyLjA1bDEwLjU1IDEwLjU0YTEuNDUgMS40NSAwIDAgMCAyLjA1IDBsNC40Mi00LjQyYTEuMyAxLjMgMCAwIDAgMC0xLjg0IDEuMyAxLjMgMCAwIDAtMS44NCAwbC0zLjM1IDMuMzVhLjM1LjM1IDAgMCAxLS41IDBsLTguNDItOC40MmEuMzUuMzUgMCAwIDEgMC0uNWw4LjQyLTguNDEuMDQtLjAzYS4zNC4zNCAwIDAgMSAuNDYuMDNsMy4zNSAzLjM1YTEuMyAxLjMgMCAwIDAgMS44NCAwbS04LjI0IDUuMzhhMi44NSAyLjg1IDAgMSAwIDUuNyAwIDIuODUgMi44NSAwIDEgMC01LjcgMG0xNC4zNi0xLjA0LTMuMjktMy4yOGExLjMgMS4zIDAgMCAwLTEuODQgMCAxLjMgMS4zIDAgMCAwIDAgMS44NGwyLjIyIDIuMjNjLjE0LjEzLjE0LjM1IDAgLjVsLTIuMTkgMi4xOGExLjMgMS4zIDAgMCAwIDAgMS44NCAxLjMgMS4zIDAgMCAwIDEuODQgMGwzLjI3LTMuMjZhMS40NSAxLjQ1IDAgMCAwIDAtMi4wNSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AntDesignLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Ant Design, brand colour #0170FE. */
export function AntDesignLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Ant Design", style, ...props }: AntDesignLogoProps) {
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

export default AntDesignLogo;
