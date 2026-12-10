// Meteor logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MSI+PHBhdGggZmlsbD0iI2RmNGY0ZiIgZD0iTS40MzkuNDM4IDIxOS4zIDIzMi4yNjZzNy40NTcgNS4yNTkgMTMuMTU4LS44NzdjNS43MDItNi4xMzUgMS4zMTYtMTIuMjcgMS4zMTYtMTIuMjd6TTY5LjczOCAyMi4zNWwxNjYuNjY4IDE3OS42NzdzNy40NTYgNS4yNiAxMy4xNTgtLjg3NmM1LjcwMi02LjEzNSAxLjMxNi0xMi4yNyAxLjMxNi0xMi4yN3pNMjEuMDUzIDY5LjI0MiAxODcuNzIgMjQ4LjkxOXM3LjQ1NiA1LjI1OSAxMy4xNTgtLjg3N2M1LjcwMi02LjEzNSAxLjMxNi0xMi4yNyAxLjMxNi0xMi4yN3pNMTI4LjMyIDQxLjE5NGwxMTYuNDQyIDEyNS41M3M1LjIxIDMuNjc0IDkuMTkzLS42MTJjMy45ODMtNC4yODcuOTE5LTguNTczLjkxOS04LjU3M3ptLTkxLjIyOCA4Mi4zODkgMTE2LjQ0MSAxMjUuNTNzNS4yMSAzLjY3NCA5LjE5My0uNjEzYzMuOTgzLTQuMjg2LjkxOS04LjU3Mi45MTktOC41NzJ6TTE4OC4xNiA2OC4zNjVsNTIuNzc1IDU3LjA2N3MyLjU3NyAxLjcyMiA0LjU0Ny0uMjg3LjQ1NS00LjAxNy40NTUtNC4wMTd6TTY2LjIyOSAxODEuNDNsNTIuNzc1IDU3LjA2N3MyLjU3NyAxLjcyMiA0LjU0Ny0uMjg2LjQ1NS00LjAxNy40NTUtNC4wMTd6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMCAuMjM0IDIxLjkxMiAyMC41MzdzLjQxMi41NzUtLjEyNCAxLjE1MWMtLjUzNS41NzYtMS4yMzYuMDgzLTEuMjM2LjA4M3ptNi41MDggMi4wNTggMTcuMDEgMTUuNjM4cy40MTMuNTc2LS4xMjMgMS4xNTJjLS41MzQuNTc2LTEuMjM1LjA4My0xLjIzNS4wODN6TTEuOTM2IDYuNjk2bDE3LjAxIDE1LjYzOHMuNDEyLjU3Ni0uMTIzIDEuMTUyLTEuMjM1LjA4Mi0xLjIzNS4wODJ6bTEwLjA3My0yLjYzNSAxMS44ODYgMTAuOTI3cy4yODcuNDAxLS4wODcuODA1LS44NjMuMDU4LS44NjMuMDU4em0tOC41NjcgNy43MzcgMTEuODg2IDEwLjkyNnMuMjg1LjQtLjA4OC44MDNjLS4zNzUuNDAzLS44NjMuMDU5LS44NjMuMDU5em0xNC4xODctNS4xODUgNS40MjYgNC45NTVzLjE0Mi4xODgtLjA0NC4zNzdjLS4xODUuMTg4LS40MjguMDI3LS40MjguMDI3bC00Ljk1NC01LjM1OHpNNi4xNzggMTcuMjMxbDUuNDI1IDQuOTU2cy4xNDQuMTg4LS4wNDIuMzc3LS40MjcuMDI2LS40MjcuMDI2eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MeteorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Meteor, brand colour #DE4F4F. */
export function MeteorLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Meteor", style, ...props }: MeteorLogoProps) {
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

export default MeteorLogo;
