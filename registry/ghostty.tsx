// Ghostty logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzNTUxZjMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBDNi43IDAgMi40IDQuMyAyLjQgOS42djExLjE0NmMwIDEuNzcyIDEuNDUgMy4yNjcgMy4yMjIgMy4yNTRhMy4xOCAzLjE4IDAgMCAwIDEuOTU1LS42ODYgMS45NiAxLjk2IDAgMCAxIDIuNDQ0IDAgMy4xOCAzLjE4IDAgMCAwIDEuOTc2LjY4NmMuNzUgMCAxLjQzNi0uMjU3IDEuOTgtLjY4Ni43MTUtLjU2MyAxLjcxLS41ODcgMi40MTktLjAxOC41OS40NzYgMS4zNTUuNzQzIDIuMTgyLjY5OSAxLjcwNS0uMDk0IDMuMDIyLTEuNTM3IDMuMDIyLTMuMjQ0VjkuNjAxQzIxLjYgNC4zIDE3LjMwMiAwIDEyIDBNNi4wNjkgNi41NjJhMSAxIDAgMCAxIC40Ni4xMzFsMy41NzggMi4wNjV2LjAwMmEuOTc0Ljk3NCAwIDAgMSAwIDEuNjg3TDYuNTMgMTIuNTEyYS45NzUuOTc1IDAgMCAxLS45NzYtMS42ODdMNy42NyA5LjYwMiA1LjU1MyA4LjM4YS45NzUuOTc1IDAgMCAxIC41MTUtMS44MThtNy40MzggMi4wNjNoNC43YS45NzUuOTc1IDAgMSAxIDAgMS45NWgtNC43YS45NzUuOTc1IDAgMCAxIDAtMS45NSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM2LjcgMCAyLjQgNC4zIDIuNCA5LjZ2MTEuMTQ2YzAgMS43NzIgMS40NSAzLjI2NyAzLjIyMiAzLjI1NGEzLjE4IDMuMTggMCAwIDAgMS45NTUtLjY4NiAxLjk2IDEuOTYgMCAwIDEgMi40NDQgMCAzLjE4IDMuMTggMCAwIDAgMS45NzYuNjg2Yy43NSAwIDEuNDM2LS4yNTcgMS45OC0uNjg2LjcxNS0uNTYzIDEuNzEtLjU4NyAyLjQxOS0uMDE4LjU5LjQ3NiAxLjM1NS43NDMgMi4xODIuNjk5IDEuNzA1LS4wOTQgMy4wMjItMS41MzcgMy4wMjItMy4yNDRWOS42MDFDMjEuNiA0LjMgMTcuMzAyIDAgMTIgME02LjA2OSA2LjU2MmExIDEgMCAwIDEgLjQ2LjEzMWwzLjU3OCAyLjA2NXYuMDAyYS45NzQuOTc0IDAgMCAxIDAgMS42ODdMNi41MyAxMi41MTJhLjk3NS45NzUgMCAwIDEtLjk3Ni0xLjY4N0w3LjY3IDkuNjAyIDUuNTUzIDguMzhhLjk3NS45NzUgMCAwIDEgLjUxNS0xLjgxOG03LjQzOCAyLjA2M2g0LjdhLjk3NS45NzUgMCAxIDEgMCAxLjk1aC00LjdhLjk3NS45NzUgMCAwIDEgMC0xLjk1Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GhosttyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Ghostty, brand colour #3551F3. */
export function GhosttyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Ghostty", style, ...props }: GhosttyLogoProps) {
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

export default GhosttyLogo;
