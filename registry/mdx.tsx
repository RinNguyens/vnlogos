// MDX logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxYjFmMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTS43OSA3LjEyaDIyLjQyYS44LjggMCAwIDEgLjc5Ljh2OC4xN2EuOC44IDAgMCAxLS43OS43OUguNzlhLjguOCAwIDAgMS0uNzktLjhWNy45MmEuOC44IDAgMCAxIC43OS0uNzltMi41IDcuNlYxMS42bDEuOSAxLjkgMS45My0xLjk0djMuMTJoMS4wNlY5LjAxbC0zIDMtMi45NC0yLjk1djUuNjd6bTguNDUtMS44NC0xLjQ4LTEuNDctLjc0Ljc0IDIuNzQgMi43NSAyLjc1LTIuNzUtLjc1LS43NC0xLjQ3IDEuNDd2LTRoLTEuMDV6bTEwLjA0Ljk5TDE5LjYgMTEuN2wyLjIyLTIuMjItLjc0LS43NC0yLjIyIDIuMjItMi4yMi0yLjIyLS43NS43NCAyLjIyIDIuMjItMi4xOCAyLjE4Ljc1Ljc1IDIuMTgtMi4xOCAyLjE3IDIuMTd6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTS43OSA3LjEyaDIyLjQyYS44LjggMCAwIDEgLjc5Ljh2OC4xN2EuOC44IDAgMCAxLS43OS43OUguNzlhLjguOCAwIDAgMS0uNzktLjhWNy45MmEuOC44IDAgMCAxIC43OS0uNzltMi41IDcuNlYxMS42bDEuOSAxLjkgMS45My0xLjk0djMuMTJoMS4wNlY5LjAxbC0zIDMtMi45NC0yLjk1djUuNjd6bTguNDUtMS44NC0xLjQ4LTEuNDctLjc0Ljc0IDIuNzQgMi43NSAyLjc1LTIuNzUtLjc1LS43NC0xLjQ3IDEuNDd2LTRoLTEuMDV6bTEwLjA0Ljk5TDE5LjYgMTEuN2wyLjIyLTIuMjItLjc0LS43NC0yLjIyIDIuMjItMi4yMi0yLjIyLS43NS43NCAyLjIyIDIuMjItMi4xOCAyLjE4Ljc1Ljc1IDIuMTgtMi4xOCAyLjE3IDIuMTd6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjc5IDcuMTJoMjIuNDJhLjguOCAwIDAgMSAuNzkuOHY4LjE3YS44LjggMCAwIDEtLjc5Ljc5SC43OWEuOC44IDAgMCAxLS43OS0uOFY3LjkyYS44LjggMCAwIDEgLjc5LS43OW0yLjUgNy42VjExLjZsMS45IDEuOSAxLjkzLTEuOTR2My4xMmgxLjA2VjkuMDFsLTMgMy0yLjk0LTIuOTV2NS42N3ptOC40NS0xLjg0LTEuNDgtMS40Ny0uNzQuNzQgMi43NCAyLjc1IDIuNzUtMi43NS0uNzUtLjc0LTEuNDcgMS40N3YtNGgtMS4wNXptMTAuMDQuOTlMMTkuNiAxMS43bDIuMjItMi4yMi0uNzQtLjc0LTIuMjIgMi4yMi0yLjIyLTIuMjItLjc1Ljc0IDIuMjIgMi4yMi0yLjE4IDIuMTguNzUuNzUgMi4xOC0yLjE4IDIuMTcgMi4xN3oiLz48L3N2Zz4K\") center / contain no-repeat";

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
