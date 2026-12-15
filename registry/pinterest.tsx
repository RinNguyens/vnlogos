// Pinterest logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2NiMWYyNyIgZD0iTTAgMTI4YzAgNTIuNDIgMzEuNTIgOTcuNDQgNzYuNjIgMTE3LjI0LS4zNi04Ljk0LS4wNy0xOS42NyAyLjIzLTI5LjRsMTYuNDctNjkuNzRzLTQuMS04LjE3LTQuMS0yMC4yNWMwLTE4Ljk3IDExLTMzLjE0IDI0LjctMzMuMTQgMTEuNjQgMCAxNy4yNiA4Ljc1IDE3LjI2IDE5LjIyIDAgMTEuNy03LjQ2IDI5LjIxLTExLjMgNDUuNDMtMy4yIDEzLjU3IDYuOCAyNC42NSAyMC4yIDI0LjY1IDI0LjI1IDAgNDAuNTktMzEuMTUgNDAuNTktNjguMDYgMC0yOC4wNS0xOC45LTQ5LjA1LTUzLjI3LTQ5LjA1LTM4LjgyIDAtNjMuMDEgMjguOTYtNjMuMDEgNjEuMyAwIDExLjE1IDMuMjkgMTkuMDIgOC40NCAyNS4xIDIuMzYgMi44IDIuNyAzLjkzIDEuODQgNy4xNC0uNjIgMi4zNi0yLjAzIDguMDMtMi42MSAxMC4yNy0uODUgMy4yNS0zLjQ4IDQuNC02LjQxIDMuMi0xNy44OS03LjMtMjYuMjEtMjYuODgtMjYuMjEtNDguOSAwLTM2LjM2IDMwLjY2LTc5Ljk2IDkxLjQ4LTc5Ljk2IDQ4Ljg3IDAgODEuMDMgMzUuMzcgODEuMDMgNzMuMzMgMCA1MC4yMS0yNy45MSA4Ny43My02OS4wNiA4Ny43My0xMy44MiAwLTI2LjgyLTcuNDctMzEuMjctMTUuOTYgMCAwLTcuNDQgMjkuNS05IDM1LjE5LTIuNzIgOS44Ny04LjA0IDE5LjczLTEyLjkgMjcuNDJBMTI4IDEyOCAwIDAgMCAxMjggMjU2YzcwLjY5IDAgMTI4LTU3LjMxIDEyOC0xMjhDMjU2IDU3LjMgMTk4LjcgMCAxMjggMFMwIDU3LjMgMCAxMjgiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDE3IDBDNS4zOTYgMCAuMDI5IDUuMzY3LjAyOSAxMS45ODdjMCA1LjA3OSAzLjE1OCA5LjQxNyA3LjYxOCAxMS4xNjItLjEwNS0uOTQ5LS4xOTktMi40MDMuMDQxLTMuNDM5LjIxOS0uOTM3IDEuNDA2LTUuOTU3IDEuNDA2LTUuOTU3cy0uMzU5LS43Mi0uMzU5LTEuNzgxYzAtMS42NjMuOTY3LTIuOTExIDIuMTY4LTIuOTExIDEuMDI0IDAgMS41MTguNzY5IDEuNTE4IDEuNjg4IDAgMS4wMjktLjY1MyAyLjU2Ny0uOTkyIDMuOTkyLS4yODUgMS4xOTMuNiAyLjE2NSAxLjc3NSAyLjE2NSAyLjEyOCAwIDMuNzY4LTIuMjQ1IDMuNzY4LTUuNDg3IDAtMi44NjEtMi4wNjMtNC44NjktNS4wMDgtNC44NjktMy40MSAwLTUuNDA5IDIuNTYyLTUuNDA5IDUuMTk5IDAgMS4wMzMuMzk0IDIuMTQzLjg4OSAyLjc0MS4wOTkuMTIuMTEyLjIyNS4wODUuMzQ1LS4wOS4zNzUtLjI5MyAxLjE5OS0uMzM0IDEuMzYzLS4wNTMuMjI1LS4xNzIuMjcxLS40MDEuMTY1LTEuNDk1LS42OS0yLjQzMy0yLjg3OC0yLjQzMy00LjY0NiAwLTMuNzc2IDIuNzQ4LTcuMjUyIDcuOTItNy4yNTIgNC4xNTggMCA3LjM5MiAyLjk2NyA3LjM5MiA2LjkyMyAwIDQuMTM1LTIuNjA3IDcuNDYyLTYuMjMzIDcuNDYyLTEuMjE0IDAtMi4zNTQtLjYyOS0yLjc1OC0xLjM3OWwtLjc0OSAyLjg0OGMtLjI2OSAxLjA0NS0xLjAwNCAyLjM1Mi0xLjQ5OCAzLjE0NiAxLjEyMy4zNDUgMi4zMDYuNTM1IDMuNTUuNTM1IDYuNjA3IDAgMTEuOTg1LTUuMzY1IDExLjk4NS0xMS45ODdDMjMuOTcgNS4zOSAxOC41OTIuMDI2IDExLjk4NS4wMjZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type PinterestLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Pinterest, brand colour #BD081C. */
export function PinterestLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Pinterest", style, ...props }: PinterestLogoProps) {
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

export default PinterestLogo;
