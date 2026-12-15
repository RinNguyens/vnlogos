// Box logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDYxZDUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTS45NTkgNS41MjNjLS41NCAwLS45NTkuNDItLjk1OS44OTl2Ny41NDlhNC41OSA0LjU5IDAgMCAwIDQuNjEzIDQuNDk0IDQuNzIgNC43MiAwIDAgMCA0LjEzNS0yLjQ1N2MuNzc5IDEuNDM4IDIuMzM3IDIuNDU3IDQuMDc0IDIuNDU3IDIuNTc3IDAgNC42NzQtMi4wMzcgNC42NzQtNC42MTMuMDYtMi40NTctMi4wMzctNC40OTUtNC42MTMtNC40OTUtMS43MzggMC0zLjI5NS45NTktNC4wNzQgMi4zOTctLjc4LTEuNDM4LTIuMzM4LTIuMzk3LTQuMTM1LTIuMzk3LTEuMDc5IDAtMi4wMzguMzYtMi44MTcuODk5VjYuNDIyYS45Mi45MiAwIDAgMC0uODk4LS44OTlNMTcuNjAyIDkuMjZhLjk1Ljk1IDAgMCAwLS43MDQuMTU4Yy0uMzYuMy0uNDc5Ljg5OS0uMTggMS4zMThsMi4zOTcgMy4xMTYtMi4zOTYgMy4xMTVjLS4zLjQyLS4yNC45Ni4xOCAxLjI2LjQxOS4zIDEuMDE2LjI5OCAxLjMxNi0uMTIybDIuMDM5LTIuNjM2IDIuMDk2IDIuNjk3Yy4zLjM2Ljg5OS40MTkgMS4zMTguMTIuMzYtLjMuNDItLjg0LjEyMS0xLjI1OWwtMi4zMzgtMy4xMTUgMi4zMzgtMy4wNTdjLjMtLjQxOS4yOTgtMS4wMTgtLjEyMS0xLjMxOC0uNDgtLjMtMS4wMTktLjI0LTEuMzE4LjE4bC0yLjA5NiAyLjU3Ni0yLjA0LTIuNjk1Yy0uMTQ5LS4xOC0uMzczLS4zLS42MTItLjMzOE00LjYxMyAxMS4xNTRjMS41NTggMCAyLjgxNyAxLjI2IDIuODE3IDIuNzU4IDAgMS41NTgtMS4yNTkgMi43NTYtMi44MTcgMi43NTZzLTIuODE2LTEuMTk4LTIuODE2LTIuNzU2YzAtMS40OTggMS4yNTgtMi43NTggMi44MTYtMi43NThtOC4yNyAwYzEuNTU4IDAgMi44MTYgMS4yNiAyLjgxNiAyLjc1OC0uMDYgMS41NTgtMS4zMTggMi43NTYtMi44MTYgMi43NTYtMS41NTggMC0yLjgxNy0xLjE5OC0yLjgxNy0yLjc1NiAwLTEuNDk4IDEuMjU5LTIuNzU4IDIuODE3LTIuNzU4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjk2IDUuNTJjLS41NCAwLS45Ni40Mi0uOTYuOXY3LjU1YTQuNiA0LjYgMCAwIDAgNC42MSA0LjVBNC43IDQuNyAwIDAgMCA4Ljc1IDE2YTQuNyA0LjcgMCAwIDAgNC4wNyAyLjQ1IDQuNjMgNC42MyAwIDAgMCA0LjY4LTQuNiA0LjUgNC41IDAgMCAwLTQuNjItNC41Yy0xLjczIDAtMy4zLjk2LTQuMDcgMi40YTQuNyA0LjcgMCAwIDAtNC4xNC0yLjRjLTEuMDcgMC0yLjAzLjM2LTIuODEuOVY2LjQyYS45LjkgMCAwIDAtLjktLjlNMTcuNiA5LjI2YTEgMSAwIDAgMC0uNy4xNiAxIDEgMCAwIDAtLjE4IDEuMzJsMi40IDMuMTEtMi40IDMuMTJjLS4zLjQyLS4yNC45Ni4xOCAxLjI2czEuMDEuMyAxLjMxLS4xM2wyLjA0LTIuNjMgMi4xIDIuN2MuMy4zNi45LjQxIDEuMzIuMTIuMzYtLjMuNDItLjg0LjEyLTEuMjZsLTIuMzQtMy4xMiAyLjM0LTMuMDVjLjMtLjQyLjMtMS4wMi0uMTItMS4zMi0uNDgtLjMtMS4wMi0uMjQtMS4zMi4xOGwtMi4xIDIuNTctMi4wNC0yLjdhMSAxIDAgMCAwLS42LS4zM20tMTMgMS45YTIuOCAyLjggMCAwIDEgMi44MiAyLjc1YzAgMS41Ni0xLjI2IDIuNzYtMi44MiAyLjc2UzEuOCAxNS40NyAxLjggMTMuOWEyLjggMi44IDAgMCAxIDIuODEtMi43Nm04LjI3IDBhMi44IDIuOCAwIDAgMSAyLjgyIDIuNzYgMi44NCAyLjg0IDAgMCAxLTIuODIgMi43NiAyLjc2IDIuNzYgMCAwIDEtMi44MS0yLjc2IDIuOCAyLjggMCAwIDEgMi44MS0yLjc2Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
