// CouchDB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2OCI+PHBhdGggZmlsbD0iI2U0MjUyOCIgZD0iTTIwNy45OTkgMTEyYzAgMTAuNjA5LTUuNTg4IDE1LjgwOC0xNiAxNS45OTJ2LjAwN0g2NC4wMDF2LS4wMDdjLTEwLjQxMi0uMTg0LTE2LTUuMzgzLTE2LTE1Ljk5MyAwLTEwLjYwNyA1LjU4OC0xNS44MDggMTYtMTUuOTl2LS4wMWgxMjcuOTk4di4wMWMxMC40MTIuMTgyIDE2IDUuMzgzIDE2IDE1Ljk5bS0xNiAyNC4wMVYxMzZINjQuMDAxdi4wMWMtMTAuNDEyLjE4Mi0xNiA1LjM4My0xNiAxNS45OTNzNS41ODggMTUuODA2IDE2IDE1Ljk5VjE2OGgxMjcuOTk4di0uMDFjMTAuNDEyLS4xODEgMTYtNS4zOCAxNi0xNS45OXMtNS41ODgtMTUuODA4LTE2LTE1Ljk5bTQwLTg3Ljk5MnYtLjAwOWMtMTAuNDEuMTg0LTE2IDUuMzgzLTE2IDE1Ljk5M1YxNTJjMCAxMC42MSA1LjU5IDE1LjgwNiAxNiAxNS45OXYtLjAxNkMyNDcuNjE2IDE2Ny40MjUgMjU2IDE1MS44MjcgMjU2IDEyMFY4MGMwLTIxLjIxNy04LjM4NC0zMS42MTQtMjQtMzEuOTgzbS0yMDgtLjAwOXYuMDFDOC4zODUgNDguMzg1IDAgNTguNzgyIDAgODB2NDBjMCAzMS44MjcgOC4zODQgNDcuNDIzIDI0IDQ3Ljk3M3YuMDE3YzEwLjQxMi0uMTgyIDE2LTUuMzgxIDE2LTE1Ljk5VjY0YzAtMTAuNjA5LTUuNTg4LTE1LjgwOC0xNi0xNS45OTJNMjMyIDQwQzIzMiAxMy40NzcgMjE4LjAyNy40OCAxOTIgLjAyMVYwSDY0di4wMjFjLTI2LjAyNS40Ni00MCAxMy40NTYtNDAgMzkuOTh2LjAxM2MxNS42MTcuMjc1IDI0LjAwMSA4LjA3MyAyNC4wMDEgMjMuOTg3czguMzg0IDIzLjcxIDI0IDIzLjk4NlY4OGgxMTJ2LS4wMTJjMTUuNjE0LS4yNzUgMjMuOTk4LTguMDczIDIzLjk5OC0yMy45ODZzOC4zODQtMjMuNzEyIDI0LTIzLjk4N3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2OCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjA3Ljk5OSAxMTJjMCAxMC42MDktNS41ODggMTUuODA4LTE2IDE1Ljk5MnYuMDA3SDY0LjAwMXYtLjAwN2MtMTAuNDEyLS4xODQtMTYtNS4zODMtMTYtMTUuOTkzIDAtMTAuNjA3IDUuNTg4LTE1LjgwOCAxNi0xNS45OXYtLjAxaDEyNy45OTh2LjAxYzEwLjQxMi4xODIgMTYgNS4zODMgMTYgMTUuOTltLTE2IDI0LjAxVjEzNkg2NC4wMDF2LjAxYy0xMC40MTIuMTgyLTE2IDUuMzgzLTE2IDE1Ljk5M3M1LjU4OCAxNS44MDYgMTYgMTUuOTlWMTY4aDEyNy45OTh2LS4wMWMxMC40MTItLjE4MSAxNi01LjM4IDE2LTE1Ljk5cy01LjU4OC0xNS44MDgtMTYtMTUuOTltNDAtODcuOTkydi0uMDA5Yy0xMC40MS4xODQtMTYgNS4zODMtMTYgMTUuOTkzVjE1MmMwIDEwLjYxIDUuNTkgMTUuODA2IDE2IDE1Ljk5di0uMDE2QzI0Ny42MTYgMTY3LjQyNSAyNTYgMTUxLjgyNyAyNTYgMTIwVjgwYzAtMjEuMjE3LTguMzg0LTMxLjYxNC0yNC0zMS45ODNtLTIwOC0uMDA5di4wMUM4LjM4NSA0OC4zODUgMCA1OC43ODIgMCA4MHY0MGMwIDMxLjgyNyA4LjM4NCA0Ny40MjMgMjQgNDcuOTczdi4wMTdjMTAuNDEyLS4xODIgMTYtNS4zODEgMTYtMTUuOTlWNjRjMC0xMC42MDktNS41ODgtMTUuODA4LTE2LTE1Ljk5Mk0yMzIgNDBDMjMyIDEzLjQ3NyAyMTguMDI3LjQ4IDE5MiAuMDIxVjBINjR2LjAyMWMtMjYuMDI1LjQ2LTQwIDEzLjQ1Ni00MCAzOS45OHYuMDEzYzE1LjYxNy4yNzUgMjQuMDAxIDguMDczIDI0LjAwMSAyMy45ODdzOC4zODQgMjMuNzEgMjQgMjMuOTg2Vjg4aDExMnYtLjAxMmMxNS42MTQtLjI3NSAyMy45OTgtOC4wNzMgMjMuOTk4LTIzLjk4NnM4LjM4NC0yMy43MTIgMjQtMjMuOTg3eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CouchdbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** CouchDB, brand colour #E42528. */
export function CouchdbLogo({ size = 48, variant = "icon", color = "currentColor", alt = "CouchDB", style, ...props }: CouchdbLogoProps) {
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

export default CouchdbLogo;
