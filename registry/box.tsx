// Box logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDYxZDUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTS45NTkgNS41MjNjLS41NCAwLS45NTkuNDItLjk1OS44OTl2Ny41NDlhNC41OSA0LjU5IDAgMCAwIDQuNjEzIDQuNDk0IDQuNzIgNC43MiAwIDAgMCA0LjEzNS0yLjQ1N2MuNzc5IDEuNDM4IDIuMzM3IDIuNDU3IDQuMDc0IDIuNDU3IDIuNTc3IDAgNC42NzQtMi4wMzcgNC42NzQtNC42MTMuMDYtMi40NTctMi4wMzctNC40OTUtNC42MTMtNC40OTUtMS43MzggMC0zLjI5NS45NTktNC4wNzQgMi4zOTctLjc4LTEuNDM4LTIuMzM4LTIuMzk3LTQuMTM1LTIuMzk3LTEuMDc5IDAtMi4wMzguMzYtMi44MTcuODk5VjYuNDIyYS45Mi45MiAwIDAgMC0uODk4LS44OTlNMTcuNjAyIDkuMjZhLjk1Ljk1IDAgMCAwLS43MDQuMTU4Yy0uMzYuMy0uNDc5Ljg5OS0uMTggMS4zMThsMi4zOTcgMy4xMTYtMi4zOTYgMy4xMTVjLS4zLjQyLS4yNC45Ni4xOCAxLjI2LjQxOS4zIDEuMDE2LjI5OCAxLjMxNi0uMTIybDIuMDM5LTIuNjM2IDIuMDk2IDIuNjk3Yy4zLjM2Ljg5OS40MTkgMS4zMTguMTIuMzYtLjMuNDItLjg0LjEyMS0xLjI1OWwtMi4zMzgtMy4xMTUgMi4zMzgtMy4wNTdjLjMtLjQxOS4yOTgtMS4wMTgtLjEyMS0xLjMxOC0uNDgtLjMtMS4wMTktLjI0LTEuMzE4LjE4bC0yLjA5NiAyLjU3Ni0yLjA0LTIuNjk1Yy0uMTQ5LS4xOC0uMzczLS4zLS42MTItLjMzOE00LjYxMyAxMS4xNTRjMS41NTggMCAyLjgxNyAxLjI2IDIuODE3IDIuNzU4IDAgMS41NTgtMS4yNTkgMi43NTYtMi44MTcgMi43NTZzLTIuODE2LTEuMTk4LTIuODE2LTIuNzU2YzAtMS40OTggMS4yNTgtMi43NTggMi44MTYtMi43NThtOC4yNyAwYzEuNTU4IDAgMi44MTYgMS4yNiAyLjgxNiAyLjc1OC0uMDYgMS41NTgtMS4zMTggMi43NTYtMi44MTYgMi43NTYtMS41NTggMC0yLjgxNy0xLjE5OC0yLjgxNy0yLjc1NiAwLTEuNDk4IDEuMjU5LTIuNzU4IDIuODE3LTIuNzU4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjk1OSA1LjUyM2MtLjU0IDAtLjk1OS40Mi0uOTU5Ljg5OXY3LjU0OWE0LjU5IDQuNTkgMCAwIDAgNC42MTMgNC40OTQgNC43MiA0LjcyIDAgMCAwIDQuMTM1LTIuNDU3Yy43NzkgMS40MzggMi4zMzcgMi40NTcgNC4wNzQgMi40NTcgMi41NzcgMCA0LjY3NC0yLjAzNyA0LjY3NC00LjYxMy4wNi0yLjQ1Ny0yLjAzNy00LjQ5NS00LjYxMy00LjQ5NS0xLjczOCAwLTMuMjk1Ljk1OS00LjA3NCAyLjM5Ny0uNzgtMS40MzgtMi4zMzgtMi4zOTctNC4xMzUtMi4zOTctMS4wNzkgMC0yLjAzOC4zNi0yLjgxNy44OTlWNi40MjJhLjkyLjkyIDAgMCAwLS44OTgtLjg5OU0xNy42MDIgOS4yNmEuOTUuOTUgMCAwIDAtLjcwNC4xNThjLS4zNi4zLS40NzkuODk5LS4xOCAxLjMxOGwyLjM5NyAzLjExNi0yLjM5NiAzLjExNWMtLjMuNDItLjI0Ljk2LjE4IDEuMjYuNDE5LjMgMS4wMTYuMjk4IDEuMzE2LS4xMjJsMi4wMzktMi42MzYgMi4wOTYgMi42OTdjLjMuMzYuODk5LjQxOSAxLjMxOC4xMi4zNi0uMy40Mi0uODQuMTIxLTEuMjU5bC0yLjMzOC0zLjExNSAyLjMzOC0zLjA1N2MuMy0uNDE5LjI5OC0xLjAxOC0uMTIxLTEuMzE4LS40OC0uMy0xLjAxOS0uMjQtMS4zMTguMThsLTIuMDk2IDIuNTc2LTIuMDQtMi42OTVjLS4xNDktLjE4LS4zNzMtLjMtLjYxMi0uMzM4TTQuNjEzIDExLjE1NGMxLjU1OCAwIDIuODE3IDEuMjYgMi44MTcgMi43NTggMCAxLjU1OC0xLjI1OSAyLjc1Ni0yLjgxNyAyLjc1NnMtMi44MTYtMS4xOTgtMi44MTYtMi43NTZjMC0xLjQ5OCAxLjI1OC0yLjc1OCAyLjgxNi0yLjc1OG04LjI3IDBjMS41NTggMCAyLjgxNiAxLjI2IDIuODE2IDIuNzU4LS4wNiAxLjU1OC0xLjMxOCAyLjc1Ni0yLjgxNiAyLjc1Ni0xLjU1OCAwLTIuODE3LTEuMTk4LTIuODE3LTIuNzU2IDAtMS40OTggMS4yNTktMi43NTggMi44MTctMi43NTgiLz48L3N2Zz4K\") center / contain no-repeat";

export type BoxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Box, brand colour #0061D5. */
export function BoxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Box", style, ...props }: BoxLogoProps) {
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

export default BoxLogo;
