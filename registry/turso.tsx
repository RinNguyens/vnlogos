// Turso logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0ZmY4ZDIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTIzLjMxLjgtLjU2LS40Mi0xLjExIDEuMi0uOS0xLjMtLjUuMjQuNyAxLjgtLjMzLjM1TDE4LjA4IDBsLS41Ny4yOCAyLjI1IDQuODQtMi4xMS43NGgtLjA1TDE2LjQ2IDQuNSAxNS4zIDUuODZIOC43TDcuNTQgNC41IDYuNCA1Ljg2aC0uMDRsLTIuMTItLjc0TDYuNDkuMjggNS45MiAwIDMuMzkgMi42N2wtLjMzLS4zNS43LTEuOC0uNS0uMjQtLjkgMS4zLTEuMS0xLjJMLjY4LjhsMS43NCAyLjktLjg5Ljk0TDEuODQgN2wyLjA2Ljh2MS4wMkgxLjk1di40NGwuNzUgMS4wOCAxLjIuNDN2Ni45N2wzLjA2IDQuNTUuNyAxLjcxIDEuMS0xLjZMOS45IDI0bDEtMS42TDEyIDI0bDEuMS0xLjYgMSAxLjYgMS4xNC0xLjYgMS4xIDEuNi43LTEuNyAzLjA2LTQuNTZ2LTYuOTdsMS4yLS40My43NS0xLjA4di0uNDRIMjAuMVY3Ljc5TDIyLjE3IDdsLjMxLTIuMzctLjg5LS45NHptLTguOTMgMTguNzJIOC4wM2wuOC0xLjYxLjc5IDEuNjEuOC0xLjA4Ljc5IDEuMDguNzktMS4wOC44IDEuMDguNzktMS4wOHpsLjgtMS42MS43OSAxLjYxem0zLjg5LTcuMzktMy4zIDEuMDgtLjE1IDMuMDctMi44Mi42Mi0yLjgzLS42Mi0uMTQtMy4wNi0zLjMtMS4wOVYxMC41bDQuMjYgMS4yLS4wNSA0LjEzaDQuMTFMMTQgMTEuNzFsNC4yNi0xLjIxeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjMuMzEuOC0uNTYtLjQyLTEuMTEgMS4yLS45LTEuMy0uNS4yNC43IDEuOC0uMzMuMzVMMTguMDggMGwtLjU3LjI4IDIuMjUgNC44NC0yLjExLjc0aC0uMDVMMTYuNDYgNC41IDE1LjMgNS44Nkg4LjdMNy41NCA0LjUgNi40IDUuODZoLS4wNGwtMi4xMi0uNzRMNi40OS4yOCA1LjkyIDAgMy4zOSAyLjY3bC0uMzMtLjM1LjctMS44LS41LS4yNC0uOSAxLjMtMS4xLTEuMkwuNjguOGwxLjc0IDIuOS0uODkuOTRMMS44NCA3bDIuMDYuOHYxLjAySDEuOTV2LjQ0bC43NSAxLjA4IDEuMi40M3Y2Ljk3bDMuMDYgNC41NS43IDEuNzEgMS4xLTEuNkw5LjkgMjRsMS0xLjZMMTIgMjRsMS4xLTEuNiAxIDEuNiAxLjE0LTEuNiAxLjEgMS42LjctMS43IDMuMDYtNC41NnYtNi45N2wxLjItLjQzLjc1LTEuMDh2LS40NEgyMC4xVjcuNzlMMjIuMTcgN2wuMzEtMi4zNy0uODktLjk0em0tOC45MyAxOC43Mkg4LjAzbC44LTEuNjEuNzkgMS42MS44LTEuMDguNzkgMS4wOC43OS0xLjA4LjggMS4wOC43OS0xLjA4emwuOC0xLjYxLjc5IDEuNjF6bTMuODktNy4zOS0zLjMgMS4wOC0uMTUgMy4wNy0yLjgyLjYyLTIuODMtLjYyLS4xNC0zLjA2LTMuMy0xLjA5VjEwLjVsNC4yNiAxLjItLjA1IDQuMTNoNC4xMUwxNCAxMS43MWw0LjI2LTEuMjF6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type TursoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Turso, brand colour #4FF8D2. */
export function TursoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Turso", style, ...props }: TursoLogoProps) {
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

export default TursoLogo;
