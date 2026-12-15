// Wagtail logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxNiI+PHBhdGggZD0iTTIxNC44IDQ2LjNhNi41IDYuNSAwIDEgMCAwLTEzIDYuNSA2LjUgMCAwIDAgMCAxM204LjIgNTZzLTguMi00MS41LTYyLjItMzAuM2MtNS42LTE4LjctNC42LTMyLjUgNy40LTQ1LjJDMTg0LjYgOS41IDIxMCAxOSAyMTAgMTlWNC44QTYzIDYzIDAgMCAwIDE4MyAwYy0zNC43IDAtNTQgMjYtNjIuMiA0My41TDIzIDIyMy4zbDI3LjUtNS4zTDAgMzE1LjVsMzUuMy02LjIgMjctNzYuOGM3Ni41IDAgMTc0LjUtMjcuNSAxNjAuNy0xMzAuMm0zMy0zNC44LTIxLjUtMjAuNy0xNyAyMC43ek03NSAyMTAuM2w3LTEuNnE2LjktMS41IDE4LjMtNC40IDUuNi0xLjYgMTItMy44dDEzLTVhMTExIDExMSAwIDAgMCAyNi4yLTE1cTEuNS0xIDMtMi41bDMtMi41cTIuOC0yLjUgNS41LTUuNSAyLjYtMi42IDQuOC01LjdsMi4yLTMgMS0xLjYgMS0xLjQgMS44LTNxLjYtMS41IDEuNy0zbC44LTEuNi43LTEuNHEuOC0xLjUgMS4zLTNsMi4yLTYgMS44LTUuOGMuOC0yLjguNy0zLjcgMS4yLTUuMmwuOC01IC40LTQuMy42LTMuNy4yLTcgNCAuMi0uNSA3LjMtLjUgMy43cS0uMSAyLjMtLjcgNC41LS42IDIuNC0xIDVsLTEuNiA1LjVxLS44IDIuOS0yIDYtMSAzLTIuNCA2LjNsLTEuNiAzLS43IDEuNC0uNyAxLjZxLTEgMS40LTEuOCAzLjJsLTIgM3EtLjQuOC0xIDEuNWwtMSAxLjUtMi4yIDNjLTEuOCAyLTMuMyA0LTUuMyA1LjgtMS43IDItMy43IDMuNC01LjcgNS40bC0zIDIuNi0zLjMgMi4yYTE0NiAxNDYgMCAwIDEtMTMuMiA4LjMgMTY3IDE2NyAwIDAgMS0yNyAxMC43cS02LjQgMi0xMi4zIDMuM2MtNy41IDEuNy0xNCAzLjItMTguNSA0LTQgMS40LTYuNSAyLTYuNSAyIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxNiI+PHBhdGggZD0iTTIxNC44IDQ2LjNhNi41IDYuNSAwIDEgMCAwLTEzIDYuNSA2LjUgMCAwIDAgMCAxM204LjIgNTZzLTguMi00MS41LTYyLjItMzAuM2MtNS42LTE4LjctNC42LTMyLjUgNy40LTQ1LjJDMTg0LjYgOS41IDIxMCAxOSAyMTAgMTlWNC44QTYzIDYzIDAgMCAwIDE4MyAwYy0zNC43IDAtNTQgMjYtNjIuMiA0My41TDIzIDIyMy4zbDI3LjUtNS4zTDAgMzE1LjVsMzUuMy02LjIgMjctNzYuOGM3Ni41IDAgMTc0LjUtMjcuNSAxNjAuNy0xMzAuMm0zMy0zNC44LTIxLjUtMjAuNy0xNyAyMC43ek03NSAyMTAuM2w3LTEuNnE2LjktMS41IDE4LjMtNC40IDUuNi0xLjYgMTItMy44dDEzLTVhMTExIDExMSAwIDAgMCAyNi4yLTE1cTEuNS0xIDMtMi41bDMtMi41cTIuOC0yLjUgNS41LTUuNSAyLjYtMi42IDQuOC01LjdsMi4yLTMgMS0xLjYgMS0xLjQgMS44LTNxLjYtMS41IDEuNy0zbC44LTEuNi43LTEuNHEuOC0xLjUgMS4zLTNsMi4yLTYgMS44LTUuOGMuOC0yLjguNy0zLjcgMS4yLTUuMmwuOC01IC40LTQuMy42LTMuNy4yLTcgNCAuMi0uNSA3LjMtLjUgMy43cS0uMSAyLjMtLjcgNC41LS42IDIuNC0xIDVsLTEuNiA1LjVxLS44IDIuOS0yIDYtMSAzLTIuNCA2LjNsLTEuNiAzLS43IDEuNC0uNyAxLjZxLTEgMS40LTEuOCAzLjJsLTIgM3EtLjQuOC0xIDEuNWwtMSAxLjUtMi4yIDNjLTEuOCAyLTMuMyA0LTUuMyA1LjgtMS43IDItMy43IDMuNC01LjcgNS40bC0zIDIuNi0zLjMgMi4yYTE0NiAxNDYgMCAwIDEtMTMuMiA4LjMgMTY3IDE2NyAwIDAgMS0yNyAxMC43cS02LjQgMi0xMi4zIDMuM2MtNy41IDEuNy0xNCAzLjItMTguNSA0LTQgMS40LTYuNSAyLTYuNSAyIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuMTggMGMtMi42NCAwLTQuMSAxLjk3LTQuNzMgMy4zMUw0LjAyIDE2Ljk3bDIuMS0uMzlMMi4yNiAyNGwyLjctLjQ4IDIuMDMtNS44NGM1LjgyIDAgMTMuMjgtMi4wOSAxMi4yNC05LjkgMCAwLS42My0zLjE2LTQuNzQtMi4zLS40Mi0xLjQzLS4zNC0yLjQ4LjU2LTMuNDQgMS4yNS0xLjMyIDMuMTktLjYgMy4xOS0uNlYuMzVBNSA1IDAgMCAwIDE2LjE4IDBtMi40MiAyLjUyYS41LjUgMCAxIDAgMCAxIC41LjUgMCAwIDAgMC0xbTEuNSAxLjAzLTEuMyAxLjU4aDIuOTR6bS0zLjczIDQuOGguM2wtLjAzLjU1LS4wNC4zLS4wNS4zMy0uMDguMzgtLjEuNDItLjE0LjQ1LS4yLjQ3LS4xLjI0LS4wNi4xMi0uMDcuMTItLjEzLjI0LS4xNS4yMy0uMDguMTItLjA5LjExLS4xNy4yM3EtLjE5LjIzLS4zOS40NC0uMi4yMi0uNDMuNDFsLS4yMy4yLS4yNC4xN2E4IDggMCAwIDEtMS4wMS42M3EtLjUyLjI3LTEuMDUuNDctLjUyLjItMSAuMzZhMTggMTggMCAwIDEtMi4zMy41NmwtLjU0LjEuNTMtLjExIDEuNC0uMzVhMTYgMTYgMCAwIDAgMS45LS42NHEuNTItLjIxIDEuMDMtLjVhOCA4IDAgMCAwIC45OC0uNjRsLjIzLS4xOC4yMi0uMi40LS40cS4xOS0uMi4zOC0uNDRsLjE2LS4yMi4wOC0uMTIuMDctLjExLjE0LS4yMy4xMy0uMjQuMDYtLjExLjA1LS4xMi4xLS4yM3EuMS0uMjQuMTctLjQ2bC4xMy0uNDMuMS0uNDEuMDYtLjM3LjA0LS4zMy4wMy0uMjh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type WagtailLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Wagtail, brand colour #43B1B0. */
export function WagtailLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Wagtail", style, ...props }: WagtailLogoProps) {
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

export default WagtailLogo;
