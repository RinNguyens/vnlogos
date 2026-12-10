// Appium logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48cGF0aCBmaWxsPSIjNjYyZDkxIiBkPSJNLjI5NSAxMTkuMzk3YzI0LjgxNCA1Ny4wMDQgODcuNzc4IDY2LjU2MyAxNjIuOTI1IDE4LjI0NiAzNC42NiAzMi4wOCA0My4yOTUgNzAuMTEgMTQuMzc0IDEwOC4zOTJDMTYyLjM0MSAyNTIuNDUxIDE0NS41ODYgMjU2IDEyOCAyNTYgNTcuMzA4IDI1NiAwIDE5OC42OTIgMCAxMjhjMC0yLjg5LjEwNi01Ljc1OC4yOTUtOC42MDJtMTE3LjA1OS0yNC43NDRjMTEuMjA1LTQ2LjY5NSA0Mi40OTQtNzMuNDggOTEuNjc4LTY1LjczN0MyMzcuNzAyIDUyLjM5IDI1NiA4OC4wNTYgMjU2IDEyOGMwIDUwLjM5NS0yOS4xMjYgOTMuOTc5LTcxLjQ2IDExNC44NTcgMzguNDU3LTU0Ljc4NCA3LjAzLTExMi41ODQtNjcuMTg2LTE0OC4yMDRNMTI4IDBjMjcuNDM1IDAgNTIuODUgOC42MzUgNzMuNjg3IDIzLjMzLTY5Ljk1MS04LjEzMi0xMDIuOTg0IDUwLjE3NS05OC4zNyAxMzAuNjk0LTQ1LjQ1MiAxMy45NDEtODIuNDggMy42NjktMTAyLjA0OC00NC4wNDdDMTAuMDMgNDcuODE5IDYzLjQyNyAwIDEyOCAwIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48cGF0aCBmaWxsPSIjODczYmMwIiBkPSJNLjI5NSAxMTkuMzk3YzI0LjgxNCA1Ny4wMDQgODcuNzc4IDY2LjU2MyAxNjIuOTI1IDE4LjI0NiAzNC42NiAzMi4wOCA0My4yOTUgNzAuMTEgMTQuMzc0IDEwOC4zOTJDMTYyLjM0MSAyNTIuNDUxIDE0NS41ODYgMjU2IDEyOCAyNTYgNTcuMzA4IDI1NiAwIDE5OC42OTIgMCAxMjhjMC0yLjg5LjEwNi01Ljc1OC4yOTUtOC42MDJtMTE3LjA1OS0yNC43NDRjMTEuMjA1LTQ2LjY5NSA0Mi40OTQtNzMuNDggOTEuNjc4LTY1LjczN0MyMzcuNzAyIDUyLjM5IDI1NiA4OC4wNTYgMjU2IDEyOGMwIDUwLjM5NS0yOS4xMjYgOTMuOTc5LTcxLjQ2IDExNC44NTcgMzguNDU3LTU0Ljc4NCA3LjAzLTExMi41ODQtNjcuMTg2LTE0OC4yMDRNMTI4IDBjMjcuNDM1IDAgNTIuODUgOC42MzUgNzMuNjg3IDIzLjMzLTY5Ljk1MS04LjEzMi0xMDIuOTg0IDUwLjE3NS05OC4zNyAxMzAuNjk0LTQ1LjQ1MiAxMy45NDEtODIuNDggMy42NjktMTAyLjA0OC00NC4wNDdDMTAuMDMgNDcuODE5IDYzLjQyNyAwIDEyOCAwIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOTIzIDBDNS45MzcgMCAuOTc2IDQuMzg0LjA3IDEwLjExNWExMS45NCAxMS45NCAwIDAgMSA3LjY0NS0yLjc1NCAxMS45OCAxMS45OCAwIDAgMSA5LjQzIDQuNTggMTEuOTQgMTEuOTQgMCAwIDAgMS4wMTUtOC43NjkgMTIgMTIgMCAwIDAtLjYyNi0xLjc3MmwtLjAwMy0uMDA4QTEyIDEyIDAgMCAwIDExLjkyMyAwbTcuNzIxIDIuNzU0QTEyIDEyIDAgMCAxIDkuMzk4IDE2LjUyMWExMi4wOCAxMi4wOCAwIDAgMCA5LjAyIDUuNjE3Yy4yNC0uMTE5Ljc2Ni0uNTEgMS4yMjQtLjg5QTExLjk3IDExLjk3IDAgMCAwIDIzLjk5NSAxMmExMS45OCAxMS45OCAwIDAgMC00LjM1LTkuMjQ3ek05LjMzIDcuNTU3YTEyIDEyIDAgMCAwLTIuNjQ3LjQwMUExMS45NCAxMS45NCAwIDAgMCAuMDEgMTIuNTk1bC0uMDA1LjAwNnEuMDMyLjY0MS4xMzEgMS4yNzVDMS4wMzcgMTkuNjEgNiAyNCAxMS45OTEgMjRjMS40NSAwIDIuODg3LS4yNiA0LjI0My0uNzczYTEyIDEyIDAgMCAxLTYuOTA1LTE1LjY3eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AppiumLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Appium, brand colour #EE376D. */
export function AppiumLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Appium", style, ...props }: AppiumLogoProps) {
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

export default AppiumLogo;
