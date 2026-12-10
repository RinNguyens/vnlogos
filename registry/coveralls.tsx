// Coveralls logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzZjU3NjciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMTJ2MTJoMjRWMEgwem0xMy4xOTUtNi4xODcgMS4xNjcgMy41MTUgMi4yNTUuMDA1YzEuMjM4LjAwNSAyLjkxNi4wMTkgMy43MjcuMDM3bDEuNDcyLjAyOC0yLjk2OCAyLjE1MmMtMS42MyAxLjE4MS0yLjk3NiAyLjE4LTIuOTkgMi4yMTItLjAxLjAzMy40ODcgMS42MjcgMS4xMDYgMy41NC42MTkgMS45MTcgMS4xMiAzLjQ4NyAxLjExNiAzLjQ5Mi0uMDA1LjAxLTEuMzUtLjk0Ny0yLjk4Ni0yLjExOWEyMjkgMjI5IDAgMCAwLTMuMDMzLTIuMTYxYy0uMDI4LS4wMS0xLjQxMS45NDctMy4wNyAyLjEzOC0xLjY1NSAxLjE4NS0zLjAyIDIuMTUxLTMuMDI0IDIuMTQyLS4wMDQtLjAwNS40OTctMS41NzUgMS4xMTYtMy40OTIuNjE5LTEuOTEzIDEuMTE1LTMuNTA3IDEuMTA2LTMuNTQtLjAxNC0uMDMyLTEuMzYtMS4wMy0yLjk5LTIuMjEyTDIuMjMgOS4zOThsMS40NzItLjAyOGMuODExLS4wMTggMi40OS0uMDMyIDMuNzI3LS4wMzdsMi4yNTQtLjAwNSAxLjE2OC0zLjUxNWE1MTMgNTEzIDAgMCAxIDEuMTcxLTMuNTE2Yy4wMDUgMCAuNTMgMS41OCAxLjE3MiAzLjUxNnoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMTJ2MTJoMjRWMEgwem0xMy4xOTUtNi4xODcgMS4xNjcgMy41MTUgMi4yNTUuMDA1YzEuMjM4LjAwNSAyLjkxNi4wMTkgMy43MjcuMDM3bDEuNDcyLjAyOC0yLjk2OCAyLjE1MmMtMS42MyAxLjE4MS0yLjk3NiAyLjE4LTIuOTkgMi4yMTItLjAxLjAzMy40ODcgMS42MjcgMS4xMDYgMy41NC42MTkgMS45MTcgMS4xMiAzLjQ4NyAxLjExNiAzLjQ5Mi0uMDA1LjAxLTEuMzUtLjk0Ny0yLjk4Ni0yLjExOWEyMjkgMjI5IDAgMCAwLTMuMDMzLTIuMTYxYy0uMDI4LS4wMS0xLjQxMS45NDctMy4wNyAyLjEzOC0xLjY1NSAxLjE4NS0zLjAyIDIuMTUxLTMuMDI0IDIuMTQyLS4wMDQtLjAwNS40OTctMS41NzUgMS4xMTYtMy40OTIuNjE5LTEuOTEzIDEuMTE1LTMuNTA3IDEuMTA2LTMuNTQtLjAxNC0uMDMyLTEuMzYtMS4wMy0yLjk5LTIuMjEyTDIuMjMgOS4zOThsMS40NzItLjAyOGMuODExLS4wMTggMi40OS0uMDMyIDMuNzI3LS4wMzdsMi4yNTQtLjAwNSAxLjE2OC0zLjUxNWE1MTMgNTEzIDAgMCAxIDEuMTcxLTMuNTE2Yy4wMDUgMCAuNTMgMS41OCAxLjE3MiAzLjUxNnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAxMnYxMmgyNFYwSDB6bTEzLjE5NS02LjE4NyAxLjE2NyAzLjUxNSAyLjI1NS4wMDVjMS4yMzguMDA1IDIuOTE2LjAxOSAzLjcyNy4wMzdsMS40NzIuMDI4LTIuOTY4IDIuMTUyYy0xLjYzIDEuMTgxLTIuOTc2IDIuMTgtMi45OSAyLjIxMi0uMDEuMDMzLjQ4NyAxLjYyNyAxLjEwNiAzLjU0LjYxOSAxLjkxNyAxLjEyIDMuNDg3IDEuMTE2IDMuNDkyLS4wMDUuMDEtMS4zNS0uOTQ3LTIuOTg2LTIuMTE5YTIyOSAyMjkgMCAwIDAtMy4wMzMtMi4xNjFjLS4wMjgtLjAxLTEuNDExLjk0Ny0zLjA3IDIuMTM4LTEuNjU1IDEuMTg1LTMuMDIgMi4xNTEtMy4wMjQgMi4xNDItLjAwNC0uMDA1LjQ5Ny0xLjU3NSAxLjExNi0zLjQ5Mi42MTktMS45MTMgMS4xMTUtMy41MDcgMS4xMDYtMy41NC0uMDE0LS4wMzItMS4zNi0xLjAzLTIuOTktMi4yMTJMMi4yMyA5LjM5OGwxLjQ3Mi0uMDI4Yy44MTEtLjAxOCAyLjQ5LS4wMzIgMy43MjctLjAzN2wyLjI1NC0uMDA1IDEuMTY4LTMuNTE1YTUxMyA1MTMgMCAwIDEgMS4xNzEtMy41MTZjLjAwNSAwIC41MyAxLjU4IDEuMTcyIDMuNTE2eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CoverallsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Coveralls, brand colour #3F5767. */
export function CoverallsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Coveralls", style, ...props }: CoverallsLogoProps) {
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

export default CoverallsLogo;
