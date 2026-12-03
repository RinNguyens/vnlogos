// JUnit5 logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyNWExNjIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjg4NiA5Ljc2OXEyLjQ3IDAgMy45MTIgMS4zMDcgMS40NDIgMS4zMDggMS40NDIgMy41NjYgMCAyLjYxNi0xLjY0MyA0LjA5LTEuNjMyIDEuNDY1LTQuNjUgMS40NjUtMi43MzkgMC00LjMwMy0uODgzdi0yLjM4YTggOCAwIDAgMCAyLjA3OS43OTNxMS4xNzMuMjggMi4xOC4yOCAxLjc3NiAwIDIuNzA0LS43OTR0LjkyOC0yLjMyNXEwLTIuOTI4LTMuNzMzLTIuOTI5LS41MjUgMC0xLjI5Ny4xMTItLjc3MS4xLTEuMzUyLjIzNWwtMS4xNzQtLjY5My42MjYtNy45OEgxNi4xdjIuMzM1SDkuOTE5bC0uMzcgNC4wNDZxLjM5My0uMDY2Ljk1LS4xNTYuNTctLjA5IDEuMzg3LS4wOXpNMTIgMEM1LjM3MyAwIDAgNS4zNzMgMCAxMmExMiAxMiAwIDAgMCA2LjY1IDEwLjczOHYtMy42NzVoLjEzOGMuMDEuMDA0IDQuODYgMi40NjYgOC4wMjEgMCAzLjE2My0yLjQ2OCAxLjYyLTUuNzg1IDEuMDgtNi41NTctLjU0LS43NzEtMy4zMTctMi4wODMtNS43MDgtMS44NTEtMi4zOTEuMjMxLTIuMzkxLjMwOC0yLjM5MS4zMDhsLjYxNy03LjA5NiA3LjY4Ny0uMDc0Vi43NDRBMTIgMTIgMCAwIDAgMTEuOTk5IDB6bTQuMDk1Ljc0NHYzLjA0OWwtNy42ODguMDc0LS42MTcgNy4wOTZzMC0uMDc3IDIuMzkxLS4zMDhjMi4zOTItLjIzMiA1LjE2OSAxLjA4IDUuNzA4IDEuODUxLjU0Ljc3MiAyLjA4MyA0LjA4OS0xLjA4IDYuNTU3LTMuMTYgMi40NjctOC4wMTMuMDA0LTguMDIgMGgtLjE0djMuNjc1QTEyIDEyIDAgMCAwIDEyIDI0YzYuNjI4IDAgMTItNS4zNzMgMTItMTJBMTIuMDEgMTIuMDEgMCAwIDAgMTYuMzUuODNhOSA5IDAgMCAwLS4yNTUtLjA4Nk02LjI5OSAyMi41NTYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuODg2IDkuNzY5cTIuNDcgMCAzLjkxMiAxLjMwNyAxLjQ0MiAxLjMwOCAxLjQ0MiAzLjU2NiAwIDIuNjE2LTEuNjQzIDQuMDktMS42MzIgMS40NjUtNC42NSAxLjQ2NS0yLjczOSAwLTQuMzAzLS44ODN2LTIuMzhhOCA4IDAgMCAwIDIuMDc5Ljc5M3ExLjE3My4yOCAyLjE4LjI4IDEuNzc2IDAgMi43MDQtLjc5NHQuOTI4LTIuMzI1cTAtMi45MjgtMy43MzMtMi45MjktLjUyNSAwLTEuMjk3LjExMi0uNzcxLjEtMS4zNTIuMjM1bC0xLjE3NC0uNjkzLjYyNi03Ljk4SDE2LjF2Mi4zMzVIOS45MTlsLS4zNyA0LjA0NnEuMzkzLS4wNjYuOTUtLjE1Ni41Ny0uMDkgMS4zODctLjA5ek0xMiAwQzUuMzczIDAgMCA1LjM3MyAwIDEyYTEyIDEyIDAgMCAwIDYuNjUgMTAuNzM4di0zLjY3NWguMTM4Yy4wMS4wMDQgNC44NiAyLjQ2NiA4LjAyMSAwIDMuMTYzLTIuNDY4IDEuNjItNS43ODUgMS4wOC02LjU1Ny0uNTQtLjc3MS0zLjMxNy0yLjA4My01LjcwOC0xLjg1MS0yLjM5MS4yMzEtMi4zOTEuMzA4LTIuMzkxLjMwOGwuNjE3LTcuMDk2IDcuNjg3LS4wNzRWLjc0NEExMiAxMiAwIDAgMCAxMS45OTkgMHptNC4wOTUuNzQ0djMuMDQ5bC03LjY4OC4wNzQtLjYxNyA3LjA5NnMwLS4wNzcgMi4zOTEtLjMwOGMyLjM5Mi0uMjMyIDUuMTY5IDEuMDggNS43MDggMS44NTEuNTQuNzcyIDIuMDgzIDQuMDg5LTEuMDggNi41NTctMy4xNiAyLjQ2Ny04LjAxMy4wMDQtOC4wMiAwaC0uMTR2My42NzVBMTIgMTIgMCAwIDAgMTIgMjRjNi42MjggMCAxMi01LjM3MyAxMi0xMkExMi4wMSAxMi4wMSAwIDAgMCAxNi4zNS44M2E5IDkgMCAwIDAtLjI1NS0uMDg2TTYuMjk5IDIyLjU1NiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type JunitLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** JUnit5, brand colour #25A162. */
export function JunitLogo({ size = 48, variant = "icon", color = "currentColor", alt = "JUnit5", style, ...props }: JunitLogoProps) {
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

export default JunitLogo;
