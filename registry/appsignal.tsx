// AppSignal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4OCI+PHBhdGggZmlsbD0iIzIxMzc1YSIgZD0iTTIyNCA0My44Yy0xOSAwLTMyLjYgMTYuNy00Ni42IDM1LjQtOC43LTM5LjYtMTguMy03OS4yLTQ5LTc5LjJTODggMzkuNiA3OSA3OS4yQzY1IDYwLjUgNTEuNSA0My44IDMyLjUgNDMuOCAyMC41IDQzLjggMCA1MiAwIDgyLjh2NTZjMCAzMC4xIDE2LjEgMzcuNSAyNS44IDQwIDE2LjcgNC40IDU3IDguNSAxMDIuMiA4LjVzODUuNS00IDEwMi4yLTguNGM5LjYtMi42IDI1LjgtMTAgMjUuOC00MC4yVjgyLjhjMC0zMC44LTIwLjUtMzktMzIuNi0zOW0tOTUtMjYuM2MxOC40IDAgMjUuNCAzNi4zIDM1LjIgNzkuOS0xMC43IDEzLjItMjIuMSAyMy44LTM1LjIgMjMuOHMtMjQuNS0xMC42LTM1LjItMjMuOGM5LjEtNDAuOCAxNi4yLTgwIDM1LjItODBNMTcuNyAxMzlWODNjMC0xOS40IDEwLjUtMjEuNSAxNS4xLTIxLjUgMTMuNCAwIDI4IDIyLjQgNDEuNiA0MC40LTkuNyA0MC43LTIwIDY1LjUtNDQuMyA2MC40LTYuMy0xLjctMTIuMi01LjctMTIuMi0yMy4xbTQ3LjYgMjguM2MxMC43LTExLjcgMTcuNC0yOS45IDIyLjgtNDkuMkM5OS41IDEzMCAxMTIuNCAxMzkgMTI4LjUgMTM5czI5LTguOSA0MC4yLTIwLjdjNS4zIDE5LjMgMTIuMSAzNy41IDIyLjggNDkuMmE3MjAgNzIwIDAgMCAxLTEyNS45IDBNMjM5LjMgMTM5YzAgMTcuNC02IDIxLjQtMTIuMyAyMy0yNC4zIDUuMi0zNC41LTE5LjYtNDQuMi02MC40IDEzLjctMTcuOSAyOC00MC4zIDQxLjUtNDAuMyA0LjYgMCAxNS4xIDIuMSAxNS4xIDIxLjZ6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4OCI+PHBhdGggZmlsbD0iIzNhNjA5ZCIgZD0iTTIyNC4wNCA0My44Yy0xOSAwLTMyLjU5IDE2LjczLTQ2LjYgMzUuMzlDMTY4Ljc0IDM5LjU4IDE1OS4xIDAgMTI4LjM3IDBTODcuOTUgMzkuNTggNzkuMTIgNzkuMjJDNjUuMTQgNjAuNTMgNTEuNTYgNDMuOCAzMi41NSA0My44IDIwLjQ4IDQzLjggMCA1Mi4wMSAwIDgyLjgydjU1Ljg5YzAgMzAuMjEgMTYuMTQgMzcuNjIgMjUuODEgNDAuMTcgMTYuNyA0LjMzIDU2LjkgOC4zOCAxMDIuMTcgOC4zOHM4NS40OC00LjA1IDEwMi4xNy04LjM5YzkuNjgtMi41NSAyNS44NS05Ljk1IDI1Ljg1LTQwLjE2VjgyLjhjMC0zMC44LTIwLjQ3LTM5LTMyLjU1LTM5bS05NS4wOC0yNi4zNWMxOC40IDAgMjUuNDMgMzYuMzMgMzUuMiA3OS45My0xMC43MiAxMy4yLTIyLjEgMjMuODUtMzUuMiAyMy44NXMtMjQuNDUtMTAuNjUtMzUuMjEtMjMuODZjOS4xNS00MC43NiAxNi4yLTc5LjkyIDM1LjItNzkuOTJNMTcuNzUgMTM4Ljg4VjgzYzAtMTkuNDUgMTAuNDgtMjEuNTUgMTUuMS0yMS41NSAxMy40IDAgMjcuOTQgMjIuMzYgNDEuNTMgNDAuMzEtOS43MSA0MC43My0xOS45OCA2NS41My00NC4yMiA2MC40My02LjMzLTEuNzEtMTIuMjctNS43My0xMi4yNy0yMy4xM200Ny41OCAyOC4zM2MxMC43Mi0xMS42NiAxNy40Ni0yOS44NiAyMi44LTQ5LjE0IDExLjIyIDExLjc3IDI0LjE4IDIwLjY0IDQwLjI1IDIwLjY0czI4Ljk5LTguODcgNDAuMjQtMjAuNjRjNS4yIDE5LjI4IDEyLjA1IDM3LjQ4IDIyLjc3IDQ5LjE0YTcyMCA3MjAgMCAwIDEtMTI1LjkyIDBtMTczLjY3LTI4LjMzYzAgMTcuNDctNS45NCAyMS40Mi0xMi4yNiAyMy4xMy0yNC4yOCA1LjEzLTM0LjUxLTE5LjctNDQuMjItNjAuNDMgMTMuNzMtMTcuOTUgMjcuOTQtNDAuMyA0MS41My00MC4zIDQuNTQgMCAxNS4wOSAyLjA5IDE1LjA5IDIxLjU0eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEgNy4zM2MtMS43OCAwLTMuMDUgMS41Ny00LjM2IDMuMzItLjgyLTMuNzItMS43My03LjQzLTQuNi03LjQzcy0zLjggMy43MS00LjYyIDcuNDNDNi4xIDguOSA0LjgzIDcuMzMgMy4wNSA3LjMzIDEuOTIgNy4zMyAwIDguMSAwIDEwLjk5djUuMjRjMCAyLjgzIDEuNTEgMy41MiAyLjQyIDMuNzYgMS41Ny40IDUuMzMuNzkgOS41OC43OXM4LjAxLS4zOCA5LjU4LS43OWMuOS0uMjQgMi40Mi0uOTMgMi40Mi0zLjc2di01LjI0YzAtMi45LTEuOTItMy42Ni0zLjA1LTMuNjZtLTguOTItMi40N2MxLjczIDAgMi4zOSAzLjQgMy4zIDcuNS0xIDEuMjMtMi4wNyAyLjIzLTMuMyAyLjIzcy0yLjI5LTEtMy4zLTIuMjRjLjg2LTMuODIgMS41Mi03LjUgMy4zLTcuNU0xLjY2IDE2LjI2VjExYzAtMS44Mi45OC0yLjAyIDEuNDItMi4wMiAxLjI1IDAgMi42MiAyLjEgMy45IDMuNzgtLjkyIDMuODItMS44OCA2LjE1LTQuMTUgNS42Ny0uNi0uMTYtMS4xNS0uNTQtMS4xNS0yLjE3bTQuNDYgMi42NWMxLTEuMDkgMS42My0yLjggMi4xMy00LjYgMS4wNSAxLjEgMi4yNyAxLjkzIDMuNzggMS45M3MyLjcxLS44MyAzLjc3LTEuOTNjLjQ5IDEuOCAxLjEzIDMuNTEgMi4xMyA0LjZhNjggNjggMCAwIDEtMTEuOCAwbTE2LjI4LTIuNjVjMCAxLjY0LS41NiAyLTEuMTUgMi4xNy0yLjI3LjQ4LTMuMjMtMS44NS00LjE0LTUuNjcgMS4yOC0xLjY4IDIuNjItMy43OCAzLjg5LTMuNzguNDMgMCAxLjQxLjIgMS40MSAyLjAyeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AppsignalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AppSignal, brand colour #21375A. */
export function AppsignalLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AppSignal", style, ...props }: AppsignalLogoProps) {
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

export default AppsignalLogo;
