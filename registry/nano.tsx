// Nano logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyMDljZTkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTMuNzIzIDAgNi44NzUgMTAuNzZINC43NzV2MS4zNjVoNS44ODFsLTEuNzYgMi43M2gtNC4xMnYxLjM2NGgzLjI0MkwzLjAwNiAyNGgxLjg1bDUuMDY4LTcuNzgxaDQuMjE1TDE5LjEyOSAyNGgxLjg2NWwtNC45NDEtNy43ODFoMy4yMzJ2LTEuMzY0aC00LjFsLTEuNzMyLTIuNzNoNS44MzJWMTAuNzZoLTUuODAzTDIwLjQ1IDBoLTEuNzg1bC02LjU4OCAxMC4xMDdMNS42MjcgMHptOC4zMjQgMTIuOTU5IDEuMjE3IDEuODk2aC0yLjQ1MXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMy43MjMgMCA2Ljg3NSAxMC43Nkg0Ljc3NXYxLjM2NWg1Ljg4MWwtMS43NiAyLjczaC00LjEydjEuMzY0aDMuMjQyTDMuMDA2IDI0aDEuODVsNS4wNjgtNy43ODFoNC4yMTVMMTkuMTI5IDI0aDEuODY1bC00Ljk0MS03Ljc4MWgzLjIzMnYtMS4zNjRoLTQuMWwtMS43MzItMi43M2g1LjgzMlYxMC43NmgtNS44MDNMMjAuNDUgMGgtMS43ODVsLTYuNTg4IDEwLjEwN0w1LjYyNyAwem04LjMyNCAxMi45NTkgMS4yMTcgMS44OTZoLTIuNDUxeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type NanoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Nano, brand colour #209CE9. */
export function NanoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Nano", style, ...props }: NanoLogoProps) {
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

export default NanoLogo;
