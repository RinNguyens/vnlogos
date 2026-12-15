// dbt logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPmRidDwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmNjk0YSIgZD0iTTI0NS4xMiAxMC42NUEzNS43IDM1LjcgMCAwIDEgMjU2IDMyLjRjMCAzLjQ3LS45MyA1Ljc4LTMuMDEgMTAuMThzLTI3Ljc3IDQ4Ljg0LTM1LjQxIDYxLjFhNDYuNiA0Ni42IDAgMCAwLTYuNzIgMjQuMDggNDYgNDYgMCAwIDAgNi43MiAyNC4wN2M3LjYzIDEyLjI3IDMzLjMzIDU2Ljk0IDM1LjQxIDYxLjM0czMuMDEgNi40OCAzLjAxIDkuOTVhMzQuMyAzNC4zIDAgMCAxLTEwLjY1IDIxLjUzYy01Ljc4IDYuMDItMTMuNDIgOS45NS0yMS41MiAxMC42NS0zLjQ4IDAtNS43OS0uOTMtOS45Ni0zLjAxcy00OS41My0yNy4wOC02MS44LTM0LjcyYy0uOTItLjQ3LTEuODUtMS4xNi0zLTEuNjJsLTYwLjY1LTM1Ljg4YzEuMzkgMTEuNTcgNi40OCAyMi42OCAxNC44MSAzMC43OGE0NiA0NiAwIDAgMCA1LjEgNC40Yy0xLjQuNy0zLjAxIDEuNC00LjQgMi4zMi0xMi4yNyA3LjYzLTU2Ljk0IDMzLjMzLTYxLjM0IDM1LjQxUzM2LjExIDI1NiAzMi40MSAyNTZhMzQuMyAzNC4zIDAgMCAxLTIxLjUzLTEwLjY1QTM1LjcgMzUuNyAwIDAgMSAwIDIyMy42YTIyIDIyIDAgMCAxIDMuMDEtOS45NmMyLjA4LTQuNCAyNy43OC00OS4wNyAzNS40MS02MS4zNCA0LjQtNy4xNyA2LjcyLTE1LjUgNi43Mi0yNC4wN3MtMi4zMi0xNi45LTYuNzItMjQuMDdjLTcuNjQtMTIuNzMtMzMuNTYtNTcuNC0zNS40MS02MS44QTIyIDIyIDAgMCAxIDAgMzIuNGEzNS40IDM1LjQgMCAwIDEgMTAuNjUtMjEuNzZBMzUuNCAzNS40IDAgMCAxIDMyLjQgMGEyMy41IDIzLjUgMCAwIDEgMTAuMTggMy4wMWMzLjcgMS42MiAzNi4zNCAyMC42IDUzLjcgMzAuNzhsMy45MyAyLjMycTIuMDkgMS4zOSAzLjQ4IDIuMDhsMS44NSAxLjE2IDYxLjggMzYuNTdhNTEgNTEgMCAwIDAtMTkuNjgtMzUuMThjMS40LS43IDMuMDEtMS40IDQuNC0yLjMyQzE2NC4zMyAzMC43OCAyMDkgNC44NiAyMTMuNCAzLjAxQTIyIDIyIDAgMCAxIDIyMy42IDBhMzUuNCAzNS40IDAgMCAxIDIxLjUyIDEwLjY1TTEzMS4yNCAxNDQuNDNsMTMuMi0xMy4xOWE0LjQ3IDQuNDcgMCAwIDAgMC02LjQ4bC0xMy4yLTEzLjJhNC40NyA0LjQ3IDAgMCAwLTYuNDggMGwtMTMuMiAxMy4yYTQuNDcgNC40NyAwIDAgMCAwIDYuNDhsMTMuMiAxMy4yYzEuNjIgMS42MSA0LjYzIDEuNjEgNi40OCAwIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPmRidDwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjQ1LjEgMTAuNkEzNiAzNiAwIDAgMSAyNTYgMzIuNGMwIDMuNS0xIDUuOC0zIDEwLjJzLTI3LjggNDguOC0zNS40IDYxLjFhNDcgNDcgMCAwIDAgMCA0OC4xYzcuNiAxMi4zIDMzLjMgNTcgMzUuNCA2MS40IDIgNC40IDMgNi41IDMgMTAtMSA4LjMtNC42IDE1LjktMTAuNiAyMS41YTM0IDM0IDAgMCAxLTIxLjYgMTAuNmMtMy40IDAtNS44LTEtMTAtM3MtNDkuNS0yNy02MS43LTM0LjdxLTEuNC0uOS0zLTEuNmwtNjAuNy0zNmE1MiA1MiAwIDAgMCAyMCAzNS4zcS0yLjMgMS00LjUgMi4zYy0xMi4yIDcuNi01NyAzMy4zLTYxLjMgMzUuNC00LjQgMi02LjUgMy0xMC4yIDMtOC4zLTEtMTYtNC42LTIxLjUtMTAuNkEzNiAzNiAwIDAgMSAwIDIyMy42cS4zLTUuNCAzLTEwYzItNC40IDI3LjgtNDkgMzUuNC02MS4zYTQ2IDQ2IDAgMCAwIDAtNDguMUEyNDQ0IDI0NDQgMCAwIDEgMyA0Mi40cS0yLjctNC42LTMtMTBhMzYgMzYgMCAwIDEgMTAuNi0yMS44QTM2IDM2IDAgMCAxIDMyLjQgMHE1LjMuMyAxMC4yIDNhMTkwOCAxOTA4IDAgMCAxIDUzLjcgMzAuOGw0IDIuM3EyIDEuNCAzLjQgMmwxLjggMS4yTDE2Ny4zIDc2YTUxIDUxIDAgMCAwLTE5LjYtMzUuMnEyLjItMSA0LjQtMi4zQzE2NC4zIDMwLjggMjA5IDUgMjEzLjQgM3E0LjYtMi43IDEwLjItM0EzNSAzNSAwIDAgMSAyNDUgMTAuNk0xMzEuMiAxNDQuNGwxMy4yLTEzLjJhNC41IDQuNSAwIDAgMCAwLTYuNGwtMTMuMi0xMy4yYTQuNSA0LjUgMCAwIDAtNi40IDBsLTEzLjIgMTMuMmE0LjUgNC41IDAgMCAwIDAgNi40bDEzLjIgMTMuMmMxLjYgMS43IDQuNiAxLjcgNi40IDAiLz48L3N2Zz4K\") center / contain no-repeat";

export type DbtLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** dbt, brand colour #FF694A. */
export function DbtLogo({ size = 48, variant = "icon", color = "currentColor", alt = "dbt", style, ...props }: DbtLogoProps) {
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

export default DbtLogo;
