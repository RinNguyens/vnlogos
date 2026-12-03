// Turso logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0ZmY4ZDIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTIzLjMxLjgwMy0uNTYzLS40Mi0xLjExIDEuMTg5LS44OTEtMS4yODYtLjUxMi4yMzUuNzA0IDEuNzk4LS4zMjYuMzVMMTguMDgyIDBsLS41NzQuMjg0IDIuMjUgNC44MzYtMi4xMDguNzQxaC0uMDVsLTEuMTQzLTEuMzU5LTEuMTQ0IDEuMzZIOC42ODdsLTEuMTQ0LTEuMzYtMS4xNDYgMS4zNjNINi4zNkw0LjI0IDUuMTIgNi40OTEuMjg0IDUuOTE5IDBsLTIuNTMgMi42NjgtLjMyNy0uMzQ5LjcwNS0xLjc5OC0uNTEyLS4yMzYtLjg5IDEuMjg3TDEuMjUzLjM4Mi42OS44MDQgMi40MiAzLjY5bC0uODkuOTM5LjMxMSAyLjM3NSAyLjA2MS43ODdMMy45IDguODE3SDEuOTQ3di40NDRsLjc1NSAxLjA3OCAxLjE5Ny40MzN2Ni45NzFsMy4wNTcgNC41NUw3LjY1NyAyNGwxLjEwMS0xLjYwNkw5LjkgMjRsLjk5OS0xLjYwNkwxMiAyNGwxLjEwMi0xLjYwNkwxNC4xIDI0bDEuMTQxLTEuNjA2TDE2LjM0MyAyNGwuNzAxLTEuNzA2IDMuMDU4LTQuNTV2LTYuOTcybDEuMTk2LS40MzMuNzU2LTEuMDc4di0uNDQ0aC0xLjk1MmwuMDAzLTEuMDMgMi4wNTQtLjc4NC4zMTEtMi4zNzUtLjg5LS45Mzl6bS04LjkzIDE4LjcxOEg4LjAzM2wuNzkzLTEuNjE1Ljc5NCAxLjYxNS43OTMtMS4wODMuNzkzIDEuMDgzLjc5NC0xLjA4My43OTMgMS4wODMuNzk0LTEuMDgzemwuNzkzLTEuNjE1Ljc5NCAxLjYxNXptMy44ODYtNy4zOS0zLjMgMS4wODQtLjE0MyAzLjA2MS0yLjgyNy42MjctMi44MjYtLjYyNy0uMTQyLTMuMDYtMy4zLTEuMDg1di0xLjYzNWw0LjI2NiAxLjIxLS4wNTIgNC4xMjZoNC4xMDlsLS4wNTItNC4xMjcgNC4yNjYtMS4yMDl6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjMuMzEuODAzLS41NjMtLjQyLTEuMTEgMS4xODktLjg5MS0xLjI4Ni0uNTEyLjIzNS43MDQgMS43OTgtLjMyNi4zNUwxOC4wODIgMGwtLjU3NC4yODQgMi4yNSA0LjgzNi0yLjEwOC43NDFoLS4wNWwtMS4xNDMtMS4zNTktMS4xNDQgMS4zNkg4LjY4N2wtMS4xNDQtMS4zNi0xLjE0NiAxLjM2M0g2LjM2TDQuMjQgNS4xMiA2LjQ5MS4yODQgNS45MTkgMGwtMi41MyAyLjY2OC0uMzI3LS4zNDkuNzA1LTEuNzk4LS41MTItLjIzNi0uODkgMS4yODdMMS4yNTMuMzgyLjY5LjgwNCAyLjQyIDMuNjlsLS44OS45MzkuMzExIDIuMzc1IDIuMDYxLjc4N0wzLjkgOC44MTdIMS45NDd2LjQ0NGwuNzU1IDEuMDc4IDEuMTk3LjQzM3Y2Ljk3MWwzLjA1NyA0LjU1TDcuNjU3IDI0bDEuMTAxLTEuNjA2TDkuOSAyNGwuOTk5LTEuNjA2TDEyIDI0bDEuMTAyLTEuNjA2TDE0LjEgMjRsMS4xNDEtMS42MDZMMTYuMzQzIDI0bC43MDEtMS43MDYgMy4wNTgtNC41NXYtNi45NzJsMS4xOTYtLjQzMy43NTYtMS4wNzh2LS40NDRoLTEuOTUybC4wMDMtMS4wMyAyLjA1NC0uNzg0LjMxMS0yLjM3NS0uODktLjkzOXptLTguOTMgMTguNzE4SDguMDMzbC43OTMtMS42MTUuNzk0IDEuNjE1Ljc5My0xLjA4My43OTMgMS4wODMuNzk0LTEuMDgzLjc5MyAxLjA4My43OTQtMS4wODN6bC43OTMtMS42MTUuNzk0IDEuNjE1em0zLjg4Ni03LjM5LTMuMyAxLjA4NC0uMTQzIDMuMDYxLTIuODI3LjYyNy0yLjgyNi0uNjI3LS4xNDItMy4wNi0zLjMtMS4wODV2LTEuNjM1bDQuMjY2IDEuMjEtLjA1MiA0LjEyNmg0LjEwOWwtLjA1Mi00LjEyNyA0LjI2Ni0xLjIwOXoiLz48L3N2Zz4K\") center / contain no-repeat";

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
