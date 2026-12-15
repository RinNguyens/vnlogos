// Semantic UI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzM0YmRiMiIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE2OC41IDg3Yy0xMy42LTcuOC0yNS42LTE0LTQxLjItMTMuNy05IC4yLTE2LjcgNS0xOC40IDE0LTEuNSA4LjMgNiAxMi45IDEzLjYgMTUuNyAxMi44IDQuNyAyMy44IDkuNyAzNi40IDE0LjkgMjIuNyA5LjUgMzQuNCAyNC45IDMzIDQ0LjYtMS43IDI1LTE2LjggNDMtNDAuOCA0OS0zMS40IDcuNy02MS44LTQtODcuNS0yMC42IDYuNS05LjkgMTQtMTYuNiAyMC40LTI2LjQgMTUgNi4zIDI2LjYgMTQuOCA0Mi4xIDE2LjIgMTEgMSAyMy40LjQgMjUuOS0xMi41IDIuMi0xMS42LTgtMTcuOC0xNy44LTIxLjMtMTEuNy00LjEtMjMuNC05LjItMzUtMTMuOWE0MyA0MyAwIDAgMS0yOC40LTQ1LjdjMC0xMS43IDkuNy0zNS41IDMzLjYtNDIuOSAzNi43LTExLjMgNTcgLjMgODMuNSAxNy40LTcgOS40LTEyLjUgMTYtMTkuNCAyNS4yIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuODYgMjRDNC41MiAyMy45LS4yNCAxNy40MyAwIDExLjc4QTEyLjAzIDEyLjAzIDAgMCAxIDEyLjExIDAgMTIuMSAxMi4xIDAgMCAxIDI0IDEyLjIgMTEuOTYgMTEuOTYgMCAwIDEgMTEuODYgMjRtLjE3LTQuOTJjLjk5LjkzIDMuNSAzLjE2IDUuMzYgMS45NSAxLjQ0LS45MyAxLjE2LTMuOTcuNzUtNS41IDEuNi0uMzYgNC40NC0xLjc2IDQuMzctMy41LS4wNy0yLTIuNjEtMy4wNi00LjQtMy41NS4zNC0xLjUuOS00LjMyLS43NS01LjUzLTEuNjQtMS4yLTQuMy44OC01LjM1IDEuOTctMS4wMy0uODgtMy4zNi0zLjEtNS4yMi0yLjA0LTEuNDYuODItMS41MiAzLjA4LS44OCA1LjYtMS40NC4zNC00LjQ2IDEuNTMtNC40MiAzLjU0LjA0IDIuMTggMy4zNCAzLjE4IDQuNCAzLjU1LS41IDEuNjQtLjc3IDQuNi44OCA1LjU1IDEuODggMS4wOSA0LjQtMS4yOSA1LjI2LTIuMDRNNi44IDE1Ljc1bC4zNi4xMmMuMDQtLjM2LjI3LS42OS40OS0uODgtLjIyIDAtLjU1LS4wNi0uNjItLjExLjE3LS41Ni40NC0xLjM2LjY2LTEuNzguMjUuMzcuNC42Ny42IDEuMWEzIDMgMCAwIDEgLjY2LS42OGMtLjY1LTEuMy0xLjUyLTIuODQtMS45LTQuMzguMjMtLjExLjQzLS4xMi42Mi0uMTVxLjA4LS40OS4yOS0uOTVjLS4zOCAwLS43Ny4xLTEuMTUuMTktLjUzLTEuNy0uNi00LjE2LjUtNC42MyAxLjM2LS40OCAzLjUzIDEuMzMgNC4wNiAyLjAybC0uMzQuMzVjLjY3LS4xMyAxLjMtLjExIDIgLjAxYTMgMyAwIDAgMC0uMzctLjM4YzEuMTgtMS4yNyAzLjMxLTIuNjUgNC4zMS0xLjgxLjkuODUuNjggMi45OC4yOSA0LjQ1bC0xLjA3LS4xOWMtLjEuNTEtLjE2LjUyLS4zNi44My4zMS4wNC42MS4wNyAxLjE4LjIzLS4xOS42My0uMzggMS4yLS42NiAxLjc4LS4yNy0uNDEtLjQ3LS44My0uOTMtMS41NWwtLjU3Ljc0Yy43MyAxLjI4IDEuNDUgMi41MyAyLjE1IDQuNzktLjIuMTEtLjMxLjEtLjYuMTdhNCA0IDAgMCAxLS4zNC45NmMuNDUtLjEuOC0uMTUgMS4xOC0uMjQuNCAxLjI0LjY4IDMuODctLjQyIDQuNTYtMS4xNy42Ny0zLjIzLS45NS00LjE0LTEuOTIuMDgtLjEzLjEtLjE3LjI2LS4yOC0uNi4wNy0xLjMuMDktMS43OC4wNS4xMy4xLjE3LjE2LjIuMjQtMS40MiAxLjUtMy4zNyAyLjU2LTQuMjcgMS44M3MtLjc3LTIuODUtLjMtNC40OW02LjA4IDEuNWMyLjY3LS41IDMuNTgtMy4yNCAyLjExLTQuOTdBNiA2IDAgMCAwIDEyLjcyIDExYy0xLjUzLS40OS0yLjU2LTEuMTMtMS43Mi0xLjk2LjgzLS44IDIuODUuMDggMy4xOC41bDEuMTYtMS40OUE0LjkgNC45IDAgMCAwIDExIDYuODNjLTEuNDYuMjctMi41MSAxLjUtMi41OCAyLjQ4LS4xNiAyLjE3Ljg3IDIuNzYgMi44MiAzLjYgMS42LjY4IDIuMTQuOSAyLjA1IDEuNDgtLjI1IDEuNjItMi44Ny45Ni0zLjk4LS4wOWwtMS4zNiAxLjU4YTUuNyA1LjcgMCAwIDAgNC45MSAxLjM3TTIuNCAxMi4wNWMtLjEtMS4yMSAyLjQzLTIuNDYgMy43NC0yLjY4LjMxLjkuNjIgMS44IDEuMDMgMi42MS0uNDIuODYtLjc0IDEuNzYtMS4wNSAyLjY4LTEuMDgtLjI0LTMuNjEtMS4zMS0zLjcyLTIuNm0xNC40Ni0uMDljLjQ1LTEuMDguODEtMi4wMSAxLjAxLTIuNjQgMS4yLjI1IDMuNzggMS4zNyAzLjczIDIuNjctLjA3IDEuNDQtMi4zNyAyLjE3LTMuNyAyLjY3YTI5IDI5IDAgMCAwLTEuMDQtMi43Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type SemanticUiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Semantic UI, brand colour #35BDB2. */
export function SemanticUiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Semantic UI", style, ...props }: SemanticUiLogoProps) {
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

export default SemanticUiLogo;
