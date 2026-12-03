// Qualcomm logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzMjUzZGMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBDNi4yMyAwIDEuNTc2IDQuNDg2IDEuNTc2IDEwLjQ3NGMwIDYuMDA0IDQuNjUzIDEwLjQ3NCAxMC40MjQgMTAuNDc0Ljk4NCAwIDEuOTM1LS4xMzQgMi44MzUtLjM4NGwxLjEzNCAyLjkxOWMuMTE3LjMxNy4zNS41MTcuNzY4LjUxN2gxLjhjLjQzNSAwIC43NTEtLjI4NC41NTEtLjgzNGwtMS40NjctMy44MmMyLjg4NS0xLjgxNyA0LjgwMy01LjAzNiA0LjgwMy04Ljg4OUMyMi40MjQgNC40ODcgMTcuNzcgMCAxMiAwbTQuNTM2IDE2LjU2Mi0xLjMxNy0zLjQyYy0uMTE3LS4yODMtLjM1LS41NS0uODUtLjU1SDEyLjY1Yy0uNDMzIDAtLjc2Ny4yODQtLjU2Ny44MzRsMS43MzUgNC40ODZBNy4yIDcuMiAwIDAgMSAxMiAxOC4xM2MtNC4yMiAwLTcuMjIyLTMuMzE5LTcuMjIyLTcuNjU1UzcuNzggMi44MTkgMTIgMi44MTlzNy4yMjIgMy4zMTkgNy4yMjIgNy42NTVjMCAyLjUzNS0xLjAxOCA0LjcwMy0yLjY4NiA2LjA4NyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM2LjIzIDAgMS41NzYgNC40ODYgMS41NzYgMTAuNDc0YzAgNi4wMDQgNC42NTMgMTAuNDc0IDEwLjQyNCAxMC40NzQuOTg0IDAgMS45MzUtLjEzNCAyLjgzNS0uMzg0bDEuMTM0IDIuOTE5Yy4xMTcuMzE3LjM1LjUxNy43NjguNTE3aDEuOGMuNDM1IDAgLjc1MS0uMjg0LjU1MS0uODM0bC0xLjQ2Ny0zLjgyYzIuODg1LTEuODE3IDQuODAzLTUuMDM2IDQuODAzLTguODg5QzIyLjQyNCA0LjQ4NyAxNy43NyAwIDEyIDBtNC41MzYgMTYuNTYyLTEuMzE3LTMuNDJjLS4xMTctLjI4My0uMzUtLjU1LS44NS0uNTVIMTIuNjVjLS40MzMgMC0uNzY3LjI4NC0uNTY3LjgzNGwxLjczNSA0LjQ4NkE3LjIgNy4yIDAgMCAxIDEyIDE4LjEzYy00LjIyIDAtNy4yMjItMy4zMTktNy4yMjItNy42NTVTNy43OCAyLjgxOSAxMiAyLjgxOXM3LjIyMiAzLjMxOSA3LjIyMiA3LjY1NWMwIDIuNTM1LTEuMDE4IDQuNzAzLTIuNjg2IDYuMDg3Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type QualcommLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Qualcomm, brand colour #3253DC. */
export function QualcommLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Qualcomm", style, ...props }: QualcommLogoProps) {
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

export default QualcommLogo;
