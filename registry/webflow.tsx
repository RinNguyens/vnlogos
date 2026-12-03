// Webflow logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxNDZlZjUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTI0IDQuNTE1LTcuNjU4IDE0Ljk3SDkuMTQ5bDMuMjA1LTYuMjA0aC0uMTQ0QzkuNTY2IDE2LjcxMyA1LjYyMSAxOC45NzMgMCAxOS40ODV2LTYuMTE4czMuNTk2LS4yMTMgNS43MS0yLjQzNUgwVjQuNTE1aDYuNDE3djUuMjc4bC4xNDQtLjAwMSAyLjYyMi01LjI3N2g0Ljg1NHY1LjI0NGguMTQ0bDIuNzItNS4yNDR6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjQgNC41MTUtNy42NTggMTQuOTdIOS4xNDlsMy4yMDUtNi4yMDRoLS4xNDRDOS41NjYgMTYuNzEzIDUuNjIxIDE4Ljk3MyAwIDE5LjQ4NXYtNi4xMThzMy41OTYtLjIxMyA1LjcxLTIuNDM1SDBWNC41MTVoNi40MTd2NS4yNzhsLjE0NC0uMDAxIDIuNjIyLTUuMjc3aDQuODU0djUuMjQ0aC4xNDRsMi43Mi01LjI0NHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type WebflowLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Webflow, brand colour #146EF5. */
export function WebflowLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Webflow", style, ...props }: WebflowLogoProps) {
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

export default WebflowLogo;
