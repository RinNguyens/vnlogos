// Coursera logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDU2ZDIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjM3NCAyMy45NzdjLTQuMTgzLS4yMS04LjAwNi0yLjYyNi05Ljk1OS02LjM0Ny0yLjA5Ny0zLjg1OC0xLjg3MS04Ljg2NC43MzItMTIuNDU0QzQuNzQ4IDEuMzM4IDkuNDk3LS42OTggMTQuMjgxLjIzYzQuNTgzLjg1NyA4LjM1MSA0LjQ5NCA5LjM1OCA4LjkxMSAxLjEyMiA0LjM0NC0uNDIzIDkuMTczLTMuOTI1IDEyLjA0LTIuMjg5IDEuOTUzLTUuMjk1IDIuOTU2LTguMzQgMi43OTd6bTcuNzA1LTguMDVhNTg5IDU4OSAwIDAgMC0zLjE3MS0xLjg4N2MtLjkwMyAxLjQ4My0yLjg4NSAyLjI0OC00LjU3IDEuNjY1LTIuMDI0LS42MzktMy4zOTQtMi45ODctMi40ODgtNS4xMzQuODAxLTIuMDA5IDIuNzktMi43MDcgNC4zNTctMi40NjRhNC4yIDQuMiAwIDAgMSAyLjYyMyAxLjY2OWMxLjA3Ny0uNjMxIDIuMTI4LTEuMjE4IDMuMTczLTEuODU1LTIuMDMtMy4xMTgtNi4xNTEtNC4yOTQtOS42NTYtMi43NTQtMy4xMyAxLjQyMy00Ljg5IDQuNjgtNC4zODggNy45MTkuNTQgMy41OTggMy43MyA2LjQ4NiA3LjcxNiA2LjQwNGE3LjY2IDcuNjYgMCAwIDAgNi40MDQtMy41NjMiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuMzc0IDIzLjk3N2MtNC4xODMtLjIxLTguMDA2LTIuNjI2LTkuOTU5LTYuMzQ3LTIuMDk3LTMuODU4LTEuODcxLTguODY0LjczMi0xMi40NTRDNC43NDggMS4zMzggOS40OTctLjY5OCAxNC4yODEuMjNjNC41ODMuODU3IDguMzUxIDQuNDk0IDkuMzU4IDguOTExIDEuMTIyIDQuMzQ0LS40MjMgOS4xNzMtMy45MjUgMTIuMDQtMi4yODkgMS45NTMtNS4yOTUgMi45NTYtOC4zNCAyLjc5N3ptNy43MDUtOC4wNWE1ODkgNTg5IDAgMCAwLTMuMTcxLTEuODg3Yy0uOTAzIDEuNDgzLTIuODg1IDIuMjQ4LTQuNTcgMS42NjUtMi4wMjQtLjYzOS0zLjM5NC0yLjk4Ny0yLjQ4OC01LjEzNC44MDEtMi4wMDkgMi43OS0yLjcwNyA0LjM1Ny0yLjQ2NGE0LjIgNC4yIDAgMCAxIDIuNjIzIDEuNjY5YzEuMDc3LS42MzEgMi4xMjgtMS4yMTggMy4xNzMtMS44NTUtMi4wMy0zLjExOC02LjE1MS00LjI5NC05LjY1Ni0yLjc1NC0zLjEzIDEuNDIzLTQuODkgNC42OC00LjM4OCA3LjkxOS41NCAzLjU5OCAzLjczIDYuNDg2IDcuNzE2IDYuNDA0YTcuNjYgNy42NiAwIDAgMCA2LjQwNC0zLjU2MyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CourseraLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Coursera, brand colour #0056D2. */
export function CourseraLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Coursera", style, ...props }: CourseraLogoProps) {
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

export default CourseraLogo;
