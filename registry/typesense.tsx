// typesense logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NSI+PHRpdGxlPnR5cGVzZW5zZTwvdGl0bGU+PHBhdGggZmlsbD0iIzEwMzViYyIgZD0iTTc1LjEgODAuM3EuOCA0LjEuOCA4IDAgMy42LS44IDcuN2wtMzUtLjN2OTIuNHEwIDExLjYgMTAuOCAxMS42aDIwLjlxMiA0LjcgMiA5LjR0LS42IDUuN3EtMTIuNyAxLjctMjYuMiAxLjctMjYuNiAwLTI2LjYtMjIuOVY5NS43TC44IDk2UTAgOTEuOSAwIDg4LjNxMC0zLjkuOC04bDE5LjYuM3YtMjlxMC03LjMgMi4yLTEwLjRUMzEgMzhoNy40bDEuNyAxLjdWODF6bTEwLjUgMTI1LjNxLjItNiAzLjMtMTMuMiAzLjMtNy40IDcuNC0xMS41IDIxLjYgMTEuOCAzOCAxMS44IDkuMSAwIDE0LjYtMy42IDUuNy0zLjUgNS44LTkuNiAwLTkuNi0xNC45LTE1LjNsLTE1LjMtNS44UTkwIDE0NS44IDkwIDExOC4xcTAtOS44IDMuNS0xNy41IDMuOC04IDEwLjQtMTMuNCA2LjktNS44IDE2LjItOC44dDIwLjgtM3E1LjMgMCAxMS42LjggNi41LjggMTMuMSAyLjUgNi42IDEuNCAxMi42IDMuMiA2IDIgMTAuNCA0LjIgMCA2LjgtMi43IDE0LjJ0LTcuNCAxMXEtMjEuNy05LjYtMzcuNi05LjYtNyAwLTExLjIgMy41LTQuMSAzLjMtNC4xIDguOCAwIDguNSAxMy43IDEzLjRsMTYuNyA2cTE4IDYuNCAyNi45IDE3LjN0OC44IDI1LjVxMCAxOS41LTE0LjYgMzEuMy0xNC41IDExLjUtNDEuNiAxMS41LTI2LjYgMC01MC0xMy40bTE1MC45IDQ4Vi44cTQuMS0uOCA5LjQtLjggNS41IDAgMTAuMi44djI1Mi44cS00LjcuOC0xMC4yLjgtNS4zIDAtOS40LS44Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NSI+PHRpdGxlPnR5cGVzZW5zZTwvdGl0bGU+PHBhdGggZmlsbD0iIzFkNGFlYyIgZD0iTTc1LjEgODAuM3EuOCA0LjEuOCA4IDAgMy42LS44IDcuN2wtMzUtLjN2OTIuNHEwIDExLjYgMTAuOCAxMS42aDIwLjlxMiA0LjcgMiA5LjR0LS42IDUuN3EtMTIuNyAxLjctMjYuMiAxLjctMjYuNiAwLTI2LjYtMjIuOVY5NS43TC44IDk2UTAgOTEuOSAwIDg4LjNxMC0zLjkuOC04bDE5LjYuM3YtMjlxMC03LjMgMi4yLTEwLjRUMzEgMzhoNy40bDEuNyAxLjdWODF6bTEwLjUgMTI1LjNxLjItNiAzLjMtMTMuMiAzLjMtNy40IDcuNC0xMS41IDIxLjYgMTEuOCAzOCAxMS44IDkuMSAwIDE0LjYtMy42IDUuNy0zLjUgNS44LTkuNiAwLTkuNi0xNC45LTE1LjNsLTE1LjMtNS44UTkwIDE0NS44IDkwIDExOC4xcTAtOS44IDMuNS0xNy41IDMuOC04IDEwLjQtMTMuNCA2LjktNS44IDE2LjItOC44dDIwLjgtM3E1LjMgMCAxMS42LjggNi41LjggMTMuMSAyLjUgNi42IDEuNCAxMi42IDMuMiA2IDIgMTAuNCA0LjIgMCA2LjgtMi43IDE0LjJ0LTcuNCAxMXEtMjEuNy05LjYtMzcuNi05LjYtNyAwLTExLjIgMy41LTQuMSAzLjMtNC4xIDguOCAwIDguNSAxMy43IDEzLjRsMTYuNyA2cTE4IDYuNCAyNi45IDE3LjN0OC44IDI1LjVxMCAxOS41LTE0LjYgMzEuMy0xNC41IDExLjUtNDEuNiAxMS41LTI2LjYgMC01MC0xMy40bTE1MC45IDQ4Vi44cTQuMS0uOCA5LjQtLjggNS41IDAgMTAuMi44djI1Mi44cS00LjcuOC0xMC4yLjgtNS4zIDAtOS40LS44Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NSI+PHRpdGxlPnR5cGVzZW5zZTwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNzUuMSA4MC4zcS44IDQuMS44IDggMCAzLjYtLjggNy43bC0zNS0uM3Y5Mi40cTAgMTEuNiAxMC44IDExLjZoMjAuOXEyIDQuNyAyIDkuNHQtLjYgNS43cS0xMi43IDEuNy0yNi4yIDEuNy0yNi42IDAtMjYuNi0yMi45Vjk1LjdMLjggOTZRMCA5MS45IDAgODguM3EwLTMuOS44LThsMTkuNi4zdi0yOXEwLTcuMyAyLjItMTAuNFQzMSAzOGg3LjRsMS43IDEuN1Y4MXptMTAuNSAxMjUuM3EuMi02IDMuMy0xMy4yIDMuMy03LjQgNy40LTExLjUgMjEuNiAxMS44IDM4IDExLjggOS4xIDAgMTQuNi0zLjYgNS43LTMuNSA1LjgtOS42IDAtOS42LTE0LjktMTUuM2wtMTUuMy01LjhROTAgMTQ1LjggOTAgMTE4LjFxMC05LjggMy41LTE3LjUgMy44LTggMTAuNC0xMy40IDYuOS01LjggMTYuMi04Ljh0MjAuOC0zcTUuMyAwIDExLjYuOCA2LjUuOCAxMy4xIDIuNSA2LjYgMS40IDEyLjYgMy4yIDYgMiAxMC40IDQuMiAwIDYuOC0yLjcgMTQuMnQtNy40IDExcS0yMS43LTkuNi0zNy42LTkuNi03IDAtMTEuMiAzLjUtNC4xIDMuMy00LjEgOC44IDAgOC41IDEzLjcgMTMuNGwxNi43IDZxMTggNi40IDI2LjkgMTcuM3Q4LjggMjUuNXEwIDE5LjUtMTQuNiAzMS4zLTE0LjUgMTEuNS00MS42IDExLjUtMjYuNiAwLTUwLTEzLjRtMTUwLjkgNDhWLjhxNC4xLS44IDkuNC0uOCA1LjUgMCAxMC4yLjh2MjUyLjhxLTQuNy44LTEwLjIuOC01LjMgMC05LjQtLjgiLz48L3N2Zz4K\") center / contain no-repeat";

export type TypesenseLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** typesense, brand colour #1035BC. */
export function TypesenseLogo({ size = 48, variant = "icon", color = "currentColor", alt = "typesense", style, ...props }: TypesenseLogoProps) {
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

export default TypesenseLogo;
