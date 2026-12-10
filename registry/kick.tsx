// Kick logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM1M2ZjMTkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEuMzMzIDBoOHY1LjMzM0gxMlYyLjY2N2gyLjY2N1YwaDh2OEgyMHYyLjY2N2gtMi42Njd2Mi42NjZIMjBWMTZoMi42Njd2OGgtOHYtMi42NjdIMTJ2LTIuNjY2SDkuMzMzVjI0aC04WiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS4zMzMgMGg4djUuMzMzSDEyVjIuNjY3aDIuNjY3VjBoOHY4SDIwdjIuNjY3aC0yLjY2N3YyLjY2NkgyMFYxNmgyLjY2N3Y4aC04di0yLjY2N0gxMnYtMi42NjZIOS4zMzNWMjRoLThaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type KickLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Kick, brand colour #53FC19. */
export function KickLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Kick", style, ...props }: KickLogoProps) {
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

export default KickLogo;
