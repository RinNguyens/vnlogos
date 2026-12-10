// tldraw logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM4ZjhmOGYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIxLjQ3NCAwSDIuNTI2QzEuMTMxIDAgMCAxLjE4IDAgMi42Mzd2MTguNzI2QzAgMjIuODE5IDEuMTMxIDI0IDIuNTI2IDI0aDE4Ljk0OEMyMi44NjkgMjQgMjQgMjIuODIgMjQgMjEuMzYzVjIuNjM3QzI0IDEuMTgxIDIyLjg2OSAwIDIxLjQ3NCAwbS0xMS4wMSA1LjM4OHEuNTk1LS42MDcgMS40NzQtLjYwNy44NTQgMCAxLjQ0OC42MDcuNTk1LjYwNi41OTUgMS40NzZjMCAuODctLjE5OCAxLjA3Mi0uNTk1IDEuNDc2YTEuOTUgMS45NSAwIDAgMS0xLjQ0OC42MDdxLS44NzkgMC0xLjQ3NC0uNjA3LS41OTQtLjYwNi0uNTk0LTEuNDc2YzAtLjg3LjE5OC0xLjA3Mi41OTQtMS40NzZtMy4xMyAxMS40OWE0LjkgNC45IDAgMCAxLTIuMDE4IDIuMTM2cS0uNzI0LjQyMi0xLjE5LS4wMjYtLjQzOC0uNDIyLjI2LTEuMDAyLjM4Ny0uMjkuNjQ2LS43MzguMjU4LS40NDkuMzM2LS45MjMuMDI2LS4yMS0uMTgxLS4yMS0uNTE3LS4wMjctMS4wNi0uNTgxdC0uNTQzLTEuMzdxMC0uODcuNTk0LTEuNDc3YTIuMDIgMi4wMiAwIDAgMSAxLjUtLjYzM3EuODI4IDAgMS40NDguNjMzLjYyLjYwNS43MjQgMS4zNy4yMDcgMS40MjQtLjUxNyAyLjgyMnoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmYWZhZmEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIxLjQ3NCAwSDIuNTI2QzEuMTMxIDAgMCAxLjE4IDAgMi42Mzd2MTguNzI2QzAgMjIuODE5IDEuMTMxIDI0IDIuNTI2IDI0aDE4Ljk0OEMyMi44NjkgMjQgMjQgMjIuODIgMjQgMjEuMzYzVjIuNjM3QzI0IDEuMTgxIDIyLjg2OSAwIDIxLjQ3NCAwbS0xMS4wMSA1LjM4OHEuNTk1LS42MDcgMS40NzQtLjYwNy44NTQgMCAxLjQ0OC42MDcuNTk1LjYwNi41OTUgMS40NzZjMCAuODctLjE5OCAxLjA3Mi0uNTk1IDEuNDc2YTEuOTUgMS45NSAwIDAgMS0xLjQ0OC42MDdxLS44NzkgMC0xLjQ3NC0uNjA3LS41OTQtLjYwNi0uNTk0LTEuNDc2YzAtLjg3LjE5OC0xLjA3Mi41OTQtMS40NzZtMy4xMyAxMS40OWE0LjkgNC45IDAgMCAxLTIuMDE4IDIuMTM2cS0uNzI0LjQyMi0xLjE5LS4wMjYtLjQzOC0uNDIyLjI2LTEuMDAyLjM4Ny0uMjkuNjQ2LS43MzguMjU4LS40NDkuMzM2LS45MjMuMDI2LS4yMS0uMTgxLS4yMS0uNTE3LS4wMjctMS4wNi0uNTgxdC0uNTQzLTEuMzdxMC0uODcuNTk0LTEuNDc3YTIuMDIgMi4wMiAwIDAgMSAxLjUtLjYzM3EuODI4IDAgMS40NDguNjMzLjYyLjYwNS43MjQgMS4zNy4yMDcgMS40MjQtLjUxNyAyLjgyMnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNDc0IDBIMi41MjZDMS4xMzEgMCAwIDEuMTggMCAyLjYzN3YxOC43MjZDMCAyMi44MTkgMS4xMzEgMjQgMi41MjYgMjRoMTguOTQ4QzIyLjg2OSAyNCAyNCAyMi44MiAyNCAyMS4zNjNWMi42MzdDMjQgMS4xODEgMjIuODY5IDAgMjEuNDc0IDBtLTExLjAxIDUuMzg4cS41OTUtLjYwNyAxLjQ3NC0uNjA3Ljg1NCAwIDEuNDQ4LjYwNy41OTUuNjA2LjU5NSAxLjQ3NmMwIC44Ny0uMTk4IDEuMDcyLS41OTUgMS40NzZhMS45NSAxLjk1IDAgMCAxLTEuNDQ4LjYwN3EtLjg3OSAwLTEuNDc0LS42MDctLjU5NC0uNjA2LS41OTQtMS40NzZjMC0uODcuMTk4LTEuMDcyLjU5NC0xLjQ3Nm0zLjEzIDExLjQ5YTQuOSA0LjkgMCAwIDEtMi4wMTggMi4xMzZxLS43MjQuNDIyLTEuMTktLjAyNi0uNDM4LS40MjIuMjYtMS4wMDIuMzg3LS4yOS42NDYtLjczOC4yNTgtLjQ0OS4zMzYtLjkyMy4wMjYtLjIxLS4xODEtLjIxLS41MTctLjAyNy0xLjA2LS41ODF0LS41NDMtMS4zN3EwLS44Ny41OTQtMS40NzdhMi4wMiAyLjAyIDAgMCAxIDEuNS0uNjMzcS44MjggMCAxLjQ0OC42MzMuNjIuNjA1LjcyNCAxLjM3LjIwNyAxLjQyNC0uNTE3IDIuODIyeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
