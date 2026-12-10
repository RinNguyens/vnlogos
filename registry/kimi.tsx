// Kimi logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIxLjc2NS4zNTFDMjIuOTk4LjM1MSAyNCAxLjM1MyAyNCAyLjU4NlMyMi45OTggNC44MiAyMS43NjUgNC44MmgtMS45NzRjLS4xNSAwLS4yNi0uMTItLjI2LS4yNlYyLjU4NkEyLjIzNyAyLjIzNyAwIDAgMSAyMS43NjUuMzVNOS40MSAxMy4zODhsOC40NDctOC4zNzdjLjE2LS4xNi4wNy0uNDcxLS4xNC0uNDcxaC00LjU1cy0uMS4wMi0uMTQuMDZsLTkuMDk5IDkuMDI5Yy0uMTQuMTQtLjM1LjAyLS4zNS0uMjFWNC44MWMwLS4xNS0uMS0uMjctLjIyMS0uMjdILjIyYy0uMTIgMC0uMjIuMTItLjIyLjI3djE4LjU3YzAgLjE1LjEuMjcuMjIuMjdoMy4xMzdjLjEyIDAgLjIyLS4xMi4yMi0uMjd2LTMuNzljMC0uMDguMDMtLjE2LjA4LS4yMWwyLjgyNi0yLjc5NmMuMDctLjA3LjE2LS4wOC4yNDEtLjAzbDcuNTQ2IDUuNTUxYTguOSA4LjkgMCAwIDAgNC4wMTggMS40OTNjLjEyLjAxLjIzLS4xMS4yMy0uMjdWMTkuNzZjMC0uMTQtLjA4LS4yNS0uMTktLjI2YTUuOCA1LjggMCAwIDEtMi4zNTUtLjk0MmwtNi41MzMtNC43M2MtLjE0LS4wOS0uMTUtLjMyLS4wMy0uNDQxIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIxLjc2NS4zNTFDMjIuOTk4LjM1MSAyNCAxLjM1MyAyNCAyLjU4NlMyMi45OTggNC44MiAyMS43NjUgNC44MmgtMS45NzRjLS4xNSAwLS4yNi0uMTItLjI2LS4yNlYyLjU4NkEyLjIzNyAyLjIzNyAwIDAgMSAyMS43NjUuMzVNOS40MSAxMy4zODhsOC40NDctOC4zNzdjLjE2LS4xNi4wNy0uNDcxLS4xNC0uNDcxaC00LjU1cy0uMS4wMi0uMTQuMDZsLTkuMDk5IDkuMDI5Yy0uMTQuMTQtLjM1LjAyLS4zNS0uMjFWNC44MWMwLS4xNS0uMS0uMjctLjIyMS0uMjdILjIyYy0uMTIgMC0uMjIuMTItLjIyLjI3djE4LjU3YzAgLjE1LjEuMjcuMjIuMjdoMy4xMzdjLjEyIDAgLjIyLS4xMi4yMi0uMjd2LTMuNzljMC0uMDguMDMtLjE2LjA4LS4yMWwyLjgyNi0yLjc5NmMuMDctLjA3LjE2LS4wOC4yNDEtLjAzbDcuNTQ2IDUuNTUxYTguOSA4LjkgMCAwIDAgNC4wMTggMS40OTNjLjEyLjAxLjIzLS4xMS4yMy0uMjdWMTkuNzZjMC0uMTQtLjA4LS4yNS0uMTktLjI2YTUuOCA1LjggMCAwIDEtMi4zNTUtLjk0MmwtNi41MzMtNC43M2MtLjE0LS4wOS0uMTUtLjMyLS4wMy0uNDQxIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNzY1LjM1MUMyMi45OTguMzUxIDI0IDEuMzUzIDI0IDIuNTg2UzIyLjk5OCA0LjgyIDIxLjc2NSA0LjgyaC0xLjk3NGMtLjE1IDAtLjI2LS4xMi0uMjYtLjI2VjIuNTg2QTIuMjM3IDIuMjM3IDAgMCAxIDIxLjc2NS4zNU05LjQxIDEzLjM4OGw4LjQ0Ny04LjM3N2MuMTYtLjE2LjA3LS40NzEtLjE0LS40NzFoLTQuNTVzLS4xLjAyLS4xNC4wNmwtOS4wOTkgOS4wMjljLS4xNC4xNC0uMzUuMDItLjM1LS4yMVY0LjgxYzAtLjE1LS4xLS4yNy0uMjIxLS4yN0guMjJjLS4xMiAwLS4yMi4xMi0uMjIuMjd2MTguNTdjMCAuMTUuMS4yNy4yMi4yN2gzLjEzN2MuMTIgMCAuMjItLjEyLjIyLS4yN3YtMy43OWMwLS4wOC4wMy0uMTYuMDgtLjIxbDIuODI2LTIuNzk2Yy4wNy0uMDcuMTYtLjA4LjI0MS0uMDNsNy41NDYgNS41NTFhOC45IDguOSAwIDAgMCA0LjAxOCAxLjQ5M2MuMTIuMDEuMjMtLjExLjIzLS4yN1YxOS43NmMwLS4xNC0uMDgtLjI1LS4xOS0uMjZhNS44IDUuOCAwIDAgMS0yLjM1NS0uOTQybC02LjUzMy00LjczYy0uMTQtLjA5LS4xNS0uMzItLjAzLS40NDEiLz48L3N2Zz4K\") center / contain no-repeat";

export type KimiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Kimi, brand colour #000000. */
export function KimiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Kimi", style, ...props }: KimiLogoProps) {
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

export default KimiLogo;
