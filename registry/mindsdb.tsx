// MindsDB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE0NiI+PHRpdGxlPm1pbmRzZGI8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMGIwNmQiIGQ9Im0xODEuODUgNzMuNSA1LjAyIDQwLjEyIDIuMzUgMTguNTcgMS4xOSA5LjI0Yy4zNCAyLjY1LS4yIDMuNTktMy4xMyAzLjczbC00Ljg2LjIzLTEuNjcuMDUtMS41My4wM2gtLjcybC0xLjMzLS4wNC0uNjMtLjAzLTEuMTYtLjFjLTQuMDctLjQ5LTYuMDctMi4wOS04LjE3LTYuMjJsLS41OC0xLjE5LS42LTEuMzItLjkzLTIuMjQtMS40LTMuNTItNC4zMy0xMS4xNWE0NTMgNDUzIDAgMCAwLTQuMS0xMC4xMiA1LjYgNS42IDAgMCAxIDEuMS02Ljg4IDg1OCA4NTggMCAwIDAgOC4zLTkuMzdsNS41Ny02LjQgOC42Mi05Ljk2ek00Ny4xNS4xM1ExMDkuNCA2LjggMTcxLjcgMTMuMDRhMTYgMTYgMCAwIDEgNy4yMiAyLjc2bDM3LjA2IDI0LjFhNjI5NyA2Mjk3IDAgMCAwIDM3LjE1IDIzLjk0YzMuNTIgMi4yNSAzLjggMy41OC43NSA1LjU0bC0uNS4zMmE3IDcgMCAwIDAtMi4wNCAxLjYyYy02LjkzIDguOTYtMTUgOC44NS0yNC43MiA1LjEybC0uOTQtLjM3YTI1OSAyNTkgMCAwIDAtMjAuODctNy4xM2wtOC40Ni0yLjU5YTM5NCAzOTQgMCAwIDEtOC40My0yLjY5IDcuOSA3LjkgMCAwIDAtNy4zOC43NyAyNjU4IDI2NTggMCAwIDEtMjMuMTggMTQuMjRsLTExLjY1IDcuMDJhNy4zIDcuMyAwIDAgMC0zLjgyIDUuNjhsLTEuNTcgOS4yNC0zLjIzIDE4LjQ2cS0xLjA2IDYuMTUtMi4wNyAxMi4zMmwtLjk3IDYuMTdjLS42NCA0LjItMi4wOSA1LjY4LTUuOTggNS41NmwtLjY3LS4wNHEtOC40LS41LTE2Ljc4LS4wMmMtMy4xLjE0LTQuMDUtLjg5LTQuMDgtMy42di0uNThjLjEyLTMuNjUuMTMtNy4zLjEzLTEwLjk1bC0uMDUtMTAuOTUuNDguMDEtLjA0LTEwLjk0LjAyLTUuNDguMDgtNS40N2MuMDYtMi44Ny0uNzQtMy44My0zLjc4LTMuOTNhNDQ3OCA0NDc4IDAgMCAxLTYyLjMtMi41Yy0zLjI2LS4xNS00LjU1Ljc3LTUuMjQgNC0yLjQgMTEuMi01LjA1IDIyLjM0LTcuNTQgMzMuNTFsLTIuNDQgMTEuMTljLS44MiAzLjk2LTIuMyA1LjU3LTYuMTYgNS4zM2wtLjctLjA2YTkxIDkxIDAgMCAwLTE0LjY3LS4zM2MtMy42OC4xOS00LjM4LTEuMzQtNC4zNC00LjU2bC4zNC0yMi40MkMuNTUgMTAwLjQuNyA4NS40NS41NyA3MC41YTMwLjQgMzAuNCAwIDAgMSA2LjUzLTE5QzE4LjU4IDM1LjUyIDI5LjY3IDE5LjI3IDQwLjc5IDMuMDVBNS44IDUuOCAwIDAgMSA0Ny4xNS4xM20zMS4yNCA5My4xNSA0LjI0IDIxLjY3cTEuNTUgNy45NCAyLjk2IDE1LjgxLjEyLjYzLjMgMS4zbC40MiAxLjM1LjY4IDIuMDZjLjggMi41IDEuMzEgNC45MS0uMjggNi40OC0xLjA2IDEuMDQtMi43Mi45LTQuNTguNDdsLTIuOS0uNzRjLTEuMjMtLjMtMi40NS0uNTQtMy41OC0uNS0xMC4xNy4zOC0xNC45LTQuNC0xNi41NS0xNC40M2wtLjI2LTEuNjMtLjItMS41NWMtLjQ5LTQuMjgtLjAyLTcuNjcgMy45My0xMS4zNmExOTkgMTk5IDAgMCAwIDE1LjgyLTE4LjkzIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE0NiI+PHRpdGxlPm1pbmRzZGI8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTE4MS44IDczLjUgNSA0MC4xIDIuNCAxOC42IDEuMiA5LjJjLjMgMi43LS4yIDMuNi0zLjEgMy44bC00LjkuMmgtNS45bC0xLjEtLjFjLTQtLjUtNi0yLTguMi02LjJsLS42LTEuMi0uNi0xLjMtLjktMi4zLTEuNC0zLjUtNC4zLTExLjEtNC4xLTEwLjJhNiA2IDAgMCAxIDEtNi44bDguNC05LjQgNS41LTYuNCA4LjctMTB6TTQ3IDBxNjIuMyA2LjcgMTI0LjYgMTNhMTYgMTYgMCAwIDEgNy4yIDIuN2wzNyAyNCAzNy4yIDI0YzMuNiAyLjMgMy44IDMuNi44IDUuNmwtLjUuM2E3IDcgMCAwIDAtMiAxLjZjLTcgOS0xNSA4LjktMjQuOCA1LjFsLTEtLjNxLTEwLjEtNC0yMC44LTcuMmwtOC40LTIuNi04LjUtMi42YTggOCAwIDAgMC03LjQuN2wtMjMuMSAxNC4zLTExLjcgN2E3IDcgMCAwIDAtMy44IDUuN2wtMS42IDkuMkwxMzcgMTE5bC0yIDEyLjMtMSA2LjJjLS43IDQuMi0yLjEgNS42LTYgNS41aC0uN2ExNDYgMTQ2IDAgMCAwLTE2LjggMGMtMyAuMS00LTEtNC0zLjZ2LTIyLjZoLjVWOTUuMmMuMS0yLjktLjctMy44LTMuNy00QTQ0NzggNDQ3OCAwIDAgMSA0MSA4OC44Yy0zLjMtLjItNC42LjctNS4yIDRxLTMuNyAxNi44LTcuNiAzMy41TDI2IDEzNy40Yy0uOCA0LTIuMyA1LjUtNi4yIDUuM0gxOWE5MSA5MSAwIDAgMC0xNC43LS40Yy0zLjYuMi00LjMtMS4zLTQuMy00LjZsLjMtMjIuNHEuNC0yMi41LjMtNDQuOGEzMCAzMCAwIDAgMSA2LjUtMTlRMjQuMyAyNy41IDQwLjggM0E2IDYgMCAwIDEgNDcgMG0zMS4zIDkzLjIgNC4yIDIxLjcgMy4zIDE3IC40IDEuNC43IDJjLjggMi42IDEuMyA1LS4zIDYuNi0xIDEtMi43LjgtNC42LjRsLTIuOS0uN3EtMS44LS42LTMuNS0uNWMtMTAuMi40LTE1LTQuNC0xNi42LTE0LjRsLS4zLTEuNy0uMi0xLjVjLS40LTQuMyAwLTcuNyA0LTExLjRhMTk5IDE5OSAwIDAgMCAxNS44LTE5Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MindsdbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** MindsDB, brand colour #00B06D. */
export function MindsdbLogo({ size = 48, variant = "icon", color = "currentColor", alt = "MindsDB", style, ...props }: MindsdbLogoProps) {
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

export default MindsdbLogo;
