// MDN Web Docs logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTIxLjUzOCAxLjEtNi43NDUgMjEuOGgtMi43N0wxOC43NyAxLjFaTTI0IDEuMXYyMS44aC0yLjQ2MlYxLjFabS0xMiAwdjIxLjhIOS41MzhWMS4xWm0tMi40NjIgMEwyLjc3IDIyLjlIMEw2Ljc0NiAxLjFaIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTIxLjUzOCAxLjEtNi43NDUgMjEuOGgtMi43N0wxOC43NyAxLjFaTTI0IDEuMXYyMS44aC0yLjQ2MlYxLjFabS0xMiAwdjIxLjhIOS41MzhWMS4xWm0tMi40NjIgMEwyLjc3IDIyLjlIMEw2Ljc0NiAxLjFaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjEuNTM4IDEuMS02Ljc0NSAyMS44aC0yLjc3TDE4Ljc3IDEuMVpNMjQgMS4xdjIxLjhoLTIuNDYyVjEuMVptLTEyIDB2MjEuOEg5LjUzOFYxLjFabS0yLjQ2MiAwTDIuNzcgMjIuOUgwTDYuNzQ2IDEuMVoiLz48L3N2Zz4K\") center / contain no-repeat";

export type MdnWebDocsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** MDN Web Docs, brand colour #000000. */
export function MdnWebDocsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "MDN Web Docs", style, ...props }: MdnWebDocsLogoProps) {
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

export default MdnWebDocsLogo;
