// CodeIgniter logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxNiI+PHRpdGxlPkNvZGVJZ25pdGVyPC90aXRsZT48cGF0aCBmaWxsPSIjZGQ0ODE0IiBkPSJNODEuODM0IDMxNS4xMDdjLTIwLjIyMy04LjkzNS0zMy45NjQtMjguMTgzLTM1Ljc2Ny01MC4yMjhhNzAuOTIgNzAuOTIgMCAwIDEgMzIuMTgxLTU1Ljc2M2MtMy4xMjIgNy42MTQtMi4zNjQgMTYuMjgyIDEuOTcgMjMuMjQ3YTIxLjM0IDIxLjM0IDAgMCAwIDIxLjc0IDguNDhjMTEuODQtMy4zMjkgMTguNzc1LTE1LjYyMiAxNS40NDYtMjcuNDcyYTIyLjYgMjIuNiAwIDAgMC02Ljc3Ny0xMC43NDdBNDkuMzYgNDkuMzYgMCAwIDEgOTIuODk2IDE1Ny41YTQ2LjIgNDYuMiAwIDAgMSAxNC4zOTItMjMuNDQ0Yy01LjMyIDE0LjE4NSA5LjY4MyAyOC4xODIgMTkuNzUgMzUuMDY4YTUyMyA1MjMgMCAwIDEgNTEuNTM3IDM1LjI3NGMxNy45OTcgMTQuMTg1IDI3LjgwOCAzNi4zODggMjYuMjcyIDU5LjEwMy00LjA0OSAyNC4xNzMtMjEuMTUgNDQuMTMtNDQuNDU2IDUxLjYxNiA0Ni42MjMtMTAuMzcyIDk0LjY5My00Ny40MSA5NS42MDktOTkuOTQyLS45MTYtNDIuMDMyLTI2LjAwNS03OS43NS02NC4zNTMtOTYuOTI5aC0xLjcwNGExNS43IDE1LjcgMCAwIDEgMS4xODIgNi41MTEgMjQuNSAyNC41IDAgMCAwIDAtNC4zMzQgMjEuMiAyMS4yIDAgMCAxIDAgNS4xMjJjLTIuOTE2IDExLjk0OS0xNC45NzMgMTkuMzA3LTI2Ljk1MSAxNi4zOTEtNC43ODctMS4xODItOS4wNjItMy44Ny0xMi4xMzYtNy43NTItMTUuMzY3LTE5LjcgMC00Mi4xMiAyLjU3MS02My43OTJBODEuMDQgODEuMDQgMCAwIDAgMTIxLjA3IDBjMTEuMjM5IDE4LjczNi0zLjczNCA0My4zNDItMTQuNjE5IDU3LjM0LTEwLjkwNCAxMy45OTctMjYuNjY1IDI0LjQyOS0zOS41MSAzNi42NDMtMTMuODQgMTIuODc1LTI2LjUyNyAyNy4wMy0zNy45MTQgNDIuMTZDNC40MSAxNjYuMjE3LTUuMjUzIDIwNS44ODUgMi43NTUgMjQzLjkwN2MxMC45ODQgMzYuNjQ0IDQxLjQ0MSA2NC4xNzYgNzkuMDAxIDcxLjMxOGguMjA3eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNDY2IDBjLjg4IDEuNDIzLS4yOCAzLjMwNi0xLjIwNyA0LjM1OC0uODk5IDEuMDItMS45OTIgMS44NzMtMi45ODUgMi44LTEuMDY2Ljk5Ni0yLjA5MSAyLjA0NC0yLjk2NyAzLjIxMy0xLjc1MyAyLjMzOS0yLjgyNyA1LjI4LTIuMDM4IDguMTk5Ljc4OCAyLjkxNiAzLjMxNCA0Ljc3MiA2LjE2NyA1LjQyOS0xLjQ0LS42MjItMi43ODYtMi4yMDMtMi43OS0zLjgyLS4wMDMtMS43NjUgMS4xMTUtMy4yNjIgMi41MDUtNC4yNDYtLjE2Ny42MzItLjI1OCAxLjIxLjE1NSAxLjc3NGExLjY4IDEuNjggMCAwIDAgMS42OTYuNjQyYzEuNDg3LS4zMjYgMS41NTYtMS45Ni42NzQtMi45MTQtLjg3Mi0uOTQzLTEuNzE1LTIuMDA5LTEuMzg0LTMuMzc3LjE2Ny0uNjg1LjU4OC0xLjMyOCAxLjEyMS0xLjc4Ny0uNDEgMS4wNzguNzU1IDIuMTQgMS41MjMgMi42NyAxLjMzMi45MTggMi43OTMgMS42MTIgNC4wMTcgMi42ODggMS4yODggMS4xMzIgMi4yNCAyLjY2MSAyLjA0NyA0LjQzNS0uMjA4IDEuOTIzLTEuNzM2IDMuMjYtMy40NSAzLjkzNiAzLjYyMi0uOCA3LjM2NS0zLjYxIDcuNDQtNy42MjcuMDkzLTMuMDMyLTEuOTAzLTUuNzE3LTUuMTU4LTcuMzg0LjE5LjQ4LjA3NC42OTctLjA1OC45MjQtLjU1Ljk0NC0yLjA4MiAxLjE1Mi0yLjgzNS4xODQtMS4yMDUtMS41NDguMDI1LTMuMjE2LjE5Ny00Ljg1NS4yMTUtMi4wNTUtMS4wNzMtNC4wNDktMi42Ny01LjI0MiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CodeigniterLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** CodeIgniter, brand colour #EF4223. */
export function CodeigniterLogo({ size = 48, variant = "icon", color = "currentColor", alt = "CodeIgniter", style, ...props }: CodeigniterLogoProps) {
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

export default CodeigniterLogo;
