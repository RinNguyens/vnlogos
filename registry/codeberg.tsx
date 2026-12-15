// Codeberg logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyMTg1ZDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjk5OS43NDdBMTEuOTc0IDExLjk3NCAwIDAgMCAwIDEyLjc1YzAgMi4yNTQuNjM1IDQuNDY1IDEuODMzIDYuMzc2TDExLjgzNyA2LjE5Yy4wNzItLjA5Mi4yNTEtLjA5Mi4zMjMgMGw0LjE3OCA1LjQwMmgtMi45OTJsLjA2NS4yMzloMy4xMTNsLjg4MiAxLjEzOGgtMy42NzRsLjEwMy4zNzRoMy44NmwuNzc3IDEuMDAzaC00LjM1OGwuMTM1LjQ4M2g0LjU5M2wuNjk1Ljg5NGgtNS4wMzhsLjE2NS41ODloNS4zMjZsLjYwOS43ODVoLTUuNzE3bC4xODIuNjVoNi4wMzhsLjU2Mi43MjdoLTYuMzk3bC4xODMuNjVoNi43MTdBMTIgMTIgMCAwIDAgMjQgMTIuNzUgMTEuOTc3IDExLjk3NyAwIDAgMCAxMS45OTkuNzQ3bTMuNjU0IDE5LjEwNC4xODIuNjVoNS4zMjZjLjE3My0uMjA0LjM1My0uNDMzLjUxMy0uNjV6bS4zODUgMS4zNzcuMTguNjVoMy41NjNjLjIzMy0uMTk4LjQ4NS0uNDI4LjcxMi0uNjV6bS4zODMgMS4zNzcuMTgyLjY0OGgxLjIwM2MuMzU2LS4yMDQuNjg1LS40MTIgMS4wNDItLjY0OHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgLjc1YTExLjk3IDExLjk3IDAgMCAwLTEyIDEyIDEyIDEyIDAgMCAwIDEuODMgNi4zOGwxMC0xMi45NGMuMDgtLjEuMjYtLjEuMzMgMGw0LjE4IDUuNGgtM2wuMDcuMjRoMy4xMWwuODkgMS4xNGgtMy42OGwuMS4zN2gzLjg3bC43NyAxaC00LjM2bC4xNC40OWg0LjZsLjY5LjlIMTQuNWwuMTYuNThIMjBsLjYuNzloLTUuN2wuMTcuNjVoNi4wNGwuNTYuNzJoLTYuNGwuMTkuNjVoNi43MkExMiAxMiAwIDAgMCAyNCAxMi43NWExMiAxMiAwIDAgMC0xMi0xMm0zLjY1IDE5LjEuMTkuNjVoNS4zMnEuMjYtLjMxLjUxLS42NXptLjM5IDEuMzguMTguNjVoMy41NnEuMzYtLjMxLjcxLS42NXptLjM4IDEuMzcuMTguNjVoMS4ycS41My0uMjkgMS4wNS0uNjV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CodebergLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Codeberg, brand colour #2185D0. */
export function CodebergLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Codeberg", style, ...props }: CodebergLogoProps) {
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

export default CodebergLogo;
