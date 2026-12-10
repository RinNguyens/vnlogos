// Pinterest logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2NiMWYyNyIgZD0iTTAgMTI4LjAwMmMwIDUyLjQxNCAzMS41MTggOTcuNDQyIDc2LjYxOSAxMTcuMjM5LS4zNi04LjkzOC0uMDY0LTE5LjY2OCAyLjIyOC0yOS4zOTMgMi40NjEtMTAuMzkxIDE2LjQ3LTY5Ljc0OCAxNi40Ny02OS43NDhzLTQuMDg5LTguMTczLTQuMDg5LTIwLjI1MmMwLTE4Ljk2OSAxMC45OTQtMzMuMTM2IDI0LjY4Ni0zMy4xMzYgMTEuNjQzIDAgMTcuMjY4IDguNzQ1IDE3LjI2OCAxOS4yMTcgMCAxMS43MDQtNy40NjUgMjkuMjExLTExLjMwNCA0NS40MjYtMy4yMDcgMTMuNTc4IDYuODA4IDI0LjY1MyAyMC4yMDMgMjQuNjUzIDI0LjI1MiAwIDQwLjU4Ni0zMS4xNDkgNDAuNTg2LTY4LjA1NSAwLTI4LjA1NC0xOC44OTUtNDkuMDUyLTUzLjI2Mi00OS4wNTItMzguODI4IDAtNjMuMDE3IDI4Ljk1Ni02My4wMTcgNjEuMyAwIDExLjE1MiAzLjI4OCAxOS4wMTYgOC40MzggMjUuMTA2IDIuMzY4IDIuNzk3IDIuNjk3IDMuOTIyIDEuODQgNy4xMzQtLjYxNCAyLjM1NS0yLjAyNCA4LjAyNS0yLjYwOCAxMC4yNzItLjg1MiAzLjI0Mi0zLjQ3OSA0LjQwMS02LjQwOSAzLjIwNC0xNy44ODQtNy4zMDEtMjYuMjEzLTI2Ljg4Ni0yNi4yMTMtNDguOTAyIDAtMzYuMzYxIDMwLjY2Ni03OS45NjEgOTEuNDgyLTc5Ljk2MSA0OC44NyAwIDgxLjAzNSAzNS4zNjQgODEuMDM1IDczLjMyNSAwIDUwLjIxMy0yNy45MTYgODcuNzI2LTY5LjA2NiA4Ny43MjYtMTMuODE5IDAtMjYuODE4LTcuNDctMzEuMjcxLTE1Ljk1NSAwIDAtNy40MzEgMjkuNDkyLTkuMDA1IDM1LjE4Ny0yLjcxNCA5Ljg2OS04LjAyNiAxOS43MzMtMTIuODgzIDI3LjQyMWExMjcuOSAxMjcuOSAwIDAgMCAzNi4yNzcgNS4yNDljNzAuNjg0IDAgMTI3Ljk5Ni01Ny4zMDkgMTI3Ljk5Ni0xMjguMDA1QzI1Ni4wMDEgNTcuMzA5IDE5OC42ODkgMCAxMjguMDA1IDAgNTcuMzE0IDAgMCA1Ny4zMDkgMCAxMjguMDAyIi8+PC9zdmc+Cg==";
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
