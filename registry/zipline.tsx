// Zipline logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMiAzMiI+PHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiBmaWxsPSIjMGEwYTBjIiByeD0iNiIvPjxwYXRoIGZpbGw9IiNmM2YyZWYiIGQ9Ik00IDhoNHY0SDR6bTQgMTJoNHY0SDh6bTQtOGg0djRoLTR6bTQgNGg0djRoLTR6bTQtMmg0djRoLTR6bTQgMmg0djRoLTR6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCA0aDR2NEgwem00IDEyaDR2NEg0em00LThoNHY0SDh6bTQgNGg0djRoLTR6bTQtMmg0djRoLTR6bTQgMmg0djRoLTR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ZiplineLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Zipline, brand colour #0A0A0C. */
export function ZiplineLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Zipline", style, ...props }: ZiplineLogoProps) {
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

export default ZiplineLogo;
