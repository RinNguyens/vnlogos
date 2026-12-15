// stylelint logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NSI+PHBhdGggZD0iTTEyOS43IDI0My42YzI4LTEwMCAyNy4yLTEwMC41IDQ3LjUtMTcxLjlsNC44IDIuOGMyLjcgMS41IDQuOC4zIDQuOC0yLjh2LTM0TDE5Ny43IDBoMjEuOUwyNTYgMzMuN2wtMjQgMjAuN0wyNTAuMyA3NCAxMzAuOSAyNDMuNmMtLjUgMS0xLjMuOC0xLjIgMG0xMy0yMTUuN3ExLjkuMSAyIDEuM3YxNy40cS0uMiAxLjMtMiAxLjRoLTI5LjRjLTEgMC0yLS42LTItMS40VjI5LjJjMC0uNyAxLTEuMyAyLTEuM3ptMzYuNC0xOS4zLTMyLjQgMTguN3EuNi44LjYgMS45djE3LjVxMCAxLjQtMSAyLjNsMzIuOCAxOWMyLjIgMS4yIDQgLjIgNC0yLjRWMTAuOWMwLTIuNi0xLjctMy42LTQtMi4zbS03MC4zIDM4VjI5LjNxMC0xIC42LTJMNzcgOC42Yy0yLjMtMS4yLTQuMS0uMi00LjEgMi40djU0LjdjMCAyLjUgMS44IDMuNiA0IDIuM2wzMi45LTE5cS0xLTEtMS0yLjRtMTYuMyAxOTdoMS4yYy0yOC0xMDAtMjcuMi0xMDAuNS00Ny41LTE3MS45TDc0IDc0LjVjLTIuNyAxLjUtNC44LjMtNC44LTIuOHYtMzRMNTguMyAwSDM2LjRMMCAzMy43bDI0IDIwLjdMNS43IDc0em0yLTE1OS4yYTguOCA4LjggMCAxIDAgMC0xNy43IDguOCA4LjggMCAwIDAgMCAxNy43bTAgNTIuNmE4LjggOC44IDAgMSAwIDAtMTcuNyA4LjggOC44IDAgMCAwIDAgMTcuN20wIDUyLjZhOC44IDguOCAwIDEgMCAwLTE3LjcgOC44IDguOCAwIDAgMCAwIDE3LjciLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NSI+PHBhdGggZD0iTTEyOS43IDI0My42YzI4LTEwMCAyNy4yLTEwMC41IDQ3LjUtMTcxLjlsNC44IDIuOGMyLjcgMS41IDQuOC4zIDQuOC0yLjh2LTM0TDE5Ny43IDBoMjEuOUwyNTYgMzMuN2wtMjQgMjAuN0wyNTAuMyA3NCAxMzAuOSAyNDMuNmMtLjUgMS0xLjMuOC0xLjIgMG0xMy0yMTUuN3ExLjkuMSAyIDEuM3YxNy40cS0uMiAxLjMtMiAxLjRoLTI5LjRjLTEgMC0yLS42LTItMS40VjI5LjJjMC0uNyAxLTEuMyAyLTEuM3ptMzYuNC0xOS4zLTMyLjQgMTguN3EuNi44LjYgMS45djE3LjVxMCAxLjQtMSAyLjNsMzIuOCAxOWMyLjIgMS4yIDQgLjIgNC0yLjRWMTAuOWMwLTIuNi0xLjctMy42LTQtMi4zbS03MC4zIDM4VjI5LjNxMC0xIC42LTJMNzcgOC42Yy0yLjMtMS4yLTQuMS0uMi00LjEgMi40djU0LjdjMCAyLjUgMS44IDMuNiA0IDIuM2wzMi45LTE5cS0xLTEtMS0yLjRtMTYuMyAxOTdoMS4yYy0yOC0xMDAtMjcuMi0xMDAuNS00Ny41LTE3MS45TDc0IDc0LjVjLTIuNyAxLjUtNC44LjMtNC44LTIuOHYtMzRMNTguMyAwSDM2LjRMMCAzMy43bDI0IDIwLjdMNS43IDc0em0yLTE1OS4yYTguOCA4LjggMCAxIDAgMC0xNy43IDguOCA4LjggMCAwIDAgMCAxNy43bTAgNTIuNmE4LjggOC44IDAgMSAwIDAtMTcuNyA4LjggOC44IDAgMCAwIDAgMTcuN20wIDUyLjZhOC44IDguOCAwIDEgMCAwLTE3LjcgOC44IDguOCAwIDAgMCAwIDE3LjciLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMy40Mi41NSAwIDMuN2wyLjI0IDEuOTQtMS43IDEuODNMMTEuNzMgMjMuNGguMTJDOS4yIDE0LjAxIDkuMjkgMTMuOTYgNy4zOSA3LjI3bC0uNDUuMjZjLS4yNS4xNS0uNDYuMDMtLjQ2LS4yNlY0LjA4TDUuNDcuNTV6bTE1LjExIDAtMS4wMSAzLjUzdjMuMmMwIC4yOC0uMi40LS40NS4yNmwtLjQ2LS4yN2MtMS45IDYuNy0xLjgyIDYuNzQtNC40NSAxNi4xMi0uMDEuMDcuMDYuMS4xMiAwTDIzLjQ1IDcuNWwtMS43LTEuODRMMjQgMy43MSAyMC41OS41NXptLTExLjUuNzVxLS4xOCAwLS4yLjI3VjYuN2MwIC4yNC4xOC4zNC4zOC4yMmwzLjA3LTEuNzhhLjMuMyAwIDAgMS0uMDgtLjIyVjMuM3EwLS4xLjA1LS4xOUw3LjIyIDEuMzZhLjMuMyAwIDAgMC0uMTgtLjA1bTkuOTQgMGEuMy4zIDAgMCAwLS4xOC4wNUwxMy43NiAzLjFhLjMuMyAwIDAgMSAuMDUuMTl2MS42M2EuMy4zIDAgMCAxLS4wOS4yM2wzLjA3IDEuNzdjLjIxLjEyLjM4LjAyLjM4LS4yMlYxLjU3cS0uMDEtLjI1LS4yLS4yN3ptLTYuMzUgMS44NnEtLjE2LjAxLS4xOC4xM3YxLjYzcS4wMi4xMi4xOC4xM2gyLjc2Yy4xIDAgLjE5LS4wNi4xOS0uMTNWMy4zYzAtLjA3LS4wOS0uMTMtLjE5LS4xM3ptMS4zIDMuNjRhLjgzLjgzIDAgMCAwLS44My44My44My44MyAwIDAgMCAuODMuODMuODMuODMgMCAwIDAgLjgzLS44My44My44MyAwIDAgMC0uODMtLjgzbS0uMDEgNC45M2EuODMuODMgMCAwIDAtLjgyLjgzLjgzLjgzIDAgMCAwIC44My44My44My44MyAwIDAgMCAuODItLjgzLjgzLjgzIDAgMCAwLS44Mi0uODN6bTAgNC45M2EuODMuODMgMCAwIDAtLjgyLjgzLjgzLjgzIDAgMCAwIC44My44My44My44MyAwIDAgMCAuODMtLjgzLjgzLjgzIDAgMCAwLS44My0uODN6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type StylelintLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** stylelint, brand colour #263238. */
export function StylelintLogo({ size = 48, variant = "icon", color = "currentColor", alt = "stylelint", style, ...props }: StylelintLogoProps) {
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

export default StylelintLogo;
