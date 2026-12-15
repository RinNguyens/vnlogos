// Drift logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDExNyI+PHBhdGggZmlsbD0iIzExMSIgZD0iTTMxMC40LjVjMS43LjMgMi4zIDIgMS40IDMuMmwtLjIuMy0uMS4zLS4yLjMtMjkgMzIuOC0xIC44Yy0xIDEuNSAwIDMuMiAyLjEgMy41SDI5NWMyIC4zIDMgMiAyIDMuNWwtLjguOUwyNzUgNzBsLS45IDFjLS44IDEuNC4zIDMuMSAyIDMuMWg3LjlhMyAzIDAgMCAxIDIuNiAxLjVxLjYgMS4zLS42IDIuM2wtLjYuNi00OS4zIDM3LS44IDFxLTEgLjMtMS41IDBhMiAyIDAgMCAxLS42LTEuMmwuMy0uOSAxMy43LTI3LjguMi0uOWMxLTEuNyAwLTMuNS0yLTMuOGgtMTEuNmMtMS43LS4zLTIuNi0xLjctMi0yLjlsLjYtLjhMMjQ5LjIgNTBzLjMtLjMuMy0uNmMuOC0xLjctLjMtMy4yLTIuMy0zLjJoLTExYTIuNSAyLjUgMCAwIDEtMi43LTJxLS4yLS45LjYtMS43bDUuMi05IDE3LjEtMjkuOS4zLS42YTUgNSAwIDAgMSA0LjQtMi4zbDQ3LjgtLjN6TTE4My45LjVjMjYuNCAwIDQwLjMgMTggNDAuMyAzOS41QTM3IDM3IDAgMCAxIDIwNCA3NC44bDIwLjMgNDAuNmgtMzguNXYuM2wtMTUuMS0zNS4xaC0xMi44djM1aC0zNFYuN3ptMjIxLjMgMFYzMUgzNTR2MTUuM2g1MC4ydjMwLjVIMzU0djM4LjloLTM0LjJWLjV6TTUxMiAuNVYzMWgtMzAuNXY4NC43aC0zMy45VjMxaC0zMC4yVi41ek01MC41LjVjMzUuNyAwIDYyIDIwLjYgNjIgNTcuNCAwIDM2LjktMjYuMyA1Ny44LTYxLjcgNTcuOEgwVi41em0uMyAzMC41SDM0LjJ2NTQuMmgxNi4zQTI2LjMgMjYuMyAwIDAgMCA3Ny43IDU4YzAtMTUuNy04LjctMjctMjctMjdtMTI4IDBIMTU4djIyLjloMjAuNmM1LjggMCAxMS0zLjUgMTEtMTEuNiAwLTcuOC01LjUtMTEuMy0xMS0xMS4zIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDExNyI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTMxMC4zOS41MmMxLjc0LjI5IDIuMzIgMi4wMyAxLjQ1IDMuMTlxLS4xNC4xNS0uMjEuMjlsLS4xNS4yOWExIDEgMCAwIDEtLjIyLjI5bC0yOS4wMSAzMi43OC0uODYuODdjLTEuMTcgMS40NSAwIDMuMTkgMi4wMiAzLjQ4aDExLjZjMi4wNC4yOSAyLjkgMi4wMyAyLjA0IDMuNDhsLS44Ny44N0wyNzUgNzAuMTRsLS44Ny44N2MtLjg3IDEuNDUuMjkgMy4xOSAyLjAzIDMuMTlIMjg0YTMgMyAwIDAgMSAyLjYxIDEuNDVjLjMuODcuMyAxLjc0LS41OCAyLjMybC0uNTguNTgtNDkuMzEgMzcuMTMtLjg3Ljg3Yy0uNTguMy0xLjE2LjMtMS40NSAwYTIuMiAyLjIgMCAwIDEtLjU4LTEuMTZjMC0uMjkuMjktLjg3LjI5LS44N2wxMy42My0yNy44NC4yOS0uODhjLjg3LTEuNzQgMC0zLjQ4LTIuMDMtMy43N2gtMTEuNmMtMS43NC0uMjktMi42LTEuNzQtMi4wMy0yLjkuMy0uMjkuNTktLjg3LjU5LS44N2wxNi44MS0yOC4xNHMuMy0uMy4zLS41OGMuODctMS43NC0uMy0zLjItMi4zMi0zLjJoLTExLjAyYTIuNTQgMi41NCAwIDAgMS0yLjYyLTIuMDJjMC0uNTggMC0xLjE2LjU4LTEuNzRsNS4yMy05IDE3LjExLTI5Ljg3LjI5LS41OGE0LjggNC44IDAgMCAxIDQuMzUtMi4zMmw0Ny44Ny0uM3ptLTEyNi40OCAwYzI2LjQgMCA0MC4zMyAxNy45OSA0MC4zMyAzOS40NSAwIDE5LjczLTExLjMyIDMwLjQ2LTIwLjMgMzQuOGwyMC4zIDQwLjYyaC0zOC41OHYuM2wtMTUuMDktMzUuMTFoLTEyLjc2djM1LjFoLTMzLjk1Vi41MnptMjIxLjM0IDB2MzAuNDVIMzUzLjl2MTUuMzdoNTAuMTlWNzYuOEgzNTMuOXYzOC44N2wtMzQuMjMuMDFWLjUxek01MTIgLjUxdjMwLjQ1aC0zMC40NnY4NC43MUg0NDcuNnYtODQuN2gtMzAuMTdWLjUyek01MC40OC41MmMzNS42NyAwIDYyLjA4IDIwLjU5IDYyLjA4IDU3LjQzcy0yNi40IDU3LjcyLTYxLjc5IDU3LjcySDBWLjUyem0uMjkgMzAuNDVIMzQuMjN2NTQuMjVoMTYuMjRjMTcuMTIgMCAyNy4yNy0xMi43NiAyNy4yNy0yNy4yNyAwLTE1LjY2LTguNy0yNi45OC0yNi45OC0yNi45OG0xMjcuOTMgMGgtMjAuNlY1My45aDIwLjZjNS44IDAgMTEuMDMtMy40NyAxMS4wMy0xMS42IDAtNy44My01LjUyLTExLjMxLTExLjAzLTExLjMxIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDExNyI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMzEwLjQuNWMxLjcuMyAyLjMgMiAxLjQgMy4ybC0uMi4zLS4xLjMtLjIuMy0yOSAzMi44LTEgLjhjLTEgMS41IDAgMy4yIDIuMSAzLjVIMjk1YzIgLjMgMyAyIDIgMy41bC0uOC45TDI3NSA3MGwtLjkgMWMtLjggMS40LjMgMy4xIDIgMy4xaDcuOWEzIDMgMCAwIDEgMi42IDEuNXEuNiAxLjMtLjYgMi4zbC0uNi42LTQ5LjMgMzctLjggMXEtMSAuMy0xLjUgMGEyIDIgMCAwIDEtLjYtMS4ybC4zLS45IDEzLjctMjcuOC4yLS45YzEtMS43IDAtMy41LTItMy44aC0xMS42Yy0xLjctLjMtMi42LTEuNy0yLTIuOWwuNi0uOEwyNDkuMiA1MHMuMy0uMy4zLS42Yy44LTEuNy0uMy0zLjItMi4zLTMuMmgtMTFhMi41IDIuNSAwIDAgMS0yLjctMnEtLjItLjkuNi0xLjdsNS4yLTkgMTcuMS0yOS45LjMtLjZhNSA1IDAgMCAxIDQuNC0yLjNsNDcuOC0uM3pNMTgzLjkuNWMyNi40IDAgNDAuMyAxOCA0MC4zIDM5LjVBMzcgMzcgMCAwIDEgMjA0IDc0LjhsMjAuMyA0MC42aC0zOC41di4zbC0xNS4xLTM1LjFoLTEyLjh2MzVoLTM0Vi43em0yMjEuMyAwVjMxSDM1NHYxNS4zaDUwLjJ2MzAuNUgzNTR2MzguOWgtMzQuMlYuNXpNNTEyIC41VjMxaC0zMC41djg0LjdoLTMzLjlWMzFoLTMwLjJWLjV6TTUwLjUuNWMzNS43IDAgNjIgMjAuNiA2MiA1Ny40IDAgMzYuOS0yNi4zIDU3LjgtNjEuNyA1Ny44SDBWLjV6bS4zIDMwLjVIMzQuMnY1NC4yaDE2LjNBMjYuMyAyNi4zIDAgMCAwIDc3LjcgNThjMC0xNS43LTguNy0yNy0yNy0yN20xMjggMEgxNTh2MjIuOWgyMC42YzUuOCAwIDExLTMuNSAxMS0xMS42IDAtNy44LTUuNS0xMS4zLTExLTExLjMiLz48L3N2Zz4K\") center / contain no-repeat";

export type DriftLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Drift. */
export function DriftLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Drift", style, ...props }: DriftLogoProps) {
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

export default DriftLogo;
