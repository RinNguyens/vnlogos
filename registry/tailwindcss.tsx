// Tailwind CSS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE1NCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJ0YWlsd2luZGNzcy1hIiB4MT0iLTIuOCUiIHgyPSIxMDAlIiB5MT0iMzIlIiB5Mj0iNjcuNiUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyMjk4YmQiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMwZWQ3YjUiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI3RhaWx3aW5kY3NzLWEpIiBkPSJNMTI4IDBRNzYuOCAwIDY0IDUxLjIgODMuMiAyNS42IDEwOC44IDMyYzkuNyAyLjQgMTYuNyA5LjUgMjQuNCAxNy4zIDEyLjYgMTIuOCAyNyAyNy41IDU4LjggMjcuNXE1MS4yIDAgNjQtNTEuMi0xOS4yIDI1LjYtNDQuOCAxOS4yYy05LjctMi40LTE2LjctOS41LTI0LjQtMTcuM0MxNzQuMiAxNC43IDE1OS44IDAgMTI4IDBNNjQgNzYuOHEtNTEuMiAwLTY0IDUxLjIgMTkuMi0yNS42IDQ0LjgtMTkuMmM5LjcgMi40IDE2LjcgOS41IDI0LjQgMTcuMyAxMi42IDEyLjggMjcgMjcuNSA1OC44IDI3LjVxNTEuMiAwIDY0LTUxLjItMTkuMiAyNS42LTQ0LjggMTkuMmMtOS43LTIuNC0xNi43LTkuNS0yNC40LTE3LjMtMTIuNi0xMi44LTI3LTI3LjUtNTguOC0yNy41Ii8+PC9zdmc+Cg==";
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
