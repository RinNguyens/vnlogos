// EBANX logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDk0Ij48dGl0bGU+RWJhbng8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMDUxZmYiIGQ9Ik0zNTUuNTkgMGM2LjY2IDAgMTMuNzYgMi4yOSAyMC41NiA2LjM2bDEuMTMuNyA0OC4zNyAzMC43OUw0ODAuODkuOTNoMjhMNDQwIDQ2Ljk4bDcyIDQ1Ljg0aC0zMC43N2wtNTcuNi0zNi42Ni01NC44IDM2LjY2aC0yOC4wNWw2OC40Ny00NS44LTQyLjk5LTI3LjM2Yy0zLjIxLTIuMDYtNi4zLTMuNzctMTAuMS00bC0uODItLjAyYy02LjU1IDAtMTIuMTkgNC4yNi0xMi41IDEyLjg2bC0uMDIuNzdWNjguNWMwIDE2LjY3LTcuNjcgMjUuMi0yMS42IDI1LjItOC4xOCAwLTE1LjE2LTMuNjUtMjEuNzgtMTAuODFsLS43My0uODEtNTYuODgtNjMuODRjLTEuOS0yLjAxLTMuMzUtMi42NS00Ljk1LTIuNjUtMi42OCAwLTQuNzkgMS43LTQuOTggNS4yOWwtLjAyLjU1djUxLjE0YzAgMTQuMTItNy4yOCAyMS4xMy0xOS40MSAyMS4xMy02LjcgMC0xMi40Ni0yLjgtMTYuNjUtOGwtLjUzLS42OC05Ljk0LTEzLjM0aC00Ni4yMXYyMS4xNGgtMTYuMzZWMjEuNjdDMTIyLjc4IDcuNiAxMzAuNCAwIDE0Mi4zOCAwYzUuMjIgMCAxMS4wNyAxLjc5IDE3LjEyIDkuNWwuNi44IDQ5LjEyIDY1Ljg1YzEuMDEgMS4zMiAyLjEzIDEuOTEgMy4yNSAxLjkxIDEuNTggMCAyLjg3LTEuMSAzLjA0LTMuMjlsLjAyLS40OHYtNTAuOUMyMTUuNTMgNy43NSAyMjUuMDkgMCAyMzYuNDkgMGM3LjU2IDAgMTQuMTggMy43NiAxOS4zIDkuMmwuNi42NiA1Ny41IDY0LjYyYzIuNDMgMi42NSA0LjY3IDMuNjggNi43IDMuNjggMy4yIDAgNS42Ni0yLjMgNS44Ni02LjI3bC4wMi0uNTVWMzAuODlDMzI2LjQ3IDkuOTEgMzM4LjIgMCAzNTUuNTkgME0xNDEuODYgMTUuNjRjLTEuMzIgMC0yLjU2LjktMi43IDMuMTZsLS4wMi40N3YzNy43aDM1LjI0bC0yOS40Ny0zOS41MmMtLjg2LTEuMTMtMS42NC0xLjY4LTIuNjYtMS44ek04MC4zMi45NGMxOC4wNSAwIDI3LjYgOS44IDI3LjYgMjMuMzggMCA4LjI3LTQuNTMgMTUuMjctMTEuOTMgMTkuNmwtLjIzLjEzLjMuMTJjOS45MiA0LjIyIDE0Ljg4IDExLjUgMTQuODggMjEuMDQgMCAxNS4xNS0xMC43NyAyNy42LTMwLjA5IDI3LjZINDcuMjdWLjk0ek03Ni42MyA1My4zSDYzLjY3djIzLjg4aDEyLjk2YzEyLjUyIDAgMTcuNDctNS42NCAxNy40Ny0xMi41NiAwLTYuOTEtNS4wNS0xMS4zMi0xNy40Ny0xMS4zMm0uMzktMzYuNzhINjMuNjdWMzguNmgxMS44NGMxMC4zOSAwIDE2LjM2LTQuNjEgMTYuMzYtMTEuNDggMC02LjMyLTQuNDctMTAuNTktMTQuODUtMTAuNTlNMzQuNTUuOTN2MTUuNmgtMTguMnYyMi4wNmgxNi40djE0LjdoLTE2LjR2MjMuODloMTguMnYxNS42NEgwVi45M3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDk0Ij48dGl0bGU+RWJhbng8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTM1NS42IDBhNDAgNDAgMCAwIDEgMjAuNSA2LjRsMS4yLjcgNDguNCAzMC43TDQ4MC45IDFoMjhsLTY5IDQ2TDUxMiA5M2gtMzAuOGwtNTcuNi0zNi43LTU0LjggMzYuNmgtMjhMNDA5LjMgNDdsLTQzLTI3LjNhMjEgMjEgMCAwIDAtMTAuMS00aC0uOWMtNi41IDAtMTIuMSA0LjItMTIuNSAxMi44djQwYzAgMTYuNy03LjYgMjUuMi0yMS42IDI1LjItOC4yIDAtMTUuMS0zLjYtMjEuOC0xMC44bC0uNy0uOC01Ni45LTYzLjljLTEuOS0yLTMuMy0yLjYtNS0yLjYtMi42IDAtNC43IDEuNy00LjkgNS4zdjUxLjdjMCAxNC03LjMgMjEuMS0xOS40IDIxLjFxLTEwLjItLjEtMTYuNy04bC0uNS0uNy0xMC0xMy4zaC00Ni4ydjIxLjFoLTE2LjNWMjEuN2MwLTE0LjEgNy42LTIxLjcgMTkuNi0yMS43IDUuMiAwIDExIDEuOCAxNyA5LjVsLjcuOEwyMDkuMiA3NnExLjYgMiAzLjMgMiAyLjYgMCAzLTMuM1YyMy4zYzAtMTUuNiA5LjYtMjMuMyAyMS0yMy4zIDcuNiAwIDE0LjIgMy44IDE5LjMgOS4ybC42LjcgNTcuNSA2NC42cTMuNiAzLjggNi43IDMuN2MzLjIgMCA1LjYtMi4zIDUuOS02LjN2LTQxYzAtMjEgMTEuNy0zMC45IDI5LTMwLjlNMTQyIDE1LjZjLTEuNCAwLTIuNiAxLTIuNyAzLjJWNTdoMzUuMkwxNDUgMTcuNXEtMS4xLTEuNy0yLjctMS44ek04MC4zIDFjMTggMCAyNy42IDkuOCAyNy42IDIzLjQgMCA4LjMtNC41IDE1LjMtMTIgMTkuNmwtLjEuMmguM3ExNC44IDYuNiAxNC44IDIxLjFjMCAxNS4yLTEwLjcgMjcuNi0zMCAyNy42SDQ3LjNWMXptLTMuNyA1Mi40aC0xM3YyMy45aDEzYzEyLjYgMCAxNy41LTUuNyAxNy41LTEyLjZzLTUtMTEuMy0xNy41LTExLjNtLjQtMzYuOEg2My43djIyaDExLjhDODYgMzguNiA5MiAzNCA5MiAyNy4yYzAtNi4zLTQuNS0xMC42LTE0LjktMTAuNk0zNC42IDF2MTUuNkgxNi40djIyaDE2LjR2MTQuOEgxNi40djIzLjloMTguMnYxNS42SDBWMXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type EbanxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** EBANX, brand colour #0051FF. */
export function EbanxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "EBANX", style, ...props }: EbanxLogoProps) {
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

export default EbanxLogo;
