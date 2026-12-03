// GraphQL logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4OCI+PHBhdGggZmlsbD0iI2U1MzVhYiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJtMTUyLjU3NiAzMi45NjMgNTkuMTQ2IDM0LjE1YTI1LjggMjUuOCAwIDAgMSA1LjgxOC00LjYwNGMxMi4yNjYtNy4wNTIgMjcuOTEyLTIuODY1IDM1LjAzNyA5LjQwMiA3LjA1MiAxMi4yNjcgMi44NjUgMjcuOTEyLTkuNDAyIDM1LjAzN2EyNS43IDI1LjcgMCAwIDEtNi44MzEgMi43MnY2OC4zMjVhMjUuNyAyNS43IDAgMCAxIDYuNzU4IDIuNzAyYzEyLjM0IDcuMTI1IDE2LjUyNyAyMi43NzEgOS40MDIgMzUuMDM4LTcuMDUyIDEyLjI2Ni0yMi43NzEgMTYuNDUzLTM1LjAzOCA5LjQwMmEyNS41IDI1LjUgMCAwIDEtNi4zNC01LjE0N2wtNTguNzg2IDMzLjk0YTI1LjcgMjUuNyAwIDAgMSAxLjI5NSA4LjA4YzAgMTQuMTAzLTExLjQ1OCAyNS42MzYtMjUuNjM1IDI1LjYzNnMtMjUuNjM1LTExLjQ2LTI1LjYzNS0yNS42MzZjMC0yLjUyLjM2Mi00Ljk1NCAxLjAzNy03LjI1M2wtNTkuMTMtMzQuMTRhMjUuOCAyNS44IDAgMCAxLTUuNzM4IDQuNTJjLTEyLjM0IDcuMDUxLTI3Ljk4NiAyLjg2NC0zNS4wMzgtOS40MDItNy4wNTEtMTIuMjY3LTIuODY0LTI3LjkxMyA5LjQwMi0zNS4wMzhhMjUuNyAyNS43IDAgMCAxIDYuNzU4LTIuNzAzdi02OC4zMjRhMjUuNyAyNS43IDAgMCAxLTYuODMxLTIuNzJDLjU1OCA5OS44OTctMy42MjkgODQuMTc4IDMuNDIzIDcxLjkxMXMyMi43Ny0xNi40NTQgMzUuMDM3LTkuNDAyYTI1LjggMjUuOCAwIDAgMSA1Ljc5IDQuNTc1bDU5LjE2My0zNC4xNTlhMjUuNyAyNS43IDAgMCAxLTEuMDQ4LTcuMjlDMTAyLjM2NSAxMS40NiAxMTMuODIzIDAgMTI4IDBzMjUuNjM1IDExLjQ1OSAyNS42MzUgMjUuNjM1YzAgMi41NDgtLjM3IDUuMDA3LTEuMDU5IDcuMzI4bS02LjE2MiAxMC41MjIgNTkuMjg3IDM0LjIzYTI1LjYgMjUuNiAwIDAgMCAyLjQzNyAxOS44MzFjMy42MDkgNi4yNzggOS40ODggMTAuNDQgMTYuMDEzIDEyLjA2MnY2OC40MXEtLjUuMTIyLS45OTMuMjY0TDE0NS43MjUgNDQuMTdxLjM1MS0uMzM2LjY4OS0uNjg0bS0zNi4xMjMuNy03Ny40MzIgMTM0LjExYTI2IDI2IDAgMCAwLTEuMDEtLjI3di02OC40MTdjNi41MjUtMS42MjIgMTIuNDA0LTUuNzg0IDE2LjAxMy0xMi4wNjJhMjUuNiAyNS42IDAgMCAwIDIuNDI3LTE5Ljg2OWw1OS4yNy0zNC4yMnEuMzU5LjM3MS43MzIuNzI3bTI0Ljg3MiA2LjA3NSA3Ny40MTQgMTM0LjA4YTI1LjUgMjUuNSAwIDAgMC00LjUxMyA1Ljc1NyAyNS43IDI1LjcgMCAwIDAtMi43MDIgNi43NThINTAuNjRhMjUuNyAyNS43IDAgMCAwLTIuNzA0LTYuNzU4IDI1LjggMjUuOCAwIDAgMC00LjUwNi01LjcyNGw3Ny40MjktMTM0LjEwN0EyNS43IDI1LjcgMCAwIDAgMTI4IDUxLjI3YzIuNDg3IDAgNC44OS0uMzUyIDcuMTYzLTEuMDFtMTEuNzk1IDE5NC40NzggNTguOTAyLTM0LjAwOGEyNiAyNiAwIDAgMS0uNDczLTEuNjgySDUwLjYwN3EtLjEyMy40OTktLjI2Ni45OTJsNTkuMTkgMzQuMTc1QTI1LjU2IDI1LjU2IDAgMCAxIDEyOCAyMzYuMzczYTI1LjU2IDI1LjU2IDAgMCAxIDE4Ljk1OCA4LjM2NSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDAyIDBhMi4xMzggMi4xMzggMCAxIDAgMCA0LjI3NyAyLjEzOCAyLjEzOCAwIDEgMCAwLTQuMjc3bTguNTQgNC45MzFhMi4xMzggMi4xMzggMCAxIDAgMCA0LjI3NyAyLjEzOCAyLjEzOCAwIDEgMCAwLTQuMjc3bTAgOS44NjJhMi4xMzggMi4xMzggMCAxIDAgMCA0LjI3NyAyLjEzOCAyLjEzOCAwIDEgMCAwLTQuMjc3bS04LjU0IDQuOTMxYTIuMTM4IDIuMTM4IDAgMSAwIDAgNC4yNzYgMi4xMzggMi4xMzggMCAxIDAgMC00LjI3Nm0tOC41NDItNC45M2EyLjEzOCAyLjEzOCAwIDEgMCAwIDQuMjc2IDIuMTM4IDIuMTM4IDAgMSAwIDAtNC4yNzd6bTAtOS44NjNhMi4xMzggMi4xMzggMCAxIDAgMCA0LjI3NyAyLjEzOCAyLjEzOCAwIDEgMCAwLTQuMjc3bTguNTQyLTMuMzc4TDIuOTUzIDYuNzc3djEwLjQ0OGw5LjA0OSA1LjIyNCA5LjA0Ny01LjIyNFY2Ljc3N3ptMCAxLjYwMSA3LjY2IDEzLjI3SDQuMzR6bS0xLjM4Ny4zNzFMMy45NyAxNS4wMzdWNy4zNjN6bTIuNzc0IDAgNi42NDYgMy44Mzh2Ny42NzR6TTUuMzU1IDE3LjQ0aDEzLjI5M2wtNi42NDYgMy44MzZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
