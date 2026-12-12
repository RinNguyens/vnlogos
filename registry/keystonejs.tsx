// KeystoneJS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJrZXlzdG9uZWpzLWEiIHgxPSIwJSIgeDI9IjUwJSIgeTE9IjAlIiB5Mj0iNzEuOTIxJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzVhZThmYSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzI2ODRmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgja2V5c3RvbmVqcy1hKSIgZD0iTTU5LjY2OSAwSDE5Ni4zM2MyMC43NDggMCAyOC4yNzMgMi4xNiAzNS44NTggNi4yMTdzMTMuNTM3IDEwLjAxIDE3LjU5NCAxNy41OTRDMjUzLjg0IDMxLjM5NyAyNTYgMzguOTIxIDI1NiA1OS42N3YxMzYuNjZjMCAyMC43NDgtMi4xNiAyOC4yNzItNi4yMTcgMzUuODU4LTQuMDU3IDcuNTg0LTEwLjAwOSAxMy41MzctMTcuNTk0IDE3LjU5NC03LjU4NSA0LjA1Ni0xNS4xMSA2LjIxNy0zNS44NTggNi4yMTdINTkuNjdjLTIwLjc0OCAwLTI4LjI3Mi0yLjE2LTM1Ljg1OC02LjIxNy03LjU4NC00LjA1Ny0xMy41MzctMTAuMDEtMTcuNTk0LTE3LjU5NFMwIDIxNy4wNzkgMCAxOTYuMzNWNTkuNjdjMC0yMC43NSAyLjE2LTI4LjI3MyA2LjIxNy0zNS44NiA0LjA1Ny03LjU4NCAxMC4wMS0xMy41MzcgMTcuNTk0LTE3LjU5NEMzMS4zOTcgMi4xNjEgMzguOTIxIDAgNTkuNjcgMG0xMy42ODcgNjYuMDQ4djEzMi45MzRoMjkuMjNWMTU2LjE2bDE2Ljc1Ny0xNi45NDMgNDAuMDI5IDU5Ljc2NWgzNi42NzdsLTU2Ljk3MS04MC40MyA1MS45NDUtNTIuNTA0SDE1NC41M2wtNTEuOTQ1IDU1LjExdi01NS4xMXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNTkuNjY5IDBIMTk2LjMzYzIwLjc0OCAwIDI4LjI3MyAyLjE2IDM1Ljg1OCA2LjIxN3MxMy41MzcgMTAuMDEgMTcuNTk0IDE3LjU5NEMyNTMuODQgMzEuMzk3IDI1NiAzOC45MjEgMjU2IDU5LjY3djEzNi42NmMwIDIwLjc0OC0yLjE2IDI4LjI3Mi02LjIxNyAzNS44NTgtNC4wNTcgNy41ODQtMTAuMDA5IDEzLjUzNy0xNy41OTQgMTcuNTk0LTcuNTg1IDQuMDU2LTE1LjExIDYuMjE3LTM1Ljg1OCA2LjIxN0g1OS42N2MtMjAuNzQ4IDAtMjguMjcyLTIuMTYtMzUuODU4LTYuMjE3LTcuNTg0LTQuMDU3LTEzLjUzNy0xMC4wMS0xNy41OTQtMTcuNTk0UzAgMjE3LjA3OSAwIDE5Ni4zM1Y1OS42N2MwLTIwLjc1IDIuMTYtMjguMjczIDYuMjE3LTM1Ljg2IDQuMDU3LTcuNTg0IDEwLjAxLTEzLjUzNyAxNy41OTQtMTcuNTk0QzMxLjM5NyAyLjE2MSAzOC45MjEgMCA1OS42NyAwbTEzLjY4NyA2Ni4wNDh2MTMyLjkzNGgyOS4yM1YxNTYuMTZsMTYuNzU3LTE2Ljk0MyA0MC4wMjkgNTkuNzY1aDM2LjY3N2wtNTYuOTcxLTgwLjQzIDUxLjk0NS01Mi41MDRIMTU0LjUzbC01MS45NDUgNTUuMTF2LTU1LjExeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type KeystonejsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** KeystoneJS, brand colour #5AE8FA. */
export function KeystonejsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "KeystoneJS", style, ...props }: KeystonejsLogoProps) {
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

export default KeystonejsLogo;
