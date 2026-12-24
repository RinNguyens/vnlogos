// Fiverr logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIGNvbG9yPSIjMWRiZjczIiB2aWV3Qm94PSItOC4xIC04LjIgNDE2LjIgMTM3LjgiPjx0aXRsZT5GaXZlcnI8L3RpdGxlPjxwYXRoIGZpbGw9IiM0MDQxNDUiIGQ9Ik0zNjYuNyA1OC45aC0xMy45Yy05IDAtMTQgNi43LTE0IDE4LjR2NDEuOEgzMTJWNTguOWgtMTEuMmMtOSAwLTE0IDYuNy0xNCAxOC40djQxLjhoLTI3VjM2LjRoMjdWNDljNC41LTkuOSAxMC40LTEyLjYgMTkuNC0xMi42SDMzOVY0OWM0LjUtOS45IDEwLjMtMTIuNiAxOS4zLTEyLjZoOXpNMjUzLjUgODRoLTU1LjdjMS4zIDkuNSA3LjEgMTQuNCAxNi42IDE0LjQgNy4yIDAgMTIuMS0zLjEgMTQtOEwyNTIgOTdjLTUuOCAxNC40LTIwLjIgMjIuOS0zNy43IDIyLjktMjkuMiAwLTQyLjctMjMtNDIuNy00Mi43IDAtMTkuMyAxMS43LTQyLjIgNDAuOS00Mi4yIDMxIDAgNDEuMyAyMy4zIDQxLjMgNDAuOSAwIDQgMCA2LjItLjQgOG0tMjUuNi0xNS43QTE0IDE0IDAgMCAwIDIxMyA1NC44Yy04LjUgMC0xMy40IDMuNi0xNS4yIDEzLjV6bS0xMDMgNTAuOGgyMy40TDE3OCAzNi45aC0yN2wtMTQuNCA0OC0xNC40LTQ4LjVoLTI3Wm0tMTA5LjYgMGgyNi41VjU4LjloMjUuNlYxMTlIOTRWMzYuNEg0MS44di01YzAtNS4zIDQtOSA5LjktOWgxNS43VjBINDcuNkMyOC4zIDAgMTUuMyAxMi4xIDE1LjMgMjkuN3Y2LjdIMHYyMi41aDE1LjN6IiBjb2xvcj0iIzFkYmY3MyIgc3R5bGU9InRleHQtYWxpZ246Y2VudGVyO3RleHQtZGVjb3JhdGlvbi1saW5lOm5vbmU7dGV4dC1kZWNvcmF0aW9uLXN0eWxlOnNvbGlkO3RleHQtZGVjb3JhdGlvbi1jb2xvcjojMWRiZjczIi8+PHBhdGggZmlsbD0iIzFkYmY3MyIgZD0iTTM4My40IDEyMS4zYzkgMCAxNi42LTcuNiAxNi42LTE2LjZzLTcuNi0xNi42LTE2LjYtMTYuNi0xNi43IDcuNi0xNi43IDE2LjYgNy43IDE2LjYgMTYuNyAxNi42IiBjb2xvcj0iIzFkYmY3MyIgc3R5bGU9InRleHQtYWxpZ246Y2VudGVyO3RleHQtZGVjb3JhdGlvbi1saW5lOm5vbmU7dGV4dC1kZWNvcmF0aW9uLXN0eWxlOnNvbGlkO3RleHQtZGVjb3JhdGlvbi1jb2xvcjojMWRiZjczIi8+PC9zdmc+Cg==";

export type FiverrLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Fiverr, brand colour #1DBF73. */
export function FiverrLogo({ size = 48, alt = "Fiverr", style, ...props }: FiverrLogoProps) {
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

export default FiverrLogo;
