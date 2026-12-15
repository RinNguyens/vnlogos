// Fastify logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2NSI+PHBhdGggZD0ibTI0OCAyMy4zIDgtMjAuOS0uMy0xLjItNzkuOCAyMUMxODQuNCA5LjkgMTgxLjUgMCAxODEuNSAwcy0yNS40IDE2LjMtNDQuNyAxNS44Yy0xOS4yLS40LTI1LjUtNS41LTU1IDMuOVM0NCA1OCAzNS40IDY0LjJMMCA5MC42di40bDI0LjMtNy43cy02LjcgNi4yLTIwLjggMjUuMkwzIDEwOHYuMXMxMS4zIDE3LjQgMjIuNCAxNC4ycTEuNy0uNiAzLjgtMS42YzQuNSAyLjUgMTAuMyA1IDE2LjggNS42IDAgMC00LjQtNS04LTEwLjhsMy0yLS41LjMgOS4yIDMuNC0xLTguNi4xLS4xIDkgMy4zLTEtNy45IDMuNC0xLjYgOS40LTM1LjggMzktMjYuNi0zIDcuOGMtOCAxOS41LTIyLjggMjQtMjIuOCAyNEw3Ni41IDc0Yy00LjYgNS41LTYuNiA2LjgtOC4yIDI1LjFxNS43LTEuNCAxMC41LS4zYzE2LjcgNC41IDIyLjUgMjQuNiAxOCAzMC4yYTYzIDYzIDAgMCAxLTcuMiA2LjZoLTYuOHY1LjVsLS43LjVoLTd2NS40bC0xLjggMS4zYy02LjUuMS0xNC43LTUuNS0xNC43LTUuNSAwIDUuMSA0LjMgMTMgNC4zIDEzbC43LS4zLS42LjVzMTcuMyAxMS41IDI4LjIgNy4yYzkuNy0zLjggMzQuOC0yMy42IDU2LjUtMzNsNjUuNi0xNy4yIDguNy0yMi40LTUwIDEzLjFWODMuNmw1OC42LTE1LjUgOC43LTIyLjRMMTcyIDYzLjVWNDMuM3oiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2NSI+PHBhdGggZD0ibTI0OCAyMy4zIDgtMjAuOS0uMy0xLjItNzkuOCAyMUMxODQuNCA5LjkgMTgxLjUgMCAxODEuNSAwcy0yNS40IDE2LjMtNDQuNyAxNS44Yy0xOS4yLS40LTI1LjUtNS41LTU1IDMuOVM0NCA1OCAzNS40IDY0LjJMMCA5MC42di40bDI0LjMtNy43cy02LjcgNi4yLTIwLjggMjUuMkwzIDEwOHYuMXMxMS4zIDE3LjQgMjIuNCAxNC4ycTEuNy0uNiAzLjgtMS42YzQuNSAyLjUgMTAuMyA1IDE2LjggNS42IDAgMC00LjQtNS04LTEwLjhsMy0yLS41LjMgOS4yIDMuNC0xLTguNi4xLS4xIDkgMy4zLTEtNy45IDMuNC0xLjYgOS40LTM1LjggMzktMjYuNi0zIDcuOGMtOCAxOS41LTIyLjggMjQtMjIuOCAyNEw3Ni41IDc0Yy00LjYgNS41LTYuNiA2LjgtOC4yIDI1LjFxNS43LTEuNCAxMC41LS4zYzE2LjcgNC41IDIyLjUgMjQuNiAxOCAzMC4yYTYzIDYzIDAgMCAxLTcuMiA2LjZoLTYuOHY1LjVsLS43LjVoLTd2NS40bC0xLjggMS4zYy02LjUuMS0xNC43LTUuNS0xNC43LTUuNSAwIDUuMSA0LjMgMTMgNC4zIDEzbC43LS4zLS42LjVzMTcuMyAxMS41IDI4LjIgNy4yYzkuNy0zLjggMzQuOC0yMy42IDU2LjUtMzNsNjUuNi0xNy4yIDguNy0yMi40LTUwIDEzLjFWODMuNmw1OC42LTE1LjUgOC43LTIyLjRMMTcyIDYzLjVWNDMuM3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuMjUgNi40OSAyNCA0LjUzbC0uMDMtLjEyLTcuNDcgMS45N2MuOC0xLjE1LjUyLTIuMDguNTItMi4wOHMtMi4zOSAxLjUzLTQuMiAxLjQ5Yy0xLjgtLjA0LTIuMzgtLjUyLTUuMTUuMzZzLTMuNTUgMy41OS00LjM1IDQuMTdTMCAxMi44IDAgMTIuOHYuMDNsMi4yOC0uNzJzLS42My41OC0xLjk1IDIuMzdsLS4wNi0uMDZ2LjAxczEuMDYgMS42MyAyLjEgMS4zM2wuMzYtLjE1Yy40Mi4yMy45Ny40NiAxLjU3LjUyIDAgMC0uNC0uNDctLjc1LTEuMDFsLjI0LS4xNi44Ni4zMi0uMS0uODFoLjAybC44NC4zLS4xLS43My4zMi0uMTYuODktMy4zNSAzLjY2LTIuNS0uMy43NGEzLjggMy44IDAgMCAxLTIuMTMgMi4yNmwtLjU4LjIyYy0uNDMuNS0uNjEuNjMtLjc2IDIuMzVxLjUyLS4xNC45OC0uMDNjMS41Ni40MiAyLjEgMi4zIDEuNjkgMi44My0uMS4xMy0uMzYuMzUtLjY4LjYxaC0uNjN2LjUybC0uMDcuMDVoLS42NXYuNWwtLjE4LjEzYy0uNi4wMS0xLjM3LS41Mi0xLjM3LS41MiAwIC40OC40IDEuMjMuNCAxLjIzbC4wNy0uMDQtLjA2LjA1czEuNjIgMS4wOCAyLjY1LjY4Yy45LS4zNiAzLjI2LTIuMjEgNS4zLTMuMUwyMCAxNC45bC44MS0yLjEtNC42OCAxLjIzdi0xLjg5bDUuNS0xLjQ1LjgtMi4xLTYuMyAxLjY3di0xLjl6bS0xMS4xNyA0IDEuNDYtLjM4LjAyLjA3LS40NSAxLjE4LTEuNTIuNHptLjUgMi41My0xLjUuNC40OC0xLjI3IDEuNDYtLjM5LjAyLjA4em0xLjk4LS40My0xLjUyLjQuNS0xLjI3IDEuNDUtLjM4LjAyLjA3WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type FastifyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Fastify, brand colour #000000. */
export function FastifyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Fastify", style, ...props }: FastifyLogoProps) {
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

export default FastifyLogo;
