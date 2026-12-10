// CodeRabbit logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkNvZGVSYWJiaXQ8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZjU3MGEiIGQ9Ik0xMjggMGM3MC42OTIgMCAxMjggNTcuMzA4IDEyOCAxMjhzLTU3LjMwOCAxMjgtMTI4IDEyOFMwIDE5OC42OTIgMCAxMjggNTcuMzA4IDAgMTI4IDBtLTIzLjMwNSAzNC40NjRjNS41NDUgNDAuODk2IDI4LjQ0MiAzMC4yNDQgNDEuOTI2IDU4LjQzMyAwIDAtMjIuNzUzLTMxLjc0LTYwLjE2My0yMC4wNTQuMTU3LjMzNyAxMy44NyAyOS40MDYgNTMuOTY4IDM1LjM3NCAwIDAgMy4yMjggMTEuMzYzIDQuMjAzIDEzLjM2OS0uNDAyLS4yMTQtNjIuMTcxLTMzLjAzMi04MC45NyAzMC41NTgtMTQuMDM1LTMuMjYyLTE4Ljc0MyAxMi4zNy0yLjYxMyAyMy4wNTIuMDUzLS4yMTQgMi44MS0xMS4yMTggOS40My0xNC41MDYgMCAwLTE0LjM0MyAxNi40MiAyLjUyNCAzNi4wOGg2MC41NGMxLjQ2My0yLjQ4NSA3LjkzNi0xNS41NjgtOC4wNzQtMjUuNDcxIDExLjMwMi0uMTY1IDIwLjUwMyAyMS43MSAzMC40IDI1LjYyaDE0LjM5MmMuNDg4LTEuMjE0IDEuNTA5LTQuODUzLS44ODItOC4xMjYtMy42ODctNC4zMzctMTEuNzUyLTMuNzUtMTEuNjgzLTExLjc3IDIuNzg4LTM3LjMzNSA1Ny4zMzYtMjUuODc2IDU1LjYwMi03MC44MDhsLS43OTUtLjk5NmMtMy42Ny00LjQzNC0xOS41NDItMjIuMjItMzguODY4LTIzLjM3NS0xNC4yNDgtLjg2My0xNy43MTEgMS4wODctMTguMzMzIDIuNTQzLS44ODctNy41NTYtNy4xOC00Mi41MTMtNTAuNjA0LTQ5LjkyMyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuOTkxIDEzLjA1Yy0uMjQzLTYuMTg2LTUuMjQ0LTExLjIzLTExLjQyNC0xMS41MTVDNS42NzggMS4yMjMgMCA2LjcxMSAwIDEzLjUyNWMwIDIuNjAxLjgyNSA1LjAwNyAyLjIzMSA2Ljk2OGE0LjczIDQuNzMgMCAwIDAgMy40NDIgMS45NjJjLTIuMDE1LTIuMjg0LS4zMDItNC4xOTMtLjMwMi00LjE5My0uNzk4LjM4Ni0xLjEyNiAxLjY4Ny0xLjEyNiAxLjY4Ny0xLjUxMi0uOTMtMS4xNjMtMi4wNDEtMS4xNjMtMi4wNDEuMDk1LS4yMzMuMzEyLS44NzIgMS40NzUtLjY0IDIuMjUyLTcuNDE3IDkuNjctMy41NTIgOS42Ny0zLjU1Mi0uMTE3LS4yMzMtLjUwMy0xLjU1NS0uNTAzLTEuNTU1LTQuODE2LS42OTgtNi40NDQtNC4xMTMtNi40NDQtNC4xMTMgNC40NjctMS4zNTggNy4xODUgMi4zMzIgNy4xODUgMi4zMzItMS4yNDMtMy4wMy00LjIzLTEuODI0LTUuMDA3LTYuNzk0IDUuMTg2Ljg2MiA1LjkzNyA0LjkyNyA2LjA0MyA1LjgwNS4wNzQtLjE3LjQ4Ni0uMzk2IDIuMTg5LS4yOTYgMi42MzguMTUzIDQuNzM3IDIuODM0IDQuNzM3IDIuODM0IDAgNS40MzQtNi42NCA0LjEyMy02LjY0IDguMjMxIDAgLjk2MiAxLjA0Ni45MDQgMS4zOTUgMS4zNy4yODYuMzguMTY0LjgwMy4xMDYuOTRoLjYyOWMxLjQ5IDAgMi45MDgtLjY4NyAzLjc4NS0xLjg5MmExMS45OCAxMS45OCAwIDAgMCAyLjI5LTcuNTM0em0tOC4zOTUgOS40MjZjLTEuMTUzLS4zOC0yLjI2OC0yLjk4Mi0zLjY1My0yLjk4MiAxLjk0IDEuMTY4IDEuMTE1IDIuNzE4Ljk1NyAyLjk4MmgyLjd6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CoderabbitLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** CodeRabbit, brand colour #FF570A. */
export function CoderabbitLogo({ size = 48, variant = "icon", color = "currentColor", alt = "CodeRabbit", style, ...props }: CoderabbitLogoProps) {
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

export default CoderabbitLogo;
