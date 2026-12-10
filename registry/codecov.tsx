// Codecov logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NSI+PHRpdGxlPkNvZGVjb3Y8L3RpdGxlPjxwYXRoIGZpbGw9IiNmMDciIGQ9Ik0xMjguMjg1IDBDNTcuNTg1IDAgMCA1Ni45NzYgMCAxMjYuNDg2di41N2wyMS42NjYgMTIuNTM0aC41N2MxMy42ODQtOS4xMTYgMzAuMjE4LTEyLjUzNCA0Ni43NTMtOS42ODUgMTEuNDAzIDIuMjc5IDIyLjIzNiA3LjQwNiAzMC43ODggMTUuMzgzbDMuOTkxIDMuNDE5IDIuMjgxLTQuNTU5YzIuMjgtNC41NTggNC41NjEtOC41NDYgNi44NDItMTIuNTM0IDEuMTQtMS43MSAyLjI4LTIuODQ5IDMuNDItNC41NThsMi4yODEtMi44NDktMi44NS0yLjI3OWMtMTEuOTc0LTkuNjg2LTI2LjIyOC0xNi41MjMtNDEuNjIyLTE5LjM3Mi0xNC44MjQtMi44NDktMjkuNjQ4LTIuMjc5LTQzLjMzMiAyLjI4IDEwLjI2My00NS4wMTIgNTAuMTc0LTc2LjkxOCA5Ny40OTctNzYuOTE4IDI2Ljc5NyAwIDUxLjg4NCAxMC4yNTYgNzAuNyAyOS4wNTggMTMuNjgzIDEzLjEwNCAyMi44MDYgMjkuNjI3IDI2Ljc5NyA0Ny44Ni04LjU1My0yLjg1LTE3LjY3NS0zLjk4OS0yNi43OTgtMy45ODloLTEuNzFjLTMuNDIxIDAtNi44NDIuNTctMTAuODMzLjU3aC0uNTdjLTEuMTQgMC0yLjg1MS41Ny0zLjk5MS41Ny0yLjI4LjU3LTMuOTkxLjU3LTYuMjcyIDEuMTM5bC0xLjcxLjU3LTUuMTMyIDEuNzA5aC0uNTdjLTMuOTkxIDEuMTQtNy40MTIgMi44NDktMTEuNDAzIDQuNTU4LTEuNzEuNTctMy40MjEgMS43MS01LjEzMiAyLjg0OWgtLjU3Yy04LjU1MiA1LjEyOC0xNi41MzQgMTEuMzk1LTIyLjgwNiAxOS4zNzJsLS41NyAxLjE0Yy0xLjcxIDIuMjc4LTIuODUgMy45ODctMy45OTEgNS4xMjctMS4xNCAxLjE0LTEuNzEgMi44NDktMi44NSA0LjU1OGwtLjU3MSAxLjE0Yy0xLjE0IDEuNzA5LTEuNzEgMy40MTgtMi4yOCA0LjU1OHYuNTdjLTEuNzExIDMuNDE4LTMuNDIyIDcuNDA2LTQuNTYyIDExLjM5NHYuNTdjLTIuODUgOS4xMTYtNC41NjEgMTguODAyLTQuNTYxIDI5LjA1OHYxMC44MjZjMCAxLjEzOS41NyAyLjg0OC41NyAzLjk4NyAyLjg1IDEzLjY3NSA5LjEyMiAyNi43NzkgMTguODE1IDM4Ljc0NGwuNTcuNTcuNTctLjU3YzMuOTkxLTQuNTU4IDEzLjExNC0xOC44MDIgMTQuMjU0LTI3LjM0OC00LjU2MS04LjU0Ny02Ljg0Mi0xOC4yMzMtNi44NDItMjcuMzQ5IDAtMzEuOTA2IDI1LjA4Ny01OC42ODUgNTcuNTg2LTYwLjM5NGgyLjI4YzEzLjExNC0uNTcgMjYuMjI4IDMuNDE5IDM3LjA2IDEwLjgyNWguNTcxTDI1NiAxMjcuMDU2di0uNTdjMC0zMy42MTYtMTMuMTE0LTY1LjUyMi0zNy42My04OS40NTJDMTk0LjQyMyAxMy4xMDQgMTYyLjQ5NCAwIDEyOC4yODUgMCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDA2LjQ4MUM1LjM5MS40ODYuMDA1IDUuODMxIDAgMTIuMzk5di4wM2wyLjA0MiAxLjE5LjAyOC0uMDE4YTUuOCA1LjggMCAwIDEgMy4zMDgtMS4wMnEuNTU2IDAgMS4wODUuMWwtLjAzNi0uMDA2YTUuNyA1LjcgMCAwIDEgMi44NzQgMS40M2wtLjAwNC0uMDAyLjM1LjMyNi4xOTgtLjQzNGMuMTkyLS40Mi40MTQtLjgxNC42Ni0xLjE3My4xLS4xNDQuMjA4LS4yOS4zMzItLjQ0NmwuMjA1LS4yNTctLjI1Mi0uMjExYTguMzMgOC4zMyAwIDAgMC0zLjgzNi0xLjgwN2wtLjA1Mi0uMDA4YTguNiA4LjYgMCAwIDAtNC4wOC4yNTFsLjA2LS4wMTZjLjk3Mi00LjI1NiA0LjcxNC03LjIyMyA5LjEzMy03LjIyNmE5LjMgOS4zIDAgMCAxIDYuNiAyLjcxMyA5LjIgOS4yIDAgMCAxIDIuNTA4IDQuNDk4IDguNCA4LjQgMCAwIDAtMi40OTgtLjM3OWgtLjE1NHEtLjUzMy4wMS0xLjAzNi4wNzhsLjA0NS0uMDA1LS4wNDIuMDA2YTggOCAwIDAgMC0uMzkuMDZsLS4xNy4wMzNhOCA4IDAgMCAwLS4zOTIuMDlsLS4xMzguMDM0YTkgOSAwIDAgMC0uNDgzLjE0NGwtLjAzLjAxYy0uMzU0LjEyLS43MDguMjY4LTEuMDUuNDRsLS4wMjcuMDEzYTggOCAwIDAgMC0uNDcuMjU2bC0uMDM1LjAyMmE4LjIgOC4yIDAgMCAwLTIuMTA4IDEuOGwtLjAxMS4wMTQtLjA3NS4wOTJhOCA4IDAgMCAwLS4zNzguNTAzYy0uMDg4LjEzLS4xNzcuMjY5LS4yODguNDUybC0uMDYuMTA0YTkgOSAwIDAgMC0uMjM0LjQzMmwtLjAxNi4wMjljLS4xNy4zNC0uMzE3LjY5OC0uNDQgMS4wNjNsLS4wMTcuMDUzYTggOCAwIDAgMC0uNDEgMi43MTZ2LS4wMDcuMTEyYTEyIDEyIDAgMCAwIC4wMjMuNDMxbC0uMDAyLS4wMzdhMTIgMTIgMCAwIDAgLjA0Mi40MTJsLjAwNS4wNDIuMDEzLjEwM3EuMDI3LjE5LjA2Mi4zNzhjLjI0MSAxLjI2Ni44NDUgMi41MzIgMS43NDUgMy42NmwuMDQxLjA1MS4wNDItLjA1Yy4zNTktLjQyNCAxLjI0OS0xLjc3IDEuMzI1LTIuNTc3di0uMDE1bC0uMDA2LS4wMTNhNS41NiA1LjU2IDAgMCAxLS42NC0yLjU5NWMwLTMuMDE2IDIuMzctNS41MjEgNS4zOTYtNS43MDJsLjItLjAwN2E1LjkzIDUuOTMgMCAwIDEgMy40NyAxLjAyNWwuMDI3LjAxOUwyNCAxMi40MTZ2LS4wM2ExMS43NyAxMS43NyAwIDAgMC0zLjUxLTguNDIzQTExLjk2IDExLjk2IDAgMCAwIDEyLjAwNy40OHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type CodecovLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Codecov, brand colour #F01F7A. */
export function CodecovLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Codecov", style, ...props }: CodecovLogoProps) {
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

export default CodecovLogo;
