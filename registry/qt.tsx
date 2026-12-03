// Qt logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MiI+PHBhdGggZmlsbD0iIzQxY2Q1MiIgZD0iTTIzMS4zOTIgMEgzNS41MTJMMCAzNi4wODR2MTU1LjUwN2gyMjAuNDg1bDM1LjUxMS0zNi4wODNWMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNOTUuNDUzIDMzLjUxMmMxNi42NjUgMCAyOC4zNTcgNC43ODkgMzQuOTg4IDE0LjQ1MyA2LjcxOSA5LjU3NSAxMC4wMzQgMjQuMzggMTAuMDM0IDQ0LjQxOCAwIDEzLjIwOS0xLjM5NiAyMy44NDgtNC4xIDMxLjkxNy0yLjc5NCA4LjE1Ny03LjI0MiAxNC4zNjMtMTMuNTI1IDE4LjYxOGwxMy41MjQgMjIuMjUzLTE2LjY2NSA3Ljg5MS0xNC4zOTYtMjQuMDI3Yy0yLjA5NC42Mi01LjMyMy45NzYtOS44Ni45NzYtMTYuODQgMC0yOC42MTgtNC42MS0zNS4yNS0xMy44MzItNi42My05LjIyLTkuOTQ2LTIzLjg0OC05Ljk0Ni00My43MDkgMC0xOS45NDggMy40MDMtMzQuNzUzIDEwLjEyMS00NC40MTcgNi43MTktOS42NjUgMTguNDEtMTQuNTQgMzUuMDc1LTE0LjU0bTg0Ljk4NCA2LjM4NXYyMy45MzdoMjIuMzM2djE1LjMzOGgtMjIuMzM2djM2LjI2MmMwIDYuNzM3LjUyMyAxMS4xNyAxLjQ4MyAxMy4yOTkuOTU5IDIuMjE2IDMuNDkgMy4yOCA3LjQxNiAzLjI4bDEzLjI2Mi0uNTMzLjc4NSAxNC4zNjRxLTEwLjczMiAyLjEyOC0xNi40OSAyLjEyOC0xMy43NDEgMC0xOC44NDctNi4zODRjLTMuNDAyLTQuMjU1LTUuMTQ3LTEyLjMyNC01LjE0Ny0yNC4yMDR2LTM4LjNoLTEyLjM5di0xNS4yNWgxMi4zOVYzOS44OTd6bS04NC42NjQgOC40MjZjLTEwLjEgMC0xNy4wNjQgMy40MjctMjAuODk1IDEwLjM3My0zLjc0MyA2Ljk0NS01LjY1OCAxNy45NS01LjY1OCAzMy4xOTQgMCAxNS4xNTMgMS44MjggMjYuMDY4IDUuNDg0IDMyLjU2MiAzLjY1NyA2LjQ5NSAxMC43MDkgOS44MzIgMjEuMDY5IDkuODMyczE3LjMyNS0zLjI0NyAyMC45ODEtOS42NTFjMy41Ny02LjQwNSA1LjM5OC0xNy4zMTkgNS4zOTgtMzIuNTYzIDAtMTUuMzM0LTEuODI4LTI2LjQyOS01LjU3Mi0zMy4zNzRzLTEwLjcwOC0xMC4zNzMtMjAuODA3LTEwLjM3MyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNjkzIDMuMTYySDMuMzNMMCA2LjQ5djE0LjM0OGgyMC42NzFMMjQgMTcuNTFWMy4xNjJ6TTEyLjc4NSAxOC40bC0xLjU2Mi43MjgtMS4zNS0yLjIxN2MtLjE5Ni4wNTctLjQ5OS4wOS0uOTI0LjA5cS0yLjM3IDAtMy4zMDUtMS4yNzZjLS42MjItLjg1LS45MzItMi4yLS45MzItNC4wMzNxLjAwMi0yLjc2Ljk0OS00LjA5OC45NDUtMS4zNCAzLjI4OC0xLjM0MWMxLjU2MiAwIDIuNjU4LjQ0MSAzLjI4IDEuMzMzLjYzLjg4My45NCAyLjI1Ljk0IDQuMDk4cS0uMDAyIDEuODI4LS4zODQgMi45NDVjLS4yNjEuNzUyLS42NzkgMS4zMjUtMS4yNjggMS43MTh6bTQuNzM2LTEuNTg3cS0xLjI4NyAwLTEuNzY2LS41OS0uNDgyLS41ODgtLjQ4My0yLjIzMnYtMy41MzRIMTQuMTFWOS4wNTFoMS4xNjJWNi44NDNoMS42NDRWOS4wNWgyLjA5NHYxLjQxNWgtMi4wOTR2My4zNDZjMCAuNjIyLjA1IDEuMDMuMTQgMS4yMjcuMDkuMjA0LjMyNi4zMDMuNjk1LjMwM2wxLjI0My0uMDUuMDczIDEuMzI2cS0xLjAwNi4xOTUtMS41NDYuMTk2bS04LjU4LTkuMDhxLTEuNDI1LS4wMDItMS45NjMuOTRjLS4zNTIuNjMtLjUzMiAxLjYyOS0uNTMyIDMuMDExIDAgMS4zNzQuMTcyIDIuMzY0LjUxNSAyLjk1M3MxLjAwNi44OTIgMS45OC44OTJjLjk3MyAwIDEuNjI4LS4yOTUgMS45NzEtLjg3Ni4zMzUtLjU4LjUwNy0xLjU3LjUwNy0yLjk1MyAwLTEuMzktLjE3Mi0yLjM5Ni0uNTIzLTMuMDI2cy0xLjAwNi0uOTQtMS45NTUtLjk0WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type QtLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Qt, brand colour #41CD52. */
export function QtLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Qt", style, ...props }: QtLogoProps) {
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

export default QtLogo;
