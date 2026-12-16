// moon logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2ZjUzZjMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE5LjUxNCA3LjM0MmMuMTk3LjUyLjMgMS4wNzEuMzAyIDEuNjI3IDAgMy41MjUtMy44MTggNS43MjgtNi44NyAzLjk2NWE0LjU4IDQuNTggMCAwIDEtMi4yODktMy45NjVjMC0zLjMyMyAzLjQyOC01LjUzOCA2LjQ1OC00LjE3NmExMC42IDEwLjYgMCAwIDAtNi40Ni0yLjE4MUM0Ljc3MiAyLjYxNC4wMDUgNy4zODEgMCAxMy4yNjVjLjAwMiA1Ljg4MyA0Ljc3MiAxMC42NTMgMTAuNjU1IDEwLjY1NSA1Ljg4My0uMDA0IDEwLjY1MS00Ljc3MyAxMC42NTUtMTAuNjU1LjAwMi0yLjExLS42MjMtNC4xNy0xLjc5Ni01LjkyM20tNC42NzMtMi42NzZjMCAzLjUyNSAzLjgxNiA1LjcyOSA2Ljg2OCAzLjk2NkE0LjU4IDQuNTggMCAwIDAgMjQgNC42NjZjMC0zLjUyNi0zLjgxNi01LjcyNy02Ljg3LTMuOTY3YTQuNTkgNC41OSAwIDAgMC0yLjI4OSAzLjk2NyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTkuNTEgNy4zNHEuMy43OC4zIDEuNjNhNC41OCA0LjU4IDAgMSAxLTIuNy00LjE4IDEwLjY2IDEwLjY2IDAgMSAwIDIuNCAyLjU1bS00LjY3LTIuNjdhNC41OCA0LjU4IDAgMSAwIDkuMTYgMCA0LjU4IDQuNTggMCAwIDAtOS4xNiAwIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MoonrepoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** moon, brand colour #6F53F3. */
export function MoonrepoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "moon", style, ...props }: MoonrepoLogoProps) {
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

export default MoonrepoLogo;
