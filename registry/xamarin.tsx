// Xamarin logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyOCI+PHBhdGggZmlsbD0iIzM0OThkYiIgZD0iTTczLjg2NiAwYy02LjkxNC4wMTUtMTMuNjgyIDMuOTQtMTcuMTYyIDkuOTI3TDIuNTcgMTAzLjk2M2MtMy40MjcgNi4wMDMtMy40MjcgMTMuODUgMCAxOS44NTNsNTQuMTM0IDk0LjAzN2MzLjQ4IDUuOTg3IDEwLjI0OCA5LjkxMyAxNy4xNjIgOS45MjdoMTA4LjI2OGM2LjkxNC0uMDE1IDEzLjY4Mi0zLjk0IDE3LjE2Mi05LjkyN2w1NC4xMzQtOTQuMDM3YzMuNDI3LTYuMDAzIDMuNDI2LTEzLjg1IDAtMTkuODUzTDE5OS4yOTYgOS45MjdDMTk1LjgxNiAzLjkzOSAxODkuMDQ4LjAxNCAxODIuMTM0IDB6bS45ODMgNTUuMDEzYy4xNDktLjAxNS4zMDUtLjAxNS40NTQgMGgxOC42NzRhMi40NiAyLjQ2IDAgMCAxIDIuMDQyIDEuMjEybDMxLjY3OSA1Ni40NTJjLjE2LjI4LjI2Mi41OS4zLjkxLjA0LS4zMi4xNDItLjYzLjMwMi0uOTFsMzEuNjAzLTU2LjQ1MmEyLjQ3IDIuNDcgMCAwIDEgMi4xMTctMS4yMTJoMTguNjc1YzEuNjUzLjAxNCAyLjg5MiAyLjA5NyAyLjExNyAzLjU2MWwtMzAuOTIzIDU1LjMxNiAzMC45MjMgNTUuMjRjLjg0OCAxLjQ3Mi0uNDIgMy42NTEtMi4xMTcgMy42MzdIMTYyLjAyYTIuNDcgMi40NyAwIDAgMS0yLjExNy0xLjI4OEwxMjguMyAxMTUuMDI2YTIuNCAyLjQgMCAwIDEtLjMwMS0uOTA5IDIuNCAyLjQgMCAwIDEtLjMwMS45MWwtMzEuNjggNTYuNDUyYTIuNDcgMi40NyAwIDAgMS0yLjA0IDEuMjg4SDc1LjMwMmMtMS42OTcuMDE1LTIuOTY1LTIuMTY1LTIuMTE3LTMuNjM3bDMwLjkyMy01NS4yNC0zMC45MjMtNTUuMzE2Yy0uNzQxLTEuMzM2LjE2My0zLjI3NiAxLjY2My0zLjU2MSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyOCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNzMuODY2IDBjLTYuOTE0LjAxNS0xMy42ODIgMy45NC0xNy4xNjIgOS45MjdMMi41NyAxMDMuOTYzYy0zLjQyNyA2LjAwMy0zLjQyNyAxMy44NSAwIDE5Ljg1M2w1NC4xMzQgOTQuMDM3YzMuNDggNS45ODcgMTAuMjQ4IDkuOTEzIDE3LjE2MiA5LjkyN2gxMDguMjY4YzYuOTE0LS4wMTUgMTMuNjgyLTMuOTQgMTcuMTYyLTkuOTI3bDU0LjEzNC05NC4wMzdjMy40MjctNi4wMDMgMy40MjYtMTMuODUgMC0xOS44NTNMMTk5LjI5NiA5LjkyN0MxOTUuODE2IDMuOTM5IDE4OS4wNDguMDE0IDE4Mi4xMzQgMHptLjk4MyA1NS4wMTNjLjE0OS0uMDE1LjMwNS0uMDE1LjQ1NCAwaDE4LjY3NGEyLjQ2IDIuNDYgMCAwIDEgMi4wNDIgMS4yMTJsMzEuNjc5IDU2LjQ1MmMuMTYuMjguMjYyLjU5LjMuOTEuMDQtLjMyLjE0Mi0uNjMuMzAyLS45MWwzMS42MDMtNTYuNDUyYTIuNDcgMi40NyAwIDAgMSAyLjExNy0xLjIxMmgxOC42NzVjMS42NTMuMDE0IDIuODkyIDIuMDk3IDIuMTE3IDMuNTYxbC0zMC45MjMgNTUuMzE2IDMwLjkyMyA1NS4yNGMuODQ4IDEuNDcyLS40MiAzLjY1MS0yLjExNyAzLjYzN0gxNjIuMDJhMi40NyAyLjQ3IDAgMCAxLTIuMTE3LTEuMjg4TDEyOC4zIDExNS4wMjZhMi40IDIuNCAwIDAgMS0uMzAxLS45MDkgMi40IDIuNCAwIDAgMS0uMzAxLjkxbC0zMS42OCA1Ni40NTJhMi40NyAyLjQ3IDAgMCAxLTIuMDQgMS4yODhINzUuMzAyYy0xLjY5Ny4wMTUtMi45NjUtMi4xNjUtMi4xMTctMy42MzdsMzAuOTIzLTU1LjI0LTMwLjkyMy01NS4zMTZjLS43NDEtMS4zMzYuMTYzLTMuMjc2IDEuNjYzLTMuNTYxIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type XamarinLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Xamarin, brand colour #3498DB. */
export function XamarinLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Xamarin", style, ...props }: XamarinLogoProps) {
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

export default XamarinLogo;
