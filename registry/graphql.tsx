// GraphQL logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4OCI+PHBhdGggZmlsbD0iI2U1MzVhYiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJtMTUyLjU3NiAzMi45NjMgNTkuMTQ2IDM0LjE1YTI1LjggMjUuOCAwIDAgMSA1LjgxOC00LjYwNGMxMi4yNjYtNy4wNTIgMjcuOTEyLTIuODY1IDM1LjAzNyA5LjQwMiA3LjA1MiAxMi4yNjcgMi44NjUgMjcuOTEyLTkuNDAyIDM1LjAzN2EyNS43IDI1LjcgMCAwIDEtNi44MzEgMi43MnY2OC4zMjVhMjUuNyAyNS43IDAgMCAxIDYuNzU4IDIuNzAyYzEyLjM0IDcuMTI1IDE2LjUyNyAyMi43NzEgOS40MDIgMzUuMDM4LTcuMDUyIDEyLjI2Ni0yMi43NzEgMTYuNDUzLTM1LjAzOCA5LjQwMmEyNS41IDI1LjUgMCAwIDEtNi4zNC01LjE0N2wtNTguNzg2IDMzLjk0YTI1LjcgMjUuNyAwIDAgMSAxLjI5NSA4LjA4YzAgMTQuMTAzLTExLjQ1OCAyNS42MzYtMjUuNjM1IDI1LjYzNnMtMjUuNjM1LTExLjQ2LTI1LjYzNS0yNS42MzZjMC0yLjUyLjM2Mi00Ljk1NCAxLjAzNy03LjI1M2wtNTkuMTMtMzQuMTRhMjUuOCAyNS44IDAgMCAxLTUuNzM4IDQuNTJjLTEyLjM0IDcuMDUxLTI3Ljk4NiAyLjg2NC0zNS4wMzgtOS40MDItNy4wNTEtMTIuMjY3LTIuODY0LTI3LjkxMyA5LjQwMi0zNS4wMzhhMjUuNyAyNS43IDAgMCAxIDYuNzU4LTIuNzAzdi02OC4zMjRhMjUuNyAyNS43IDAgMCAxLTYuODMxLTIuNzJDLjU1OCA5OS44OTctMy42MjkgODQuMTc4IDMuNDIzIDcxLjkxMXMyMi43Ny0xNi40NTQgMzUuMDM3LTkuNDAyYTI1LjggMjUuOCAwIDAgMSA1Ljc5IDQuNTc1bDU5LjE2My0zNC4xNTlhMjUuNyAyNS43IDAgMCAxLTEuMDQ4LTcuMjlDMTAyLjM2NSAxMS40NiAxMTMuODIzIDAgMTI4IDBzMjUuNjM1IDExLjQ1OSAyNS42MzUgMjUuNjM1YzAgMi41NDgtLjM3IDUuMDA3LTEuMDU5IDcuMzI4bS02LjE2MiAxMC41MjIgNTkuMjg3IDM0LjIzYTI1LjYgMjUuNiAwIDAgMCAyLjQzNyAxOS44MzFjMy42MDkgNi4yNzggOS40ODggMTAuNDQgMTYuMDEzIDEyLjA2MnY2OC40MXEtLjUuMTIyLS45OTMuMjY0TDE0NS43MjUgNDQuMTdxLjM1MS0uMzM2LjY4OS0uNjg0bS0zNi4xMjMuNy03Ny40MzIgMTM0LjExYTI2IDI2IDAgMCAwLTEuMDEtLjI3di02OC40MTdjNi41MjUtMS42MjIgMTIuNDA0LTUuNzg0IDE2LjAxMy0xMi4wNjJhMjUuNiAyNS42IDAgMCAwIDIuNDI3LTE5Ljg2OWw1OS4yNy0zNC4yMnEuMzU5LjM3MS43MzIuNzI3bTI0Ljg3MiA2LjA3NSA3Ny40MTQgMTM0LjA4YTI1LjUgMjUuNSAwIDAgMC00LjUxMyA1Ljc1NyAyNS43IDI1LjcgMCAwIDAtMi43MDIgNi43NThINTAuNjRhMjUuNyAyNS43IDAgMCAwLTIuNzA0LTYuNzU4IDI1LjggMjUuOCAwIDAgMC00LjUwNi01LjcyNGw3Ny40MjktMTM0LjEwN0EyNS43IDI1LjcgMCAwIDAgMTI4IDUxLjI3YzIuNDg3IDAgNC44OS0uMzUyIDcuMTYzLTEuMDFtMTEuNzk1IDE5NC40NzggNTguOTAyLTM0LjAwOGEyNiAyNiAwIDAgMS0uNDczLTEuNjgySDUwLjYwN3EtLjEyMy40OTktLjI2Ni45OTJsNTkuMTkgMzQuMTc1QTI1LjU2IDI1LjU2IDAgMCAxIDEyOCAyMzYuMzczYTI1LjU2IDI1LjU2IDAgMCAxIDE4Ljk1OCA4LjM2NSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGEyLjE0IDIuMTQgMCAxIDAgMCA0LjI4QTIuMTQgMi4xNCAwIDEgMCAxMiAwbTguNTQgNC45M2EyLjE0IDIuMTQgMCAxIDAgMCA0LjI4IDIuMTQgMi4xNCAwIDEgMCAwLTQuMjhtMCA5Ljg2YTIuMTQgMi4xNCAwIDEgMCAwIDQuMjggMi4xNCAyLjE0IDAgMSAwIDAtNC4yOE0xMiAxOS43MkEyLjE0IDIuMTQgMCAxIDAgMTIgMjRhMi4xNCAyLjE0IDAgMSAwIDAtNC4yOE0zLjQ2IDE0LjhhMi4xNCAyLjE0IDAgMSAwIDAgNC4yOCAyLjE0IDIuMTQgMCAxIDAgMC00LjI4bTAtOS44NmEyLjE0IDIuMTQgMCAxIDAgMCA0LjI4IDIuMTQgMi4xNCAwIDEgMCAwLTQuMjhNMTIgMS41NSAyLjk1IDYuNzh2MTAuNDVMMTIgMjIuNDVsOS4wNS01LjIyVjYuNzh6bTAgMS42IDcuNjYgMTMuMjdINC4zNHptLTEuMzguMzgtNi42NSAxMS41VjcuMzd6bTIuNzcgMCA2LjY1IDMuODN2Ny42OHpNNS4zNiAxNy40NGgxMy4yOUwxMiAyMS4yOHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type GraphqlLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** GraphQL, brand colour #E10098. */
export function GraphqlLogo({ size = 48, variant = "icon", color = "currentColor", alt = "GraphQL", style, ...props }: GraphqlLogoProps) {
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

export default GraphqlLogo;
