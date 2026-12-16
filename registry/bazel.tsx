// Bazel logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU1Ij48cGF0aCBmaWxsPSIjNzZkMjc1IiBkPSJtNjQgMCA2NCA2NCA2NC02NCA2NCA2NHY2Mi44bC02NCA2NC02NCA2NC02NC02NC02NC02NFY2NHoiLz48cGF0aCBmaWxsPSIjMDA3MDFhIiBkPSJNMTI4IDE5MnY2Mi44bC02NC02NFYxMjh6Ii8+PHBhdGggZmlsbD0iIzAwNDMwMCIgZD0ibTEyOCAxOTIgNjQtNjR2NjIuOGwtNjQgNjR6Ii8+PHBhdGggZmlsbD0iIzQzYTA0NyIgZD0iTTY0IDEyOHY2Mi44bC02NC02NFY2NHptMTkyLTY0djYyLjhsLTY0IDY0VjEyOHpNMTI4IDE5MmwtNjQtNjQgNjQtNjQgNjQgNjR6Ii8+PHBhdGggZmlsbD0iIzc2ZDI3NSIgZD0iTTY0IDEyOCAwIDY0IDY0IDBsNjQgNjR6bTEyOCAwLTY0LTY0IDY0LTY0IDY0IDY0eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTEuNzUgMjMuODItNS41LTUuNVYxMi44bDUuNSA1LjV6bS0uMS0xNy42NC4xNy0uMThMNiAuMTguMTggNiA2IDExLjgzek0wIDYuNTN2NS41NGw1Ljc1IDUuNzVWMTIuM2wtLjEtLjF6bTE3LjY1IDUuNjVMMTIgNi41M2wtNS42NSA1LjY1TDEyIDE3Ljgzem0uMSA1Ljl2LTUuM2wtNS41IDUuNXY1LjU0bDUuNS01LjV6TTI0IDYuNTJsLTUuNjUgNS42NS0uMS4xdjUuNTRMMjQgMTIuMDd6TTIzLjgyIDYgMTggLjE4IDEyLjE3IDYgMTggMTEuODN6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type BazelLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bazel, brand colour #43A047. */
export function BazelLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bazel", style, ...props }: BazelLogoProps) {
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

export default BazelLogo;
