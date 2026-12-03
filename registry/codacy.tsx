// Codacy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48cGF0aCBkPSJtNDEuNDE2IDEwNC42MTItMzcuMDctOS45MTlBMTI4LjEzIDEyOC4xMyAwIDAgMSA2My45NjQgMTcuMTNsMTkuMTc0IDMzLjE4M2E4OS43MyA4OS43MyAwIDAgMC00MS43MjIgNTQuM202My4zNS02My4yNDgtOS45Ny0zNy4wNjlBMTI4LjMgMTI4LjMgMCAwIDEgMTI3Ljg3NSAwdjM4LjM0OGE5MCA5MCAwIDAgMC0yMy4xMSAzLjAxNm00Ni40NzcgMCA5LjkyLTM3LjAxOGExMjguMTggMTI4LjE4IDAgMCAxIDc3LjU2NCA1OS41MTZsLTMzLjIzNSAxOS4xNzNhODkuNzMgODkuNzMgMCAwIDAtNTQuMjQ5LTQxLjY3TTAgMTI3LjgyNWgzOC4zNDhhODkuMiA4OS4yIDAgMCAwIDMuMDE2IDIzLjExMWwtMzcuMDY5IDkuOTJBMTI3LjggMTI3LjggMCAwIDEgMCAxMjcuODI2bTE3LjEyOSA2My45MTMgMzMuMzg4LTE5LjE3NGE5MSA5MSAwIDAgMCAxNC4yMTQgMTguNTFsLTI3LjE1IDI3LjA5OGExMjcuOCAxMjcuOCAwIDAgMS0yMC40NTItMjYuNDM0bTQ2LjgzNSA0Ni43ODQgMTkuMTc0LTMzLjE4M2E4OS4xIDg5LjEgMCAwIDAgNDQuNjg4IDExLjk2NHYzOC4zNDhhMTI3LjE2IDEyNy4xNiAwIDAgMS02My44NjItMTcuMTI5bTE0MS40NzctNjUuODU1IDMzLjE4MyAxOS4yMjVhMTI4LjE4IDEyOC4xOCAwIDAgMS03Ny42MTUgNTkuNDY0bC05LjkyLTM3LjA3YTg5LjczIDg5LjczIDAgMCAwIDU0LjM1Mi00MS42Mm00Ni4wMTctMTAuNDgyLTM2Ljg2NS0xMC4xMjRhODkuNCA4OS40IDAgMCAwIDAtNDYuNDI2bDM3LjE3Mi05LjkyYTEyOC4xIDEyOC4xIDAgMCAxLS4zMDcgNjYuNDciLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48cGF0aCBkPSJtNDEuNDE2IDEwNC42MTItMzcuMDctOS45MTlBMTI4LjEzIDEyOC4xMyAwIDAgMSA2My45NjQgMTcuMTNsMTkuMTc0IDMzLjE4M2E4OS43MyA4OS43MyAwIDAgMC00MS43MjIgNTQuM202My4zNS02My4yNDgtOS45Ny0zNy4wNjlBMTI4LjMgMTI4LjMgMCAwIDEgMTI3Ljg3NSAwdjM4LjM0OGE5MCA5MCAwIDAgMC0yMy4xMSAzLjAxNm00Ni40NzcgMCA5LjkyLTM3LjAxOGExMjguMTggMTI4LjE4IDAgMCAxIDc3LjU2NCA1OS41MTZsLTMzLjIzNSAxOS4xNzNhODkuNzMgODkuNzMgMCAwIDAtNTQuMjQ5LTQxLjY3TTAgMTI3LjgyNWgzOC4zNDhhODkuMiA4OS4yIDAgMCAwIDMuMDE2IDIzLjExMWwtMzcuMDY5IDkuOTJBMTI3LjggMTI3LjggMCAwIDEgMCAxMjcuODI2bTE3LjEyOSA2My45MTMgMzMuMzg4LTE5LjE3NGE5MSA5MSAwIDAgMCAxNC4yMTQgMTguNTFsLTI3LjE1IDI3LjA5OGExMjcuOCAxMjcuOCAwIDAgMS0yMC40NTItMjYuNDM0bTQ2LjgzNSA0Ni43ODQgMTkuMTc0LTMzLjE4M2E4OS4xIDg5LjEgMCAwIDAgNDQuNjg4IDExLjk2NHYzOC4zNDhhMTI3LjE2IDEyNy4xNiAwIDAgMS02My44NjItMTcuMTI5bTE0MS40NzctNjUuODU1IDMzLjE4MyAxOS4yMjVhMTI4LjE4IDEyOC4xOCAwIDAgMS03Ny42MTUgNTkuNDY0bC05LjkyLTM3LjA3YTg5LjczIDg5LjczIDAgMCAwIDU0LjM1Mi00MS42Mm00Ni4wMTctMTAuNDgyLTM2Ljg2NS0xMC4xMjRhODkuNCA4OS40IDAgMCAwIDAtNDYuNDI2bDM3LjE3Mi05LjkyYTEyOC4xIDEyOC4xIDAgMCAxLS4zMDcgNjYuNDciLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMy44ODMgOS44MjVhOC40NiA4LjQ2IDAgMCAxIDMuODc1LTUuMDdsLjA0LS4wMjEtMS44MDMtMy4xMTNDMy4yNzYgMy4yMTIgMS4yNjggNS43NjkuNDI3IDguODFsLS4wMi4wODR6bTUuOTQxLTUuOTMxYTguMyA4LjMgMCAwIDEgMi4xNjQtLjI4M2guMDA1Vi4wMTZoLS4wMTlhMTIgMTIgMCAwIDAtMy4xNjUuNDIxbC4wODQtLjAyem00LjM1NC4wMDNhOC40NSA4LjQ1IDAgMCAxIDUuMDYzIDMuODc1bC4wMjEuMDQgMy4xMTctMS43OTljLTEuNTkxLTIuNzE4LTQuMTQ2LTQuNzI2LTcuMTg2LTUuNTY4bC0uMDg0LS4wMnpNMCAxMnYuMDA2YzAgMS4xLjE0OCAyLjE2NS40MjUgMy4xNzdsLS4wMi0uMDg0IDMuNDc2LS45MjlhOCA4IDAgMCAxLS4yODQtMi4xNjF2LS4wMDh6bTEuNjA1IDUuOTk1Yy41NS45NDEgMS4xOCAxLjc1NCAxLjkwMSAyLjQ3NWwyLjU1My0yLjU0YTguNiA4LjYgMCAwIDEtMS4zMTMtMS42OTVsLS4wMjItLjA0em00LjM5IDQuMzg1YTExLjc3IDExLjc3IDAgMCAwIDUuOTY3IDEuNjA0aC4wMjEtLjAwMXYtMy41OTVoLS4wMDRhOC4zIDguMyAwIDAgMS00LjIyMy0xLjE0NWwuMDM5LjAyMXptMTMuMjY0LTYuMTc1YTguNDQgOC40NCAwIDAgMS01LjAzNCAzLjg4NGwtLjA1OS4wMTQuOTMxIDMuNDc2YzMuMTI0LS44NiA1LjY4MS0yLjg2MyA3LjI0Ni01LjUybC4wMzEtLjA1NnptNC4zMTgtLjk4NGMuMjY4LS45NDcuNDIzLTIuMDM1LjQyMy0zLjE1OSAwLTEuMDg3LS4xNDQtMi4xNC0uNDE1LTMuMTQybC4wMTkuMDg0LTMuNDg2LjkzMWMuMTc1LjY0LjI3NSAxLjM3NC4yNzUgMi4xMzIgMCAuNzktLjEwOSAxLjU1NS0uMzEzIDIuMjhsLjAxNC0uMDU5eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
