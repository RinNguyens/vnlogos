// Codacy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48cGF0aCBkPSJtNDEuNCAxMDQuNi0zNy0xMEExMjggMTI4IDAgMCAxIDY0IDE3LjJsMTkgMzMuMWE5MCA5MCAwIDAgMC00MS43IDU0LjNtNjMuNC02My4yLTEwLTM3LjFhMTI4IDEyOCAwIDAgMSAzMy00LjN2MzguM2E5MCA5MCAwIDAgMC0yMyAzbTQ2LjQgMCAxMC0zN0ExMjggMTI4IDAgMCAxIDIzOC43IDY0bC0zMy4yIDE5YTkwIDkwIDAgMCAwLTU0LjMtNDEuNk0wIDEyNy44aDM4LjNhODkgODkgMCAwIDAgMyAyMy4xbC0zNyAxMGExMjggMTI4IDAgMCAxLTQuMy0zM20xNy4xIDYzLjggMzMuNC0xOS4xQTkxIDkxIDAgMCAwIDY0LjcgMTkxbC0yNy4xIDI3QTEyOCAxMjggMCAwIDEgMTcgMTkxLjhtNDcgNDYuNyAxOS0zMy4yYTg5IDg5IDAgMCAwIDQ0LjcgMTJ2MzguNEExMjcgMTI3IDAgMCAxIDY0IDIzOC41bTE0MS40LTY1LjggMzMuMiAxOS4yYTEyOCAxMjggMCAwIDEtNzcuNiA1OS41bC0xMC0zNy4xYTkwIDkwIDAgMCAwIDU0LjQtNDEuNm00Ni0xMC41TDIxNC43IDE1MmE4OSA4OSAwIDAgMCAwLTQ2LjVsMzcuMi05LjlhMTI4IDEyOCAwIDAgMS0uMyA2Ni41Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48cGF0aCBkPSJNNDEuNDIgMTA0LjYxIDQuMzUgOTQuN2ExMjggMTI4IDAgMCAxIDU5LjYxLTc3LjU2bDE5LjE4IDMzLjE4YTg5LjcgODkuNyAwIDAgMC00MS43MiA1NC4zbTYzLjM1LTYzLjI0TDk0LjggNC4zQTEyOCAxMjggMCAwIDEgMTI3Ljg4IDB2MzguMzVhOTAgOTAgMCAwIDAtMjMuMTEgMy4wMW00Ni40NyAwIDkuOTItMzcuMDFhMTI4LjIgMTI4LjIgMCAwIDEgNzcuNTcgNTkuNTFsLTMzLjI0IDE5LjE3YTg5LjcgODkuNyAwIDAgMC01NC4yNS00MS42N00wIDEyNy44NGgzOC4zNWE4OSA4OSAwIDAgMCAzLjAxIDIzLjFMNC4zIDE2MC44N0ExMjggMTI4IDAgMCAxIDAgMTI3LjgzbTE3LjEzIDYzLjkgMzMuMzktMTkuMTdhOTEgOTEgMCAwIDAgMTQuMjEgMTguNTFsLTI3LjE1IDI3LjFhMTI4IDEyOCAwIDAgMS0yMC40NS0yNi40M200Ni44MyA0Ni43OCAxOS4xOC0zMy4xOGE4OSA4OSAwIDAgMCA0NC42OSAxMS45NnYzOC4zNWExMjcgMTI3IDAgMCAxLTYzLjg3LTE3LjEzbTE0MS40OC02NS44NSAzMy4xOCAxOS4yMmExMjguMiAxMjguMiAwIDAgMS03Ny42MSA1OS40N2wtOS45Mi0zNy4wN2E4OS43IDg5LjcgMCAwIDAgNTQuMzUtNDEuNjJtNDYuMDItMTAuNDktMzYuODctMTAuMTJhODkuNCA4OS40IDAgMCAwIDAtNDYuNDNsMzcuMTgtOS45MmExMjggMTI4IDAgMCAxLS4zMSA2Ni40NyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMy44OCA5LjgyYTguNSA4LjUgMCAwIDEgMy44OC01LjA3bC4wNC0uMDJMNiAxLjYzQTEyIDEyIDAgMCAwIC40MiA4LjhsLS4wMi4wOHpNOS44MiAzLjlBOCA4IDAgMCAxIDEyIDMuNjFWLjAxaC0uMDJhMTIgMTIgMCAwIDAtMy4xNi40M0w4LjkuNDJ6bTQuMzYgMGE4LjUgOC41IDAgMCAxIDUuMDYgMy44OGwuMDIuMDQgMy4xMi0xLjhBMTIgMTIgMCAwIDAgMTUuMTkuNDVsLS4wOC0uMDJ6TTAgMTJxMCAxLjY2LjQzIDMuMThMLjQgMTUuMWwzLjQ4LS45M2E4IDggMCAwIDEtLjI4LTIuMTZ6bTEuNiA2cS44MiAxLjQgMS45IDIuNDdsMi41Ni0yLjU0YTkgOSAwIDAgMS0xLjMxLTEuN2wtLjAzLS4wM3pNNiAyMi4zOGExMiAxMiAwIDAgMCA1Ljk2IDEuNmguMDJ2LTMuNmE4LjMgOC4zIDAgMCAxLTQuMjItMS4xNGwuMDMuMDN6bTEzLjI2LTYuMTdhOC40IDguNCAwIDAgMS01LjA0IDMuODhsLS4wNS4wMS45MyAzLjQ4YTEyIDEyIDAgMCAwIDcuMjQtNS41MmwuMDMtLjA2em00LjMyLS45OWExMiAxMiAwIDAgMCAwLTYuM2wuMDIuMDgtMy40OC45NGE4IDggMCAwIDEtLjA0IDQuNGwuMDEtLjA1eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CodacyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Codacy, brand colour #222F29. */
export function CodacyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Codacy", style, ...props }: CodacyLogoProps) {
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

export default CodacyLogo;
