// Wix logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwYzZlZmMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTAgNy4zNTQgMi4xMTMgOS4yOTJoLjgwMWExLjU0IDEuNTQgMCAwIDAgMS41MDYtMS4yMThsMS4zNTEtNi4zNGEuMTcuMTcgMCAwIDEgLjE2Ny0uMTM3Yy4wOCAwIC4xNS4wNTguMTY3LjEzN2wxLjM1MiA2LjM0YTEuNTQgMS41NCAwIDAgMCAxLjUwNiAxLjIxOGguODA1bDIuMTEzLTkuMjkyaC0uNTY1Yy0uNjIgMC0xLjE1OS40My0xLjI5NiAxLjAzNWwtMS4yNiA1LjU0NS0xLjEwNi01LjE3NmExLjc2IDEuNzYgMCAwIDAtMi4xOS0xLjMyNGMtLjYzOS4xNzYtMS4xMTMuNzE2LTEuMjUxIDEuMzY1bC0xLjA5NCA1LjEyNy0xLjI2LTUuNTM3QTEuMzMgMS4zMyAwIDAgMCAuNTYzIDcuMzU0em0xMy45OTIgMGEuOTUuOTUgMCAwIDAtLjk1MS45NXY4LjM0MmguNjM1YS45NS45NSAwIDAgMCAuOTUxLS45NVY3LjM1M2gtLjYzNXptMS43NzggMCAzLjE1OCA0LjY2LTMuMTQgNC42MzJoMS4zMjVjLjM2OCAwIC43MTItLjE4MS45MTgtLjQ4NmwxLjc1Ni0yLjU5YS4xMi4xMiAwIDAgMSAuMTk3IDBsMS43NTQgMi41OWMuMjA2LjMwNS41NS40ODYuOTE4LjQ4NmgxLjMyNmwtMy4xNC00LjYzMkwyNCA3LjM1NGgtMS4zMjZjLS4zNjggMC0uNzEyLjE4MS0uOTE4LjQ4NmwtMS43NzIgMi42MTdhLjEyLjEyIDAgMCAxLS4xOTcgMEwxOC4wMTQgNy44NGExLjExIDEuMTEgMCAwIDAtLjkxOC0uNDg2eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMCA3LjM1NCAyLjExMyA5LjI5MmguODAxYTEuNTQgMS41NCAwIDAgMCAxLjUwNi0xLjIxOGwxLjM1MS02LjM0YS4xNy4xNyAwIDAgMSAuMTY3LS4xMzdjLjA4IDAgLjE1LjA1OC4xNjcuMTM3bDEuMzUyIDYuMzRhMS41NCAxLjU0IDAgMCAwIDEuNTA2IDEuMjE4aC44MDVsMi4xMTMtOS4yOTJoLS41NjVjLS42MiAwLTEuMTU5LjQzLTEuMjk2IDEuMDM1bC0xLjI2IDUuNTQ1LTEuMTA2LTUuMTc2YTEuNzYgMS43NiAwIDAgMC0yLjE5LTEuMzI0Yy0uNjM5LjE3Ni0xLjExMy43MTYtMS4yNTEgMS4zNjVsLTEuMDk0IDUuMTI3LTEuMjYtNS41MzdBMS4zMyAxLjMzIDAgMCAwIC41NjMgNy4zNTR6bTEzLjk5MiAwYS45NS45NSAwIDAgMC0uOTUxLjk1djguMzQyaC42MzVhLjk1Ljk1IDAgMCAwIC45NTEtLjk1VjcuMzUzaC0uNjM1em0xLjc3OCAwIDMuMTU4IDQuNjYtMy4xNCA0LjYzMmgxLjMyNWMuMzY4IDAgLjcxMi0uMTgxLjkxOC0uNDg2bDEuNzU2LTIuNTlhLjEyLjEyIDAgMCAxIC4xOTcgMGwxLjc1NCAyLjU5Yy4yMDYuMzA1LjU1LjQ4Ni45MTguNDg2aDEuMzI2bC0zLjE0LTQuNjMyTDI0IDcuMzU0aC0xLjMyNmMtLjM2OCAwLS43MTIuMTgxLS45MTguNDg2bC0xLjc3MiAyLjYxN2EuMTIuMTIgMCAwIDEtLjE5NyAwTDE4LjAxNCA3Ljg0YTEuMTEgMS4xMSAwIDAgMC0uOTE4LS40ODZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type WixLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Wix, brand colour #0C6EFC. */
export function WixLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Wix", style, ...props }: WixLogoProps) {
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

export default WixLogo;
