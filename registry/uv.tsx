// uv logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNkZTVmZTkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTAgLjEwNi4wNSAxMS45NS4wNCA5LjU2YTIuMzkgMi4zOSAwIDAgMCAyLjQgMi4zNzlsOS41Ni0uMDQgNS45NzUtLjAyNi42MDgtLjAwMmMxLjMxNi0uMDA2IDIuMzgtMS4wOTcgMi4zOC0yLjQxM2gxLjA5NHYyLjM5SDI0TDIzLjkuMDA1IDEyLjkwNS4wNTFsLjA0NiA5LjUyNXY1Ljk2M2gtMS45NThsLjA0Ni01Ljk1NS0uMDQ2LTkuNTI1WiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMCAuMTA2LjA1IDExLjk1LjA0IDkuNTZhMi4zOSAyLjM5IDAgMCAwIDIuNCAyLjM3OWw5LjU2LS4wNCA1Ljk3NS0uMDI2LjYwOC0uMDAyYzEuMzE2LS4wMDYgMi4zOC0xLjA5NyAyLjM4LTIuNDEzaDEuMDk0djIuMzlIMjRMMjMuOS4wMDUgMTIuOTA1LjA1MWwuMDQ2IDkuNTI1djUuOTYzaC0xLjk1OGwuMDQ2LTUuOTU1LS4wNDYtOS41MjVaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type UvLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** uv, brand colour #DE5FE9. */
export function UvLogo({ size = 48, variant = "icon", color = "currentColor", alt = "uv", style, ...props }: UvLogoProps) {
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

export default UvLogo;
