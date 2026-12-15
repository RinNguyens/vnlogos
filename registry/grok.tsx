// Grok logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NiI+PHRpdGxlPkdyb2s8L3RpdGxlPjxwYXRoIGQ9Ik02My44IDU2LjhBOTYgOTYgMCAwIDEgMTY1LjUgMzVsMi40LjlhODMgODMgMCAwIDEgMTkuNSAxMC42TDE1OC41IDYwYTcxIDcxIDAgMCAwLTc2LjQgMTVjLTI1LjQgMjUuNC0zMC42IDY5LjUtLjggOThMMCAyNDUuN2M0LjMtNiA5LjUtMTEuNiAxNC44LTE3LjJsNS44LTYuMSAyLjYtMi44QzM4LjcgMjAzIDUyIDE4NS45IDQzLjcgMTYzbC0uOC0yYTk3IDk3IDAgMCAxIDIxLTEwNC4ybTE1Ni45LTIxLjVMMjU2IDBsLTEwLjEgMTRjLTIxLjEgMjkuOC0zMC41IDQ4LjUtMjEuMSA4OC43aC0uMWE5NS42IDk1LjYgMCAwIDEtMTQ4LjggMTAwbDI5LTEzLjVhNjkgNjkgMCAwIDAgNzYuMi0xNSA3MCA3MCAwIDAgMCAxNS03Ni40Yy0yLTQuOC04LTYtMTIuMS0zbC04NS4xIDYzTDIyMC44IDM1eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NiI+PHRpdGxlPkdyb2s8L3RpdGxlPjxwYXRoIGQ9Ik02My44MyA1Ni44NGE5NS44IDk1LjggMCAwIDEgMTAxLjcxLTIxLjg3bDIuMzIuOTJhODMgODMgMCAwIDEgMTkuNSAxMC42NWwtMjguODUgMTMuMzRjLTI2Ljg3LTExLjI4LTU3LjY1LTMuNi03Ni40NCAxNS4yLTI1LjQgMjUuNDItMzAuNTQgNjkuNDktLjc2IDk3Ljk2TDAgMjQ1Ljc2YzQuMy01LjkyIDkuNDYtMTEuNTcgMTQuNzUtMTcuMTdsNS44Mi02LjEzIDIuNi0yLjc4YzE1LjUzLTE2LjY1IDI4LjgxLTMzLjc3IDIwLjUtNTYuN2wtLjc3LTEuOTljLTE0LjU5LTM1LjUtNi4xLTc3LjEgMjAuOTMtMTA0LjE1TTIyMC44IDM1LjI2IDI1NiAwbC0xMC4xMyAxNC4wN2MtMjEuMSAyOS43Mi0zMC40NSA0OC40Mi0yMS4xIDg4LjY2bC0uMDctLjA3YzcuMjMgMzAuNzMtLjUgNjQuOC0yNS40NyA4OS44LTMxLjQ4IDMxLjU0LTgxLjg2IDM4LjU2LTEyMy4zNCAxMC4xOGwyOC45Mi0xMy40MWMyNi40OCAxMC40IDU1LjQ0IDUuODQgNzYuMjYtMTUgMjAuODItMjAuODUgMjUuNS01MS4yIDE1LjAzLTc2LjQ3LTEuOTktNC43OS03Ljk1LTUuOTktMTIuMTItMi45bC04NS4xMSA2Mi45TDIyMC43OSAzNS4xNHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMjQ2Ij48dGl0bGU+R3JvazwvdGl0bGU+PHBhdGggZD0iTTYzLjggNTYuOEE5NiA5NiAwIDAgMSAxNjUuNSAzNWwyLjQuOWE4MyA4MyAwIDAgMSAxOS41IDEwLjZMMTU4LjUgNjBhNzEgNzEgMCAwIDAtNzYuNCAxNWMtMjUuNCAyNS40LTMwLjYgNjkuNS0uOCA5OEwwIDI0NS43YzQuMy02IDkuNS0xMS42IDE0LjgtMTcuMmw1LjgtNi4xIDIuNi0yLjhDMzguNyAyMDMgNTIgMTg1LjkgNDMuNyAxNjNsLS44LTJhOTcgOTcgMCAwIDEgMjEtMTA0LjJtMTU2LjktMjEuNUwyNTYgMGwtMTAuMSAxNGMtMjEuMSAyOS44LTMwLjUgNDguNS0yMS4xIDg4LjdoLS4xYTk1LjYgOTUuNiAwIDAgMS0xNDguOCAxMDBsMjktMTMuNWE2OSA2OSAwIDAgMCA3Ni4yLTE1IDcwIDcwIDAgMCAwIDE1LTc2LjRjLTItNC44LTgtNi0xMi4xLTNsLTg1LjEgNjNMMjIwLjggMzV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GrokLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Grok. */
export function GrokLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Grok", style, ...props }: GrokLogoProps) {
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

export default GrokLogo;
