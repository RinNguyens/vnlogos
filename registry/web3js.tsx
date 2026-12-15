// Web3.js logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0MCI+PHRpdGxlPndlYjNqczwvdGl0bGU+PHBhdGggZmlsbD0iIzgwODI4NSIgZD0iTTg1LjM3IDQzLjc4cy05LjQ5IDUuNDgtOS40OSAxNi40MnY1NC42N3MwIDEwLjk2LTkuNDkgNS40OC05LjQ4LTE2LjQyLTkuNDgtMTYuNDJWNDkuMjZxMC0xLjAyLjEtMmMxLjA0LTkuNjIgOS4zNy0xNC40MyA5LjM3LTE0LjQzTDQ3LjQyIDIxLjlsLS4wMy4wMmMtLjU3LjMyLTkuNDYgNS44LTkuNDYgMTYuNHY1NC42N3MwIDEwLjk1LTkuNDggNS40OC05LjUtMTYuNDItOS41LTE2LjQyVjI3LjM3YzAtMTAuOTQgOS41LTE2LjQxIDkuNS0xNi40MUw5LjQ5IDBTMCA1LjQ4IDAgMTYuNDJ2NTQuNjdzMCAzMi44NCAyOC40NCA0OS4yNmM4LjcyIDUuMDMgMTQuNzYgNS40MiAxOC45NiAzLjU2YTU0IDU0IDAgMCAwIDE4Ljk2IDE4LjMzYzI4LjQ0IDE2LjQxIDI4LjQ0LTE2LjQyIDI4LjQ0LTE2LjQyVjcxLjE1YzAtMTAuOTUgOS41LTE2LjQxIDkuNS0xNi40MXEtNC4zOC01LjUtNy43OS03LjQ3LTIuOS0xLjY4LTExLjE0LTMuNDgiLz48cGF0aCBmaWxsPSIjYmNiZWMwIiBkPSJNMTg5LjY0IDEzNi44MWMwLTMyLjQyIDI4LjQ1LTE2LjQxIDI4LjQ1LTE2LjQxTDI1NiAxNDIuMjl2MjEuOWwtMzcuOTEtMjEuOS0uMzQtLjE4LS4xMi0uMDZjLTEuOS0uOTItOS4wMy0zLjc4LTkuMDMgNS43MyAwIDEwLjk0IDkuNDkgMTYuNDIgOS40OSAxNi40MmwxOC45NSAxMC45NFMyNTYgMTg2LjA5IDI1NiAyMTguOTJzLTI4LjQ0IDE2LjQyLTI4LjQ0IDE2LjQybC0zNy45Mi0yMS45di0yMS44OWwzNy45MyAyMS45czkuNDkgNS40NyA5LjQ5LTUuNDgtOS40OS0xNi40Mi05LjQ5LTE2LjQybC05LjQ4LTUuNDdjLS41Ny0uMzQtMjguNDUtMTcuMTctMjguNDUtNDkuMjdNMTYxLjIgODcuNTdxOC41Ljk4IDExLjUzIDIuNzMgMy4yOSAxLjkgNy40MiA4LjIycy05LjQ4IDUuNDgtOS40OCAxNi40MnY1NC43NmMtLjAzIDEuODQtLjg2IDMyLjI1LTI4LjQ1IDE2LjMzcy0yOC40Mi00Ny4zMS0yOC40NC00OS4xOHYtLjA5bDE4Ljk2IDEwLjk2di4wM2MwIC43LjMyIDExLjA5IDkuNDggMTYuMzggOS4yIDUuMzEgOS40OC00LjgyIDkuNDktNS40NHYtNTQuN2MwLTEwLjk0IDkuNDktMTYuNDIgOS40OS0xNi40Mm0tNDcuMzkgNS42IDE4Ljk2IDEwLjkzVjEyNmwtMTguOTYtMTAuOTR6Ii8+PHBhdGggZmlsbD0iI2YxNjgyMiIgZD0iTTIxOC4wOSA0My43OGMtOC43NC01LjA1LTE2LjU3LTcuNS0yMy4yNC04LjUtMS43NC0zLjgtNi4wMS04LjI3LTE0LjY4LTEzLjIyLTI4LjQ0LTE2LjI0LTU2Ljg3LS4xNy01Ni44Ny0uMTdMODUuMzcgNDMuOGwxOC45NSAxMC45MyAzNy45Mi0yMS45czkuNDktNS40NyAxOC45NiAwYzkuNDggNS40OSAwIDEwLjk2IDAgMTAuOTZsLTM3LjkyIDIxLjkgMTguOTYgMTAuOTMgMzcuOTUtMjEuOWMuNTYtLjMzIDkuNzQtNS4zIDE4LjkyLjAxIDkuNDkgNS40OCAwIDEwLjk0IDAgMTAuOTRsLTM3LjkxIDIxLjkgMTguOTUgMTAuOTUgNDcuNC0yNy4zN3MxOC45Ni0xMC45NC05LjQ2LTI3LjM2Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjg5Ljc4UzAgMS4yOSAwIDIuMzJ2NS4xMnMwIDMuMDggMi42NyA0LjYyYy44MS40NyAxLjM4LjUgMS43Ny4zMy40LjYzLjk2IDEuMjUgMS43OCAxLjcyIDIuNjcgMS41NCAyLjY3LTEuNTQgMi42Ny0xLjU0VjcuNDVjMC0xLjAzLjg5LTEuNTQuODktMS41NGwzLjU1LTIuMDZzLjktLjUxIDEuNzggMGMuOS41MiAwIDEuMDMgMCAxLjAzbC0zLjU1IDIuMDUgMS43OCAxLjAzIDMuNTUtMi4wNmMuMDYtLjAzLjkyLS41IDEuNzggMCAuODkuNTIgMCAxLjAzIDAgMS4wM0wxNS4xIDlzLS44OS41MS0uODkgMS41NHY1LjEyczAgMS4wMy0uODguNTFjLS45LS41LS45LTEuNTQtLjktMS41NGwtMS43Ny0xLjAyczAgMy4wOCAyLjY3IDQuNjJTMTYgMTYuNjggMTYgMTYuNjh2LTUuMTNjMC0xLjAzLjg5LTEuNTQuODktMS41NGw0LjQ1LTIuNTdzMS43Ny0xLjAyLS45LTIuNTZhNiA2IDAgMCAwLTIuMTctLjhjLS4xNi0uMzUtLjU3LS43Ny0xLjM4LTEuMjQtMi42Ni0xLjUyLTUuMzMtLjAxLTUuMzMtLjAxTDggNC44OHMtLjg5LjUyLS44OSAxLjU0djUuMTNzMCAxLjAyLS44OS41YTEuOSAxLjkgMCAwIDEtLjg5LTEuNTNWNS40bC4wMS0uMmMuMS0uOS44OC0xLjM0Ljg4LTEuMzRMNC40NSAyLjgzYy0uMDYuMDMtLjkuNTQtLjkgMS41NHY1LjEyczAgMS4wMy0uODguNTJjLS45LS41Mi0uOS0xLjU0LS45LTEuNTRWMy4zNGMwLTEuMDIuOS0xLjU0LjktMS41NHptOS43OCA4LjczdjIuMDVsMS43OCAxLjAzdi0yLjA2em04LjQ0IDIuMThjLS42NyAwLTEuMzMuNC0xLjMzIDEuOTEgMCAzLjA0IDIuNjYgNC42MiAyLjY2IDQuNjJsLjkuNTFzLjg4LjUyLjg4IDEuNTQtLjg5LjUyLS44OS41MmwtMy41NS0yLjA2djIuMDZsMy41NSAyLjA1UzI0IDI0LjM4IDI0IDIxLjNzLTEuNzgtNC4xLTEuNzgtNC4xbC0xLjc3LTEuMDNzLS45LS41MS0uOS0xLjU0LjktLjUxLjktLjUxTDI0IDE2LjE3VjE0LjFsLTMuNTUtMi4wNXMtLjY3LS4zNy0xLjM0LS4zNyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type Web3jsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Web3.js, brand colour #F16822. */
export function Web3jsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Web3.js", style, ...props }: Web3jsLogoProps) {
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

export default Web3jsLogo;
