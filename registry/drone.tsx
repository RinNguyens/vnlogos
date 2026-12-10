// Drone logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzAwYWJlNCIgZD0ibTUxLjA5MSAyOC40ODctMS4yNjggMS4xNTMgNDQuMzkzIDQzLjgxNmE2NS41IDY1LjUgMCAwIDAtOS44IDM1LjE3IDYwLjc2NyA2MC43NjcgMCAwIDAgNjMuMzAzIDYyLjYxIDY1LjcgNjUuNyAwIDAgMCAzNS41MTQtOS44bDQ0LjYyNCA0NC4zOTNhMTI1LjU3IDEyNS41NyAwIDAgMS0xMDEuMDA5IDQ5LjIzNkExMjQuOTkzIDEyNC45OTMgMCAwIDEgLjAxIDEyOS43MjZhMTIyLjU3IDEyMi41NyAwIDAgMSA1MS4wODEtMTAxLjI0bTI0Ljc5MS0xNi45NWExMjguOCAxMjguOCAwIDAgMSA1NC4wOC0xMS41MyAxMjQuNzYgMTI0Ljc2IDAgMCAxIDEyNi4wMyAxMjUuMzM5IDEyNi44NSAxMjYuODUgMCAwIDEtMTEuNTMgNTQuMTk0bC0zOS43ODItMzkuNzgxYTY1Ljg0IDY1Ljg0IDAgMCAwIDkuODAxLTM0LjU5MiA2MC44OCA2MC44OCAwIDAgMC02My40MTgtNjMuMzA0IDY0LjcgNjQuNyAwIDAgMC0zNC41OTMgOS44MDF6bTc1Ljg3MiAxMjkuNzJhMzYuNjcgMzYuNjcgMCAwIDEtMzcuOTM2LTM3LjQ3NSAzNi42NyAzNi42NyAwIDAgMSAzNy45MzYtMzguMDUxIDM3LjAxNCAzNy4wMTQgMCAwIDEgMzcuODIxIDM4LjA1MSAzNi40MzcgMzYuNDM3IDAgMCAxLTM3LjgyIDM3LjgyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuMDcgMTMuNjMzYTMuMDcgMy4wNyAwIDEgMS02LjE0IDAgMy4wNyAzLjA3IDAgMCAxIDYuMTQgME0xMiAxLjg1NmM1LjM1OS4wNDIgMTEuNDUyIDMuODIgMTIgMTAuOTRoLTcuMjU2UzE1LjgwOSA4Ljg2MyAxMiA4Ljg4OXMtNC43NDQgMy45MDctNC43NDQgMy45MDdIMEMuMzUzIDUuODAyIDYuMzQ0IDEuODEyIDEyIDEuODU2bS4wNSAyMC4yODhjLTMuOTk2LjAxMS03LjcyOS0zLjAwNS05LjI1OS03LjY3NGg0LjQ2NXMuOTYzIDMuODg5IDQuNzczIDMuODYzIDQuNzE2LTMuODYzIDQuNzE2LTMuODYzaDQuNDY1Yy0uOTk1IDQuOTQtNS4xNjQgNy42NjQtOS4xNTkgNy42NzR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type DroneLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Drone, brand colour #212121. */
export function DroneLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Drone", style, ...props }: DroneLogoProps) {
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

export default DroneLogo;
