// tldraw logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM4ZjhmOGYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIxLjQ3IDBIMi41M0EyLjYgMi42IDAgMCAwIDAgMi42NHYxOC43MkEyLjYgMi42IDAgMCAwIDIuNTMgMjRoMTguOTRjMS40IDAgMi41My0xLjE4IDIuNTMtMi42NFYyLjY0QTIuNiAyLjYgMCAwIDAgMjEuNDcgMG0tMTEgNS4zOXEuNTktLjYgMS40Ny0uNi44NSAwIDEuNDUuNnQuNiAxLjQ3YzAgLjg3LS4yIDEuMDgtLjYgMS40OGEyIDIgMCAwIDEtMS40NS42cS0uODggMC0xLjQ4LS42LS41OS0uNi0uNTktMS40OGMwLS44Ny4yLTEuMDcuNi0xLjQ3bTMuMTIgMTEuNDlBNSA1IDAgMCAxIDExLjU4IDE5cS0uNzMuNDMtMS4yLS4wMi0uNDMtLjQyLjI3LTEgLjM4LS4zLjY0LS43NC4yNi0uNDUuMzQtLjkyLjAyLS4yMS0uMTgtLjIxLS41Mi0uMDMtMS4wNi0uNTl0LS41NS0xLjM3cTAtLjg3LjYtMS40N2EyIDIgMCAwIDEgMS41LS42NHEuODMgMCAxLjQ1LjY0LjYyLjYuNzIgMS4zNy4yIDEuNDItLjUyIDIuODJ6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmYWZhZmEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIxLjQ3IDBIMi41M0EyLjYgMi42IDAgMCAwIDAgMi42NHYxOC43MkEyLjYgMi42IDAgMCAwIDIuNTMgMjRoMTguOTRjMS40IDAgMi41My0xLjE4IDIuNTMtMi42NFYyLjY0QTIuNiAyLjYgMCAwIDAgMjEuNDcgMG0tMTEgNS4zOXEuNTktLjYgMS40Ny0uNi44NSAwIDEuNDUuNnQuNiAxLjQ3YzAgLjg3LS4yIDEuMDgtLjYgMS40OGEyIDIgMCAwIDEtMS40NS42cS0uODggMC0xLjQ4LS42LS41OS0uNi0uNTktMS40OGMwLS44Ny4yLTEuMDcuNi0xLjQ3bTMuMTIgMTEuNDlBNSA1IDAgMCAxIDExLjU4IDE5cS0uNzMuNDMtMS4yLS4wMi0uNDMtLjQyLjI3LTEgLjM4LS4zLjY0LS43NC4yNi0uNDUuMzQtLjkyLjAyLS4yMS0uMTgtLjIxLS41Mi0uMDMtMS4wNi0uNTl0LS41NS0xLjM3cTAtLjg3LjYtMS40N2EyIDIgMCAwIDEgMS41LS42NHEuODMgMCAxLjQ1LjY0LjYyLjYuNzIgMS4zNy4yIDEuNDItLjUyIDIuODJ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNDcgMEgyLjUzQTIuNiAyLjYgMCAwIDAgMCAyLjY0djE4LjcyQTIuNiAyLjYgMCAwIDAgMi41MyAyNGgxOC45NGMxLjQgMCAyLjUzLTEuMTggMi41My0yLjY0VjIuNjRBMi42IDIuNiAwIDAgMCAyMS40NyAwbS0xMSA1LjM5cS41OS0uNiAxLjQ3LS42Ljg1IDAgMS40NS42dC42IDEuNDdjMCAuODctLjIgMS4wOC0uNiAxLjQ4YTIgMiAwIDAgMS0xLjQ1LjZxLS44OCAwLTEuNDgtLjYtLjU5LS42LS41OS0xLjQ4YzAtLjg3LjItMS4wNy42LTEuNDdtMy4xMiAxMS40OUE1IDUgMCAwIDEgMTEuNTggMTlxLS43My40My0xLjItLjAyLS40My0uNDIuMjctMSAuMzgtLjMuNjQtLjc0LjI2LS40NS4zNC0uOTIuMDItLjIxLS4xOC0uMjEtLjUyLS4wMy0xLjA2LS41OXQtLjU1LTEuMzdxMC0uODcuNi0xLjQ3YTIgMiAwIDAgMSAxLjUtLjY0cS44MyAwIDEuNDUuNjQuNjIuNi43MiAxLjM3LjIgMS40Mi0uNTIgMi44MnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type TldrawLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** tldraw, brand colour #FAFAFA. */
export function TldrawLogo({ size = 48, variant = "icon", color = "currentColor", alt = "tldraw", style, ...props }: TldrawLogoProps) {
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

export default TldrawLogo;
