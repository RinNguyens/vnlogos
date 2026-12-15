// Headless UI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkhlYWRsZXNzIFVJPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImhlYWRsZXNzdWktYSIgeDE9IjM1Ljg3JSIgeDI9IjYwLjMxJSIgeTE9IjcuMjIlIiB5Mj0iMTE1Ljk5JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzY2ZTNmZiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzcwNjRmOSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJoZWFkbGVzc3VpLWIiIHgxPSIzOS4xNyUiIHgyPSI1NS4wNSUiIHkxPSIwJSIgeTI9Ijk5LjE4JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzY2ZTNmZiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzcwNjRmOSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjaGVhZGxlc3N1aS1hKSIgZD0ibTUwLjcgMTU5LjA5IDE1Ni4yMi01Mi4xNWMtMy4xMi0xOS41My01LjM0LTMyLjU3LTcuOTItNDIuNTItMi43OC0xMC43LTQuOTgtMTMuNTctNS44NC0xNC41NmEzMC41IDMwLjUgMCAwIDAtMTAuOTgtNy45N2MtMS4yMS0uNTItNC42Mi0xLjczLTE1LjY1LTEuMDctMTEuNjcuNy0yNi45OSAzLjA5LTUxLjI0IDYuOTNTNzUuNzMgNTQuMDYgNjQuNDIgNTdjLTEwLjcgMi43OC0xMy41OCA0Ljk5LTE0LjU3IDUuODVhMzAuNiAzMC42IDAgMCAwLTcuOTYgMTAuOTdjLS41MiAxLjIyLTEuNzMgNC42My0xLjA3IDE1LjY2LjcgMTEuNjcgMy4xIDI2Ljk5IDYuOTMgNTEuMjQgMS4wOCA2LjggMi4wNCAxMi44OCAyLjk1IDE4LjM4Ii8+PHBhdGggZmlsbD0idXJsKCNoZWFkbGVzc3VpLWIpIiBkPSJNNy42MyAxNDcuMDZDLjIgMTAwLjE0LTMuNTMgNzYuNjggNC41MyA1Ny44NWE3MSA3MSAwIDAgMSAxOC42LTI1LjZDMzguNTUgMTguNzcgNjIgMTUuMDYgMTA4LjkzIDcuNjJzNzAuMzgtMTEuMTUgODkuMjMtMy4xYTcxIDcxIDAgMCAxIDI1LjYgMTguNmMxMy40NyAxNS40MiAxNy4xOSAzOC44OCAyNC42MSA4NS44IDcuNDQgNDYuOTMgMTEuMTUgNzAuNCAzLjEgODkuMjJhNzEgNzEgMCAwIDEtMTguNiAyNS42Yy0xNS40MSAxMy40OC0zOC44OCAxNy4yLTg1LjggMjQuNjItNDYuOTIgNy40NC03MC4zOCAxMS4xNS04OS4yMiAzLjFhNzEgNzEgMCAwIDEtMjUuNi0xOC42QzE4Ljc5IDIxNy40NiAxNS4wOCAxOTQgNy42NCAxNDcuMDh6bTgyLjc2IDgzLjMzYzEyLjU2LS43NiAyOC43NS0zLjMgNTIuNy03LjEgMjMuOTYtMy43OCA0MC4xMi02LjM4IDUyLjMyLTkuNTQgMTEuOC0zLjA2IDE3LjI0LTYuMDUgMjAuNzYtOS4xMmE0NiA0NiAwIDAgMCAxMS45NS0xNi40NmMxLjg0LTQuMjkgMy0xMC4zOCAyLjI2LTIyLjU2LS43Ni0xMi41Ni0zLjMtMjguNzUtNy4wOS01Mi43cy02LjM4LTQwLjEzLTkuNTQtNTIuMzJjLTMuMDctMTEuOC02LjA2LTE3LjI1LTkuMTItMjAuNzZhNDYgNDYgMCAwIDAtMTYuNDYtMTEuOTVjLTQuMjktMS44NC0xMC4zOS0zLTIyLjU3LTIuMjctMTIuNTYuNzYtMjguNzQgMy4zLTUyLjcgNy4xLTIzLjk1IDMuOC00MC4xMiA2LjM4LTUyLjMgOS41NC0xMS44MiAzLjA2LTE3LjI2IDYuMDUtMjAuNzcgOS4xMmE0NiA0NiAwIDAgMC0xMS45NiAxNi40NmMtMS44MyA0LjI4LTIuOTkgMTAuMzgtMi4yNSAyMi41Ni43NiAxMi41NyAzLjI5IDI4Ljc1IDcuMDkgNTIuN3M2LjM4IDQwLjEzIDkuNTQgNTIuMzJjMy4wNiAxMS44IDYuMDUgMTcuMjUgOS4xMiAyMC43NmE0NiA0NiAwIDAgMCAxNi40NiAxMS45NWM0LjI5IDEuODQgMTAuMzggMyAyMi41NyAyLjI3eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNC40OCAxMy4yYTU3IDU3IDAgMCAxLS42NS00LjgxYy0uMDYtMS4wNC4wNS0xLjM2LjEtMS40N3EuMjYtLjYuNzQtMS4wM2MuMS0uMDguMzctLjI5IDEuMzctLjU1IDEuMDYtLjI3IDIuNS0uNSA0Ljc3LS44NnMzLjctLjU5IDQuOC0uNjVjMS4wNC0uMDcgMS4zNi4wNSAxLjQ3LjFxLjYuMjUgMS4wMy43NGMuMDguMS4yOS4zNi41NSAxLjM3LjI0LjkzLjQ1IDIuMTUuNzQgMy45OUw0Ljc1IDE0Ljkyem0tMy43Ny42Qy4wMSA5LjQtLjMzIDcuMi40MyA1LjQzYTcgNyAwIDAgMSAxLjc0LTIuNEMzLjYgMS43NiA1LjggMS40MSAxMC4yLjcyYzQuNC0uNyA2LjYtMS4wNSA4LjM3LS4zcTEuNC42MSAyLjQgMS43NWMxLjI2IDEuNDQgMS42IDMuNjQgMi4zIDguMDRzMS4wNSA2LjYuMyA4LjM3YTcgNyAwIDAgMS0xLjc1IDIuNGMtMS40NCAxLjI2LTMuNjQgMS42MS04LjA0IDIuMy00LjQuNy02LjYgMS4wNS04LjM3LjNhNyA3IDAgMCAxLTIuNC0xLjc0Yy0xLjI2LTEuNDUtMS42LTMuNjUtMi4zLTguMDV6bTcuNzYgNy44MWMxLjE4LS4wNyAyLjctLjMgNC45NC0uNjZzMy43Ny0uNiA0LjktLjlhNC42IDQuNiAwIDAgMCAxLjk2LS44NSA0IDQgMCAwIDAgMS4xMi0xLjU1Yy4xNy0uNC4yOC0uOTcuMi0yLjExLS4wNi0xLjE4LS4zLTIuNy0uNjYtNC45NS0uMzUtMi4yNC0uNi0zLjc2LS45LTQuOWE0LjYgNC42IDAgMCAwLS44NS0xLjk1IDQgNCAwIDAgMC0xLjU0LTEuMTJjLS40LS4xNy0uOTctLjI4LTIuMTEtLjIxLTEuMTguMDctMi43LjMtNC45NC42NnMtMy43Ny42LTQuOTEuOWE1IDUgMCAwIDAtMS45NS44NSA0IDQgMCAwIDAtMS4xMiAxLjU1Yy0uMTcuNC0uMjguOTctLjIgMi4xMS4wNiAxLjE4LjMgMi43LjY2IDQuOTVzLjYgMy43Ni45IDQuOWMuMjggMS4xLjU2IDEuNjIuODUgMS45NXEuNjQuNzMgMS41NCAxLjEyYy40LjE3Ljk3LjI4IDIuMTIuMjFaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type HeadlessuiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Headless UI, brand colour #66E3FF. */
export function HeadlessuiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Headless UI", style, ...props }: HeadlessuiLogoProps) {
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

export default HeadlessuiLogo;
