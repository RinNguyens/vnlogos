// Codecov logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NSI+PHRpdGxlPkNvZGVjb3Y8L3RpdGxlPjxwYXRoIGZpbGw9IiNmMDciIGQ9Ik0xMjguMjkgMEM1Ny41OCAwIDAgNTYuOTggMCAxMjYuNDl2LjU3bDIxLjY3IDEyLjUzaC41N2MxMy42OC05LjEyIDMwLjIxLTEyLjUzIDQ2Ljc1LTkuNjggMTEuNCAyLjI3IDIyLjI0IDcuNCAzMC43OSAxNS4zOGwzLjk5IDMuNDIgMi4yOC00LjU2YzIuMjgtNC41NiA0LjU2LTguNTUgNi44NC0xMi41NCAxLjE0LTEuNyAyLjI4LTIuODQgMy40Mi00LjU1bDIuMjgtMi44NS0yLjg1LTIuMjhhOTMuNCA5My40IDAgMCAwLTQxLjYyLTE5LjM3Yy0xNC44Mi0yLjg1LTI5LjY1LTIuMjgtNDMuMzMgMi4yOCAxMC4yNi00NS4wMiA1MC4xNy03Ni45MiA5Ny41LTc2LjkyIDI2LjggMCA1MS44OCAxMC4yNSA3MC43IDI5LjA2YTkzLjUgOTMuNSAwIDAgMSAyNi44IDQ3Ljg2Yy04LjU2LTIuODUtMTcuNjgtNC0yNi44LTRoLTEuNzJjLTMuNDIgMC02Ljg0LjU4LTEwLjgzLjU4aC0uNTdjLTEuMTQgMC0yLjg1LjU3LTMuOTkuNTctMi4yOC41Ny00IC41Ny02LjI3IDEuMTRsLTEuNzEuNTctNS4xMyAxLjdoLS41N2MtNCAxLjE1LTcuNDIgMi44NS0xMS40IDQuNTYtMS43Mi41Ny0zLjQzIDEuNzEtNS4xNCAyLjg1aC0uNTdjLTguNTUgNS4xMy0xNi41MyAxMS40LTIyLjggMTkuMzdsLS41NyAxLjE0Yy0xLjcxIDIuMjgtMi44NSA0LTQgNS4xMy0xLjE0IDEuMTQtMS43IDIuODUtMi44NSA0LjU2bC0uNTcgMS4xNGMtMS4xNCAxLjctMS43IDMuNDItMi4yOCA0LjU2di41N2E2OCA2OCAwIDAgMC00LjU2IDExLjR2LjU2YTk3IDk3IDAgMCAwLTQuNTYgMjkuMDZ2MTAuODJjMCAxLjE0LjU3IDIuODUuNTcgNCAyLjg1IDEzLjY3IDkuMTIgMjYuNzcgMTguODIgMzguNzRsLjU3LjU3LjU2LS41N2M0LTQuNTYgMTMuMTItMTguOCAxNC4yNi0yNy4zNWE1OSA1OSAwIDAgMS02Ljg0LTI3LjM1YzAtMzEuOSAyNS4wOC01OC42OSA1Ny41OC02MC40aDIuMjhjMTMuMTItLjU3IDI2LjIzIDMuNDIgMzcuMDYgMTAuODNoLjU3TDI1NiAxMjcuMDZ2LS41N2MwLTMzLjYyLTEzLjExLTY1LjUzLTM3LjYzLTg5LjQ2QzE5NC40MiAxMy4xIDE2Mi40OSAwIDEyOC4yOSAwIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgLjQ4QzUuNC40OCAwIDUuODMgMCAxMi40di4wM2wyLjA0IDEuMTkuMDMtLjAyYTYgNiAwIDAgMSAzLjMtMS4wMnEuNTYgMCAxLjEuMWgtLjA0QTUuNyA1LjcgMCAwIDEgOS4zIDE0LjFsLjM1LjMzLjItLjQ0YTggOCAwIDAgMSAuOTktMS42MWwuMi0uMjYtLjI1LS4yMWE4LjMgOC4zIDAgMCAwLTMuODQtMS44bC0uMDUtLjAyYTguNiA4LjYgMCAwIDAtNC4wOC4yNWwuMDYtLjAxYTkuMyA5LjMgMCAwIDEgOS4xNC03LjIzIDkuMyA5LjMgMCAwIDEgNi42IDIuNzEgOSA5IDAgMCAxIDIuNSA0LjUgOCA4IDAgMCAwLTIuNS0uMzhoLS4xNXEtLjUzLjAxLTEuMDMuMDhoLjA0LS4wNGwtLjQuMDYtLjE2LjA0LS40LjA5LS4xMy4wMy0uNDkuMTQtLjAzLjAxcS0uNTMuMTgtMS4wNS40NGwtLjAyLjAyLS40Ny4yNS0uMDQuMDJhOCA4IDAgMCAwLTIuMSAxLjhsLS4wMi4wMi0uMDcuMS0uMzguNXEtLjEzLjE3LS4yOS40NWwtLjA2LjEtLjIzLjQzLS4wMi4wM3EtLjI1LjUxLS40NCAxLjA2bC0uMDEuMDZhOCA4IDAgMCAwLS40MSAyLjcxdi4xbC4wMi40NHYtLjA0bC4wNC40MXYuMDVsLjAyLjEuMDYuMzhhOC41IDguNSAwIDAgMCAxLjc0IDMuNjZsLjA0LjA1LjA1LS4wNWMuMzYtLjQzIDEuMjUtMS43NyAxLjMyLTIuNTh2LS4wM2E1LjYgNS42IDAgMCAxLS42NC0yLjYgNS43MyA1LjczIDAgMCAxIDUuNC01LjdoLjJhNiA2IDAgMCAxIDMuNDYgMS4wMmwuMDMuMDJMMjQgMTIuNDJ2LS4wM2ExMS44IDExLjggMCAwIDAtMy41MS04LjQzQTEyIDEyIDAgMCAwIDEyLjAxLjQ4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CodecovLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Codecov, brand colour #F01F7A. */
export function CodecovLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Codecov", style, ...props }: CodecovLogoProps) {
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

export default CodecovLogo;
