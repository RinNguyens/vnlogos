// KeystoneJS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJrZXlzdG9uZWpzLWEiIHgxPSIwJSIgeDI9IjUwJSIgeTE9IjAlIiB5Mj0iNzEuOTIxJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzVhZThmYSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzI2ODRmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgja2V5c3RvbmVqcy1hKSIgZD0iTTU5LjY2OSAwSDE5Ni4zM2MyMC43NDggMCAyOC4yNzMgMi4xNiAzNS44NTggNi4yMTdzMTMuNTM3IDEwLjAxIDE3LjU5NCAxNy41OTRDMjUzLjg0IDMxLjM5NyAyNTYgMzguOTIxIDI1NiA1OS42N3YxMzYuNjZjMCAyMC43NDgtMi4xNiAyOC4yNzItNi4yMTcgMzUuODU4LTQuMDU3IDcuNTg0LTEwLjAwOSAxMy41MzctMTcuNTk0IDE3LjU5NC03LjU4NSA0LjA1Ni0xNS4xMSA2LjIxNy0zNS44NTggNi4yMTdINTkuNjdjLTIwLjc0OCAwLTI4LjI3Mi0yLjE2LTM1Ljg1OC02LjIxNy03LjU4NC00LjA1Ny0xMy41MzctMTAuMDEtMTcuNTk0LTE3LjU5NFMwIDIxNy4wNzkgMCAxOTYuMzNWNTkuNjdjMC0yMC43NSAyLjE2LTI4LjI3MyA2LjIxNy0zNS44NiA0LjA1Ny03LjU4NCAxMC4wMS0xMy41MzcgMTcuNTk0LTE3LjU5NEMzMS4zOTcgMi4xNjEgMzguOTIxIDAgNTkuNjcgMG0xMy42ODcgNjYuMDQ4djEzMi45MzRoMjkuMjNWMTU2LjE2bDE2Ljc1Ny0xNi45NDMgNDAuMDI5IDU5Ljc2NWgzNi42NzdsLTU2Ljk3MS04MC40MyA1MS45NDUtNTIuNTA0SDE1NC41M2wtNTEuOTQ1IDU1LjExdi01NS4xMXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJrZXlzdG9uZWpzLWEiIHgxPSIwJSIgeDI9IjUwJSIgeTE9IjAlIiB5Mj0iNzEuOTIxJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iY3VycmVudENvbG9yIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSJjdXJyZW50Q29sb3IiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik01OS42NjkgMEgxOTYuMzNjMjAuNzQ4IDAgMjguMjczIDIuMTYgMzUuODU4IDYuMjE3czEzLjUzNyAxMC4wMSAxNy41OTQgMTcuNTk0QzI1My44NCAzMS4zOTcgMjU2IDM4LjkyMSAyNTYgNTkuNjd2MTM2LjY2YzAgMjAuNzQ4LTIuMTYgMjguMjcyLTYuMjE3IDM1Ljg1OC00LjA1NyA3LjU4NC0xMC4wMDkgMTMuNTM3LTE3LjU5NCAxNy41OTQtNy41ODUgNC4wNTYtMTUuMTEgNi4yMTctMzUuODU4IDYuMjE3SDU5LjY3Yy0yMC43NDggMC0yOC4yNzItMi4xNi0zNS44NTgtNi4yMTctNy41ODQtNC4wNTctMTMuNTM3LTEwLjAxLTE3LjU5NC0xNy41OTRTMCAyMTcuMDc5IDAgMTk2LjMzVjU5LjY3YzAtMjAuNzUgMi4xNi0yOC4yNzMgNi4yMTctMzUuODYgNC4wNTctNy41ODQgMTAuMDEtMTMuNTM3IDE3LjU5NC0xNy41OTRDMzEuMzk3IDIuMTYxIDM4LjkyMSAwIDU5LjY3IDBtMTMuNjg3IDY2LjA0OHYxMzIuOTM0aDI5LjIzVjE1Ni4xNmwxNi43NTctMTYuOTQzIDQwLjAyOSA1OS43NjVoMzYuNjc3bC01Ni45NzEtODAuNDMgNTEuOTQ1LTUyLjUwNEgxNTQuNTNsLTUxLjk0NSA1NS4xMXYtNTUuMTF6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
