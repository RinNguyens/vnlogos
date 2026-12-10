// Tailwind CSS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE1NCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJ0YWlsd2luZGNzcy1hIiB4MT0iLTIuNzc4JSIgeDI9IjEwMCUiIHkxPSIzMiUiIHkyPSI2Ny41NTYlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMjI5OGJkIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGVkN2I1Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCN0YWlsd2luZGNzcy1hKSIgZD0iTTEyOCAwUTc2LjggMCA2NCA1MS4yIDgzLjIgMjUuNiAxMDguOCAzMmM5LjczNyAyLjQzNCAxNi42OTcgOS40OTkgMjQuNDAxIDE3LjMxOEMxNDUuNzUxIDYyLjA1NyAxNjAuMjc1IDc2LjggMTkyIDc2LjhxNTEuMiAwIDY0LTUxLjItMTkuMiAyNS42LTQ0LjggMTkuMmMtOS43MzctMi40MzQtMTYuNjk3LTkuNDk5LTI0LjQwMS0xNy4zMThDMTc0LjI0OSAxNC43NDMgMTU5LjcyNSAwIDEyOCAwTTY0IDc2LjhxLTUxLjIgMC02NCA1MS4yIDE5LjItMjUuNiA0NC44LTE5LjJjOS43MzcgMi40MzQgMTYuNjk3IDkuNDk5IDI0LjQwMSAxNy4zMThDODEuNzUxIDEzOC44NTcgOTYuMjc1IDE1My42IDEyOCAxNTMuNnE1MS4yIDAgNjQtNTEuMi0xOS4yIDI1LjYtNDQuOCAxOS4yYy05LjczNy0yLjQzNC0xNi42OTctOS40OTktMjQuNDAxLTE3LjMxOEMxMTAuMjQ5IDkxLjU0MyA5NS43MjUgNzYuOCA2NCA3Ni44Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDAxIDQuOHEtNC44IDAtNiA0LjggMS44LTIuNCA0LjItMS44Yy45MTMuMjI4IDEuNTY1Ljg5IDIuMjg4IDEuNjI0QzEzLjY2NiAxMC42MTggMTUuMDI3IDEyIDE4LjAwMSAxMnE0LjggMCA2LTQuOC0xLjggMi40LTQuMiAxLjhjLS45MTMtLjIyOC0xLjU2NS0uODktMi4yODgtMS42MjRDMTYuMzM3IDYuMTgyIDE0Ljk3NiA0LjggMTIuMDAxIDQuOG0tNiA3LjJxLTQuOCAwLTYgNC44IDEuOC0yLjQgNC4yLTEuOGMuOTEzLjIyOCAxLjU2NS44OSAyLjI4OCAxLjYyNCAxLjE3NyAxLjE5NCAyLjUzOCAyLjU3NiA1LjUxMiAyLjU3NnE0LjggMCA2LTQuOC0xLjggMi40LTQuMiAxLjhjLS45MTMtLjIyOC0xLjU2NS0uODktMi4yODgtMS42MjRDMTAuMzM3IDEzLjM4MiA4Ljk3NiAxMiA2LjAwMSAxMiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type TailwindcssLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Tailwind CSS, brand colour #06B6D4. */
export function TailwindcssLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Tailwind CSS", style, ...props }: TailwindcssLogoProps) {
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

export default TailwindcssLogo;
