// Drone logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzAwYWJlNCIgZD0ibTUxLjEgMjguNDktMS4yOCAxLjE1IDQ0LjQgNDMuODJhNjUuNSA2NS41IDAgMCAwLTkuOCAzNS4xNyA2MC43NyA2MC43NyAwIDAgMCA2My4zIDYyLjYgNjUuNyA2NS43IDAgMCAwIDM1LjUxLTkuOGw0NC42MyA0NC40YTEyNS42IDEyNS42IDAgMCAxLTEwMS4wMSA0OS4yM0ExMjUgMTI1IDAgMCAxIDAgMTI5LjczIDEyMi42IDEyMi42IDAgMCAxIDUxLjA5IDI4LjQ5bTI0LjgtMTYuOTVBMTI5IDEyOSAwIDAgMSAxMjkuOTUgMCAxMjQuNzYgMTI0Ljc2IDAgMCAxIDI1NiAxMjUuMzVhMTI3IDEyNyAwIDAgMS0xMS41MyA1NC4xOWwtMzkuNzgtMzkuNzhhNjYgNjYgMCAwIDAgOS44LTM0LjYgNjAuOSA2MC45IDAgMCAwLTYzLjQyLTYzLjMgNjQuNyA2NC43IDAgMCAwLTM0LjU5IDkuOHptNzUuODYgMTI5LjcyYTM2LjY3IDM2LjY3IDAgMCAxLTM3LjkzLTM3LjQ4IDM2LjY3IDM2LjY3IDAgMCAxIDM3LjkzLTM4LjA1IDM3IDM3IDAgMCAxIDM3LjgzIDM4LjA1IDM2LjQ0IDM2LjQ0IDAgMCAxLTM3LjgyIDM3LjgyeiIvPjwvc3ZnPgo=";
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
