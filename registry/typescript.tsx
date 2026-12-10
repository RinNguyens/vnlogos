// TypeScript logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlR5cGVTY3JpcHQ8L3RpdGxlPjxwYXRoIGZpbGw9IiMzMTc4YzYiIGQ9Ik0yMCAwaDIxNmMxMS4wNDYgMCAyMCA4Ljk1NCAyMCAyMHYyMTZjMCAxMS4wNDYtOC45NTQgMjAtMjAgMjBIMjBjLTExLjA0NiAwLTIwLTguOTU0LTIwLTIwVjIwQzAgOC45NTQgOC45NTQgMCAyMCAwIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE1MC41MTggMjAwLjQ3NXYyNy42MnE2LjczOCAzLjQ1MyAxNS45MzggNS4xNzlUMTg1Ljg0OSAyMzVxOS45MzQgMCAxOC44NzQtMS44OTl0MTUuNjc4LTYuMjU3cTYuNzM4LTQuMzU5IDEwLjY2OS0xMS4zOTQgMy45My03LjAzMyAzLjkzLTE3LjM5MSAwLTcuNTEtMi4yNDYtMTMuMTYzYTMwLjggMzAuOCAwIDAgMC02LjQ3OS0xMC4wNTVxLTQuMjMyLTQuNDAyLTEwLjE0OS03Ljg5OHQtMTMuMzQ3LTYuNjAycS01LjQ0Mi0yLjI0NS05Ljc2MS00LjM1OXQtNy4zNDItNC4zMTZxLTMuMDI0LTIuMi00LjY2NS00LjY2MXQtMS42NDEtNS41NjdxMC0yLjg0OCAxLjQ2OC01LjEzNSAxLjQ2OS0yLjI4OCA0LjE0Ny0zLjkyN3Q2LjU2NS0yLjU0N3EzLjg4Ny0uOTA2IDguNjM4LS45MDYgMy40NTYgMCA3LjI5OS41MTggMy44NDQuNTE3IDcuNzMyIDEuNTk3YTU0IDU0IDAgMCAxIDcuNTU4IDIuNzE5IDQxLjcgNDEuNyAwIDAgMSA2Ljc4MSAzLjc5N3YtMjUuODA3cS02LjMwNi0yLjQxNy0xMy43NzgtMy41ODJUMTk4LjYzMyAxMDdxLTkuODQ3IDAtMTguNjU4IDIuMTE1LTguODExIDIuMTE0LTE1LjUwNiA2LjYwMi02LjY5NCA0LjQ5LTEwLjU4MiAxMS40MzdRMTUwIDEzNC4xMDIgMTUwIDE0My43NjlxMCAxMi4zNDIgNy4xMjcgMjEuMDZ0MjEuNjM4IDE0Ljc1OWEyOTIgMjkyIDAgMCAxIDEwLjYyNSA0LjU3NXE0LjkyNCAyLjI0NCA4LjUwOSA0LjY2dDUuNjU4IDUuMjY1IDIuMDczIDYuNDc0YTkuOSA5LjkgMCAwIDEtMS4yOTYgNC45NjNxLTEuMjk1IDIuMjg3LTMuOTMgMy45N3QtNi41NjUgMi42MzItOS4yLjk1cS04Ljk4MyAwLTE3Ljc5NC0zLjE1MXQtMTYuMzI3LTkuNDUxbS00Ni4wMzYtNjguNzMzSDE0MFYxMDlINDF2MjIuNzQyaDM1LjM0NVYyMzNoMjguMTM3eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS4xMjUgMEMuNTAyIDAgMCAuNTAyIDAgMS4xMjV2MjEuNzVDMCAyMy40OTguNTAyIDI0IDEuMTI1IDI0aDIxLjc1Yy42MjMgMCAxLjEyNS0uNTAyIDEuMTI1LTEuMTI1VjEuMTI1QzI0IC41MDIgMjMuNDk4IDAgMjIuODc1IDB6bTE3LjM2MyA5Ljc1cS45MTggMCAxLjYyNy4xMTFhNi40IDYuNCAwIDAgMSAxLjMwNi4zNHYyLjQ1OGE0IDQgMCAwIDAtLjY0My0uMzYxIDUgNSAwIDAgMC0uNzE3LS4yNiA1LjUgNS41IDAgMCAwLTEuNDI2LS4ycS0uNDUgMC0uODE5LjA4NmEyLjEgMi4xIDAgMCAwLS42MjMuMjQycS0uMjU0LjE1Ni0uMzkzLjM3NGEuOS45IDAgMCAwLS4xNC40OXEwIC4yOTQuMTU2LjUyOS4xNTYuMjM0LjQ0My40NDRjLjI4Ny4yMS40MjMuMjc2LjY5Ni40MXEuNDEuMjAzLjkyNi40MTYuNzA1LjI5NiAxLjI2Ni42MjguNTYxLjMzMy45NjMuNzUzLjQwMi40MTguNjE0Ljk1Ny4yMTMuNTM4LjIxNCAxLjI1MyAwIC45ODYtLjM3MyAxLjY1NmEzIDMgMCAwIDEtMS4wMTIgMS4wODUgNC40IDQuNCAwIDAgMS0xLjQ4Ny41OTZxLS44NS4xOC0xLjc5LjE4YTEwIDEwIDAgMCAxLTEuODQtLjE2NCA1LjUgNS41IDAgMCAxLTEuNTEyLS40OTN2LTIuNjNhNS4wMyA1LjAzIDAgMCAwIDMuMjM3IDEuMnEuNSAwIC44NzItLjA5LjM3My0uMDkuNjIzLS4yNS4yNDktLjE2Mi4zNzMtLjM4YTEuMDIgMS4wMiAwIDAgMC0uMDc0LTEuMDg5IDIuMSAyLjEgMCAwIDAtLjUzNy0uNSA1LjYgNS42IDAgMCAwLS44MDctLjQ0NCAyOCAyOCAwIDAgMC0xLjAwNy0uNDM2cS0xLjM3Ny0uNTc1LTIuMDUzLTEuNDA1dC0uNjc2LTIuMDA1cTAtLjkyLjM2OS0xLjU4Mi4zNjgtLjY2MiAxLjAwNC0xLjA4OWE0LjUgNC41IDAgMCAxIDEuNDctLjYyOSA3LjUgNy41IDAgMCAxIDEuNzctLjIwMW0tMTUuMTEzLjE4OGg5LjU2M3YyLjE2Nkg5LjUwNnY5LjY0Nkg2Ljc4OXYtOS42NDZIMy4zNzV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type TypescriptLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** TypeScript, brand colour #3178C6. */
export function TypescriptLogo({ size = 48, variant = "icon", color = "currentColor", alt = "TypeScript", style, ...props }: TypescriptLogoProps) {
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

export default TypescriptLogo;
