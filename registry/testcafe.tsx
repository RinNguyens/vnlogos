// TestCafe logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzNmI2ZTUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTIwLjMxNSA0LjMxOS04LjY5IDguNzE5LTMuMzEtMy4zMjItMi4wNjkgMi4wNzYgNS4zNzkgNS4zOTggMTAuNzYtMTAuNzk2ek01Ljg0OSAxNC42ODkgMCAxOS42ODJoMjRsLTUuODY0LTQuOTkxaC0zLjJsLTEuMDI0Ljg5NmgzLjU4NGwzLjA3MiAyLjgxNUgzLjQxN2wzLjA3Mi0yLjgxNWgyLjY4OGwtLjg5Ni0uODk2eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjAuMzE1IDQuMzE5LTguNjkgOC43MTktMy4zMS0zLjMyMi0yLjA2OSAyLjA3NiA1LjM3OSA1LjM5OCAxMC43Ni0xMC43OTZ6TTUuODQ5IDE0LjY4OSAwIDE5LjY4MmgyNGwtNS44NjQtNC45OTFoLTMuMmwtMS4wMjQuODk2aDMuNTg0bDMuMDcyIDIuODE1SDMuNDE3bDMuMDcyLTIuODE1aDIuNjg4bC0uODk2LS44OTZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type TestcafeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** TestCafe, brand colour #36B6E5. */
export function TestcafeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "TestCafe", style, ...props }: TestcafeLogoProps) {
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

export default TestcafeLogo;
