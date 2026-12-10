// MDX logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxYjFmMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTS43OSA3LjEyaDIyLjQyYy40MzYgMCAuNzkuMzU1Ljc5Ljc5MnY4LjE3NmEuNzkuNzkgMCAwIDEtLjc5Ljc5SC43OWEuNzkuNzkgMCAwIDEtLjc5LS43OVY3LjkxMmEuNzkuNzkgMCAwIDEgLjc5LS43OTF6bTIuNTA3IDcuNjA1di0zLjEyMmwxLjg5IDEuODlMNy4xMiAxMS41NnYzLjEyMmgxLjA1NXYtNS42N2wtMi45OSAyLjk5TDIuMjQgOS4wNTZ2NS42N2gxLjA1NXYtLjAwMVptOC40NC0xLjg0NS0xLjQ3NC0xLjQ3My0uNzQ2Ljc0NiAyLjc0NyAyLjc0NyAyLjc0NS0yLjc0Ny0uNzQ2LS43NDYtMS40NzMgMS40NzN2LTRoLTEuMDU0djRabTEwLjA0MS45ODctMi4xNzUtMi4xNzUgMi4yMi0yLjIyLS43NDYtLjc0Ni0yLjIyIDIuMjItMi4yMi0yLjIyLS43NDcuNzQ2IDIuMjIgMi4yMi0yLjE3NiAyLjE3Ny43NDYuNzQ2IDIuMTc3LTIuMTc3IDIuMTc2IDIuMTc1eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTS43OSA3LjEyaDIyLjQyYy40MzYgMCAuNzkuMzU1Ljc5Ljc5MnY4LjE3NmEuNzkuNzkgMCAwIDEtLjc5Ljc5SC43OWEuNzkuNzkgMCAwIDEtLjc5LS43OVY3LjkxMmEuNzkuNzkgMCAwIDEgLjc5LS43OTF6bTIuNTA3IDcuNjA1di0zLjEyMmwxLjg5IDEuODlMNy4xMiAxMS41NnYzLjEyMmgxLjA1NXYtNS42N2wtMi45OSAyLjk5TDIuMjQgOS4wNTZ2NS42N2gxLjA1NXYtLjAwMVptOC40NC0xLjg0NS0xLjQ3NC0xLjQ3My0uNzQ2Ljc0NiAyLjc0NyAyLjc0NyAyLjc0NS0yLjc0Ny0uNzQ2LS43NDYtMS40NzMgMS40NzN2LTRoLTEuMDU0djRabTEwLjA0MS45ODctMi4xNzUtMi4xNzUgMi4yMi0yLjIyLS43NDYtLjc0Ni0yLjIyIDIuMjItMi4yMi0yLjIyLS43NDcuNzQ2IDIuMjIgMi4yMi0yLjE3NiAyLjE3Ny43NDYuNzQ2IDIuMTc3LTIuMTc3IDIuMTc2IDIuMTc1eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjc5IDcuMTJoMjIuNDJjLjQzNiAwIC43OS4zNTUuNzkuNzkydjguMTc2YS43OS43OSAwIDAgMS0uNzkuNzlILjc5YS43OS43OSAwIDAgMS0uNzktLjc5VjcuOTEyYS43OS43OSAwIDAgMSAuNzktLjc5MXptMi41MDcgNy42MDV2LTMuMTIybDEuODkgMS44OUw3LjEyIDExLjU2djMuMTIyaDEuMDU1di01LjY3bC0yLjk5IDIuOTlMMi4yNCA5LjA1NnY1LjY3aDEuMDU1di0uMDAxWm04LjQ0LTEuODQ1LTEuNDc0LTEuNDczLS43NDYuNzQ2IDIuNzQ3IDIuNzQ3IDIuNzQ1LTIuNzQ3LS43NDYtLjc0Ni0xLjQ3MyAxLjQ3M3YtNGgtMS4wNTR2NFptMTAuMDQxLjk4Ny0yLjE3NS0yLjE3NSAyLjIyLTIuMjItLjc0Ni0uNzQ2LTIuMjIgMi4yMi0yLjIyLTIuMjItLjc0Ny43NDYgMi4yMiAyLjIyLTIuMTc2IDIuMTc3Ljc0Ni43NDYgMi4xNzctMi4xNzcgMi4xNzYgMi4xNzV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MdxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** MDX, brand colour #1B1F24. */
export function MdxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "MDX", style, ...props }: MdxLogoProps) {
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

export default MdxLogo;
