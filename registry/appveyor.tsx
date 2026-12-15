// AppVeyor logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzAwYjNlMCIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMTI3LjU5IDBDMTk4Ljg0IDAgMjU2IDU3LjE3IDI1NiAxMjcuNTlBMTI4IDEyOCAwIDAgMSAxMjcuNTkgMjU2QzU3LjE2IDI1NiAwIDE5OC44NCAwIDEyNy41OSAwIDU3LjE2IDU3LjE3IDAgMTI3LjU5IDBtMzEuNDggMTUyLjQ0Yy0xNC4wOSAxOC4yMy0zOS43NyAyMS41NC01Ny4xNyA3LjQ2LTE3LjQtMTMuMjYtMTkuODgtMzguOTQtNS44LTU3LjE3IDE0LjkyLTE3LjQgNDAuNi0yMC43MSA1OC03LjQ2YTM5LjkgMzkuOSAwIDAgMSA0Ljk3IDU3LjE3bS02Ny45NCA4My42OCA0OC44OC00Ny4yM2MtMTguMjIgNC4xNS0zNy4yOC44My01Mi4yLTExLjYtMTcuMzktMTMuMjUtMjQuODUtMzUuNjItMjIuMzYtNTYuMzNMMjEuNTQgMTY5cy01LjgtMTAuNzctNy40Ni0zMC42NWw3Ny4wNS02MC40OGMyMy4yLTE2LjU3IDU0LjY4LTE3LjQgNzcuMDUgMCAyNC44NiAxOS44OCAyOS44MyA1Ni4zMyAxMS42IDgzLjY3bC01Ni4zNCA4MC4zN2MtOC4yOCAwLTI0Ljg1LTIuNDktMzIuMy01LjgiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGM2LjYgMCAxMiA1LjQgMTIgMTJzLTUuNCAxMi0xMiAxMlMwIDE4LjYgMCAxMiA1LjQgMCAxMiAwbTIuOTQgMTQuMzRjMS4zMi0xLjY4IDEuMTQtNC4wOC0uNTQtNS4zNC0xLjYyLTEuMjYtNC4wMi0uOTYtNS40LjcyLTEuMzIgMS42OC0xLjE0IDQuMDguNTQgNS4zNHM0LjA4Ljk2IDUuNC0uNzJtLTYuNDIgNy44Yy43Mi4zIDIuMjguNiAzLjA2LjZsNS4yMi03LjU2YzEuNjgtMi41MiAxLjI2LTUuOTQtMS4wOC03LjgtMi4xLTEuNjgtNS4wNC0xLjYyLTcuMTQgMGwtNy4yNiA1LjU4Yy4xOCAxLjkyLjcyIDIuODguNzIgMi45NGw0LjE0LTQuNWMtLjMgMS45OC40MiA0LjAyIDIuMSA1LjI4IDEuNDQgMS4xNCAzLjE4IDEuNDQgNC44NiAxLjA4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AppveyorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AppVeyor, brand colour #00B3E0. */
export function AppveyorLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AppVeyor", style, ...props }: AppveyorLogoProps) {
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

export default AppveyorLogo;
