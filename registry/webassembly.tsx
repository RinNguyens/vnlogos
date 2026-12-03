// WebAssembly logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzY1NGZmMCIgZD0iTTE1Ny4yOSAwSDI1NnYyNTUuOTk3SDBWMGg5OC43MWMtLjAyLjQ1OC0uMDY4LjkxMS0uMDY4IDEuMzc1IDAgMTYuMjE1IDEzLjE0NCAyOS4zNiAyOS4zNTggMjkuMzZzMjkuMzYtMTMuMTQ1IDI5LjM2LTI5LjM2YzAtLjQ2NC0uMDQ3LS45MTctLjA3LTEuMzc1bTU4LjMyNyAyMjguNmgxNy41OThsLTI2LjY1Ny05MC42MzJoLTI2Ljc1M0wxNTcuODUzIDIyOC42aDE3LjA1OGw0LjQ0NC0yMC4xOGgzMC40ODV6bS05My40IDBoMTYuODQybDIxLjYwOS05MC42MzJIMTQ0LjA0bC0xMy4yMzYgNjIuNDUzaC0uMjE2bC0xMi41Ny02Mi40NTNoLTE1Ljg3MWwtMTMuOTg0IDYxLjY5aC0uMjE3bC0xMS42MDQtNjEuNjlINTkuMzlMNzguOTIgMjI4LjZoMTcuMTY2bDEzLjQ0Ny02MS42OWguMjE2em02Ny43ODQtNjguMjkxaDcuMTNsOC41MDIgMzMuMjU4aC0yMy4wM3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTQuNzQ1IDB2LjEyOWEyLjc1MiAyLjc1MiAwIDEgMS01LjUwNCAwVjBIMHYyNGgyNFYwem0tMy4yOTEgMjEuNDMxLTEuMTY5LTUuNzgzaC0uMDJsLTEuMjY0IDUuNzgzSDcuMzlsLTEuODI0LTguNDk3aDEuNTlsMS4wODggNS43ODNoLjAybDEuMzExLTUuNzgzaDEuNDg3bDEuMTc3IDUuODU0aC4wMmwxLjI0Mi01Ljg1NGgxLjU2MWwtMi4wMjcgOC40OTd6bTguNzU1IDAtLjU0Mi0xLjg5MWgtMi44NjFsLS40MTcgMS44OTFoLTEuNTlsMi4wNTYtOC40OTdoMi41MDlsMi41IDguNDk3em0tMi4zOTctNi40MDMtLjY5NCAzLjExOGgyLjE1OWwtLjc5Ni0zLjExOHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type WebassemblyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** WebAssembly, brand colour #654FF0. */
export function WebassemblyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "WebAssembly", style, ...props }: WebassemblyLogoProps) {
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

export default WebassemblyLogo;
