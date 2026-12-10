// Manjaro logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk1hbmphcm88L3RpdGxlPjxwYXRoIGZpbGw9IiMzNWJmNWMiIGQ9Ik0yNTYgMHYyNTZoLTc0LjkyNVYwem0tOTAuNTQgOTAuNTM2VjI1Nkg5MC41MzVWOTAuNTM2em0wLTkwLjUzNnY3NC45MjVINzQuNjdWMjU2SDBWMHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMi4xODIgMEEyLjE3NyAyLjE3NyAwIDAgMCAwIDIuMTgydjE5LjYzNkMwIDIzLjAyNy45NzMgMjQgMi4xODIgMjRoNC4zNjNWNi41NDVoOC43MjhWMFptMTUuMjczIDB2MjRoNC4zNjNBMi4xNzcgMi4xNzcgMCAwIDAgMjQgMjEuODE4VjIuMTgyQTIuMTc3IDIuMTc3IDAgMCAwIDIxLjgxOCAwWk04LjcyNyA4LjcyN1YyNGg2LjU0NlY4LjcyN1oiLz48L3N2Zz4K\") center / contain no-repeat";

export type ManjaroLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Manjaro, brand colour #35BFA4. */
export function ManjaroLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Manjaro", style, ...props }: ManjaroLogoProps) {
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

export default ManjaroLogo;
