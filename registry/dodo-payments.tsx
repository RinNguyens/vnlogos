// Dodo Payments logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3OWExMDEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBhMTIgMTIgMCAxIDAgMCAyNCAxMiAxMiAwIDAgMCAwLTI0TTguMjEgNS40MWE2LjQgNi40IDAgMCAxIDUuODYgMi45OGMuNDguOTQgNS43MS0uNTQgNy4zNSAzLjA1LjQ1IDEuMTkgMCAzLjM4LS43IDQuNzctLjA3LjE0LS4yNS4yOS0uMzMuMDYtLjk0LTIuNDQtNC44Ni0xLjk0LTUuMDItMS45M2gtLjAxYy0uNzUuMDktMS44MS4wNy0yLjYuMi0uMzIuMDQtLjQuMzgtLjQ3LjY1LS4zNCAxLjQ3LjY3IDMuNjMgMS41NSA1LjIxSDguMTFjLTEuOTgtMy4xLTYuMDUtOC44Ni0zLjY0LTEyLjY4di0uMDFoLjAxdi0uMDJsLS4xMy0uMDVzLS43My0uMTctLjc1LS4yYy4zNC0uNDUuOS0uNzQgMS4zMy0xbC4xNi0uMDl2LS4wMXEtLjAzLS4wMy0uMTktLjA4bC0uMS0uMDQtLjU4LS4yNmE0LjIgNC4yIDAgMCAxIDIuOTMtLjRxLjU0LS4xMSAxLjA2LS4xNW0xLjQzIDEuOGEzIDMgMCAwIDAtLjYuMDggMi4xIDIuMSAwIDAgMC0xLjQ1IDEuMDVjLS45MSAxLjYzLS4xIDMuNzMgMS40MyA0LjY2IDEuMDUuNzIgMy43Ny43MSA0Ljg5LjcyLjIzLS4wMi40NS0uMDMuNTktLjE1LjE2LS4xMi4xNS0uMzcuMTQtLjU3cS0uMDgtLjUyLS4wNS0xLjA1YTQgNCAwIDAgMSAuNTEtMS42OWMuMjMtLjQuMzgtLjczLS4yLS44Ny0uMzItLjA3LS42NS0uMDYtLjk2LS4xNS0uNjgtLjE0LTEuMTMtLjYxLTEuNjUtMS4wNy0uMjYtLjIyLS42LS40MS0uOS0uNTZhMy42IDMuNiAwIDAgMC0xLjc1LS40bS42NCAxLjYxYTEgMSAwIDAgMSAuMjguMDRjMS4yNi40LjcxIDIuMjItLjU2IDEuODZhLjk3Ljk3IDAgMCAxLS42My0xLjI1IDEgMSAwIDAgMSAuOTEtLjY1Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNjNmZlMWUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBhMTIgMTIgMCAxIDAgMCAyNCAxMiAxMiAwIDAgMCAwLTI0TTguMjEgNS40MWE2LjQgNi40IDAgMCAxIDUuODYgMi45OGMuNDguOTQgNS43MS0uNTQgNy4zNSAzLjA1LjQ1IDEuMTkgMCAzLjM4LS43IDQuNzctLjA3LjE0LS4yNS4yOS0uMzMuMDYtLjk0LTIuNDQtNC44Ni0xLjk0LTUuMDItMS45M2gtLjAxYy0uNzUuMDktMS44MS4wNy0yLjYuMi0uMzIuMDQtLjQuMzgtLjQ3LjY1LS4zNCAxLjQ3LjY3IDMuNjMgMS41NSA1LjIxSDguMTFjLTEuOTgtMy4xLTYuMDUtOC44Ni0zLjY0LTEyLjY4di0uMDFoLjAxdi0uMDJsLS4xMy0uMDVzLS43My0uMTctLjc1LS4yYy4zNC0uNDUuOS0uNzQgMS4zMy0xbC4xNi0uMDl2LS4wMXEtLjAzLS4wMy0uMTktLjA4bC0uMS0uMDQtLjU4LS4yNmE0LjIgNC4yIDAgMCAxIDIuOTMtLjRxLjU0LS4xMSAxLjA2LS4xNW0xLjQzIDEuOGEzIDMgMCAwIDAtLjYuMDggMi4xIDIuMSAwIDAgMC0xLjQ1IDEuMDVjLS45MSAxLjYzLS4xIDMuNzMgMS40MyA0LjY2IDEuMDUuNzIgMy43Ny43MSA0Ljg5LjcyLjIzLS4wMi40NS0uMDMuNTktLjE1LjE2LS4xMi4xNS0uMzcuMTQtLjU3cS0uMDgtLjUyLS4wNS0xLjA1YTQgNCAwIDAgMSAuNTEtMS42OWMuMjMtLjQuMzgtLjczLS4yLS44Ny0uMzItLjA3LS42NS0uMDYtLjk2LS4xNS0uNjgtLjE0LTEuMTMtLjYxLTEuNjUtMS4wNy0uMjYtLjIyLS42LS40MS0uOS0uNTZhMy42IDMuNiAwIDAgMC0xLjc1LS40bS42NCAxLjYxYTEgMSAwIDAgMSAuMjguMDRjMS4yNi40LjcxIDIuMjItLjU2IDEuODZhLjk3Ljk3IDAgMCAxLS42My0xLjI1IDEgMSAwIDAgMSAuOTEtLjY1Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDEgMCAwIDI0IDEyIDEyIDAgMCAwIDAtMjRNOC4yMSA1LjQxYTYuNCA2LjQgMCAwIDEgNS44NiAyLjk4Yy40OC45NCA1LjcxLS41NCA3LjM1IDMuMDUuNDUgMS4xOSAwIDMuMzgtLjcgNC43Ny0uMDcuMTQtLjI1LjI5LS4zMy4wNi0uOTQtMi40NC00Ljg2LTEuOTQtNS4wMi0xLjkzaC0uMDFjLS43NS4wOS0xLjgxLjA3LTIuNi4yLS4zMi4wNC0uNC4zOC0uNDcuNjUtLjM0IDEuNDcuNjcgMy42MyAxLjU1IDUuMjFIOC4xMWMtMS45OC0zLjEtNi4wNS04Ljg2LTMuNjQtMTIuNjh2LS4wMWguMDF2LS4wMmwtLjEzLS4wNXMtLjczLS4xNy0uNzUtLjJjLjM0LS40NS45LS43NCAxLjMzLTFsLjE2LS4wOXYtLjAxcS0uMDMtLjAzLS4xOS0uMDhsLS4xLS4wNC0uNTgtLjI2YTQuMiA0LjIgMCAwIDEgMi45My0uNHEuNTQtLjExIDEuMDYtLjE1bTEuNDMgMS44YTMgMyAwIDAgMC0uNi4wOCAyLjEgMi4xIDAgMCAwLTEuNDUgMS4wNWMtLjkxIDEuNjMtLjEgMy43MyAxLjQzIDQuNjYgMS4wNS43MiAzLjc3LjcxIDQuODkuNzIuMjMtLjAyLjQ1LS4wMy41OS0uMTUuMTYtLjEyLjE1LS4zNy4xNC0uNTdxLS4wOC0uNTItLjA1LTEuMDVhNCA0IDAgMCAxIC41MS0xLjY5Yy4yMy0uNC4zOC0uNzMtLjItLjg3LS4zMi0uMDctLjY1LS4wNi0uOTYtLjE1LS42OC0uMTQtMS4xMy0uNjEtMS42NS0xLjA3LS4yNi0uMjItLjYtLjQxLS45LS41NmEzLjYgMy42IDAgMCAwLTEuNzUtLjRtLjY0IDEuNjFhMSAxIDAgMCAxIC4yOC4wNGMxLjI2LjQuNzEgMi4yMi0uNTYgMS44NmEuOTcuOTcgMCAwIDEtLjYzLTEuMjUgMSAxIDAgMCAxIC45MS0uNjUiLz48L3N2Zz4K\") center / contain no-repeat";

export type DodoPaymentsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Dodo Payments, brand colour #C6FE1E. */
export function DodoPaymentsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Dodo Payments", style, ...props }: DodoPaymentsLogoProps) {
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

export default DodoPaymentsLogo;
