// Matrix logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTS42MzIuNTV2MjIuOUgyLjI4VjI0SDBWMGgyLjI4di41NXptNy4wNDMgNy4yNnYxLjE1N2guMDMzYTMuMyAzLjMgMCAwIDEgMS4xMTctMS4wMjRjLjQzMy0uMjQ1LjkzNi0uMzY1IDEuNS0uMzY1cS44MS4wMDIgMS40ODEuMzE0Yy40NDguMjA4Ljc4NS41ODIgMS4wMiAxLjEwOHEuMzgyLS41NjIgMS4wMzQtLjk5Mi42NTEtLjQzIDEuNTQ2LS40My42NzkgMCAxLjI2LjE2N2MuMzg4LjExLjcxNi4yODYuOTkzLjUzLjI3Ni4yNDUuNDg5LjU1OS42NDYuOTUxcS4yMjkuNTg3LjIzIDEuNDE3djUuNzI4aC0yLjM0OVYxMS41MnEwLS40My0uMDMyLS44MTJhMS44IDEuOCAwIDAgMC0uMTgtLjY2IDEuMSAxLjEgMCAwIDAtLjQzOC0uNDQ4cS0uMjkyLS4xNjUtLjc4NS0uMTY2LS40OTggMC0uODAzLjE4OWExLjQgMS40IDAgMCAwLS40OC40OTkgMiAyIDAgMCAwLS4yMzEuNjk2IDYgNiAwIDAgMC0uMDYuNzg1djQuNzY4aC0yLjM1di00LjhxLjAwMi0uMzgtLjAxOC0uNzUyYTIuMSAyLjEgMCAwIDAtLjE0My0uNjg4IDEuMDUgMS4wNSAwIDAgMC0uNDE1LS41MDNjLS4xOTQtLjEyNS0uNDc2LS4xOS0uODU0LS4xOXEtLjE2OCAwLS40MzkuMDc0Yy0uMTguMDUxLS4zNi4xNDMtLjUzLjI4MmExLjY0IDEuNjQgMCAwIDAtLjQzOS41OTVxLS4xOC4zOS0uMTggMS4wMnY0Ljk2Nkg1LjQ2VjcuODF6bTE1LjY5MyAxNS42NFYuNTVIMjEuNzJWMEgyNHYyNGgtMi4yOHYtLjU1eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTS42MzIuNTV2MjIuOUgyLjI4VjI0SDBWMGgyLjI4di41NXptNy4wNDMgNy4yNnYxLjE1N2guMDMzYTMuMyAzLjMgMCAwIDEgMS4xMTctMS4wMjRjLjQzMy0uMjQ1LjkzNi0uMzY1IDEuNS0uMzY1cS44MS4wMDIgMS40ODEuMzE0Yy40NDguMjA4Ljc4NS41ODIgMS4wMiAxLjEwOHEuMzgyLS41NjIgMS4wMzQtLjk5Mi42NTEtLjQzIDEuNTQ2LS40My42NzkgMCAxLjI2LjE2N2MuMzg4LjExLjcxNi4yODYuOTkzLjUzLjI3Ni4yNDUuNDg5LjU1OS42NDYuOTUxcS4yMjkuNTg3LjIzIDEuNDE3djUuNzI4aC0yLjM0OVYxMS41MnEwLS40My0uMDMyLS44MTJhMS44IDEuOCAwIDAgMC0uMTgtLjY2IDEuMSAxLjEgMCAwIDAtLjQzOC0uNDQ4cS0uMjkyLS4xNjUtLjc4NS0uMTY2LS40OTggMC0uODAzLjE4OWExLjQgMS40IDAgMCAwLS40OC40OTkgMiAyIDAgMCAwLS4yMzEuNjk2IDYgNiAwIDAgMC0uMDYuNzg1djQuNzY4aC0yLjM1di00LjhxLjAwMi0uMzgtLjAxOC0uNzUyYTIuMSAyLjEgMCAwIDAtLjE0My0uNjg4IDEuMDUgMS4wNSAwIDAgMC0uNDE1LS41MDNjLS4xOTQtLjEyNS0uNDc2LS4xOS0uODU0LS4xOXEtLjE2OCAwLS40MzkuMDc0Yy0uMTguMDUxLS4zNi4xNDMtLjUzLjI4MmExLjY0IDEuNjQgMCAwIDAtLjQzOS41OTVxLS4xOC4zOS0uMTggMS4wMnY0Ljk2Nkg1LjQ2VjcuODF6bTE1LjY5MyAxNS42NFYuNTVIMjEuNzJWMEgyNHYyNGgtMi4yOHYtLjU1eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjYzMi41NXYyMi45SDIuMjhWMjRIMFYwaDIuMjh2LjU1em03LjA0MyA3LjI2djEuMTU3aC4wMzNhMy4zIDMuMyAwIDAgMSAxLjExNy0xLjAyNGMuNDMzLS4yNDUuOTM2LS4zNjUgMS41LS4zNjVxLjgxLjAwMiAxLjQ4MS4zMTRjLjQ0OC4yMDguNzg1LjU4MiAxLjAyIDEuMTA4cS4zODItLjU2MiAxLjAzNC0uOTkyLjY1MS0uNDMgMS41NDYtLjQzLjY3OSAwIDEuMjYuMTY3Yy4zODguMTEuNzE2LjI4Ni45OTMuNTMuMjc2LjI0NS40ODkuNTU5LjY0Ni45NTFxLjIyOS41ODcuMjMgMS40MTd2NS43MjhoLTIuMzQ5VjExLjUycTAtLjQzLS4wMzItLjgxMmExLjggMS44IDAgMCAwLS4xOC0uNjYgMS4xIDEuMSAwIDAgMC0uNDM4LS40NDhxLS4yOTItLjE2NS0uNzg1LS4xNjYtLjQ5OCAwLS44MDMuMTg5YTEuNCAxLjQgMCAwIDAtLjQ4LjQ5OSAyIDIgMCAwIDAtLjIzMS42OTYgNiA2IDAgMCAwLS4wNi43ODV2NC43NjhoLTIuMzV2LTQuOHEuMDAyLS4zOC0uMDE4LS43NTJhMi4xIDIuMSAwIDAgMC0uMTQzLS42ODggMS4wNSAxLjA1IDAgMCAwLS40MTUtLjUwM2MtLjE5NC0uMTI1LS40NzYtLjE5LS44NTQtLjE5cS0uMTY4IDAtLjQzOS4wNzRjLS4xOC4wNTEtLjM2LjE0My0uNTMuMjgyYTEuNjQgMS42NCAwIDAgMC0uNDM5LjU5NXEtLjE4LjM5LS4xOCAxLjAydjQuOTY2SDUuNDZWNy44MXptMTUuNjkzIDE1LjY0Vi41NUgyMS43MlYwSDI0djI0aC0yLjI4di0uNTV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MatrixLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Matrix, brand colour #000000. */
export function MatrixLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Matrix", style, ...props }: MatrixLogoProps) {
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

export default MatrixLogo;
