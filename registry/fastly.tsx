// Fastly logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZjI4MmQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjkxOSAzLjAzNlYxLjNoLjYzMlYwSDkuMzc3djEuM2guNjMxdjEuNzQ5YTEwLjU3IDEwLjU3IDAgMCAwLTguNTc1IDEwLjM4NEMxLjQzMyAxOS4yNzUgNi4xNyAyNCAxMiAyNGM1Ljg0MiAwIDEwLjU2Ny00LjczNyAxMC41NjctMTAuNTY3IDAtNS4xODYtMy43MjktOS40ODYtOC42NDgtMTAuMzk3bS0xLjYyOCAxNS44MjZ2LS42MDdoLS42MTl2LjYwN2MtMi43NTctLjE1OC00Ljk1NS0yLjM4LTUuMTAxLTUuMTM3aC42MDd2LS42MmgtLjYwN2E1LjQzNiA1LjQzNiAwIDAgMSA1LjEwMS01LjA4OXYuNjA3aC42MnYtLjYwN2E1LjQzNSA1LjQzNSAwIDAgMSA1LjEzNyA1LjExNGgtLjYwN3YuNjE5aC42MDdhNS40NDQgNS40NDQgMCAwIDEtNS4xMzggNS4xMTNtMi4yNi03LjcxMi0uMzktLjM4OS0xLjk3OSAxLjcyNWEuOS45IDAgMCAwLS4zMTYtLjA2Ljk4Ni45ODYgMCAwIDAtLjk3MS45OTVjMCAuNTQ3LjQzNy45OTYuOTcxLjk5Ni41MzUgMCAuOTcyLS40NS45NzItLjk5NmEuOC44IDAgMCAwLS4wNDktLjMwNFoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuOTE5IDMuMDM2VjEuM2guNjMyVjBIOS4zNzd2MS4zaC42MzF2MS43NDlhMTAuNTcgMTAuNTcgMCAwIDAtOC41NzUgMTAuMzg0QzEuNDMzIDE5LjI3NSA2LjE3IDI0IDEyIDI0YzUuODQyIDAgMTAuNTY3LTQuNzM3IDEwLjU2Ny0xMC41NjcgMC01LjE4Ni0zLjcyOS05LjQ4Ni04LjY0OC0xMC4zOTdtLTEuNjI4IDE1LjgyNnYtLjYwN2gtLjYxOXYuNjA3Yy0yLjc1Ny0uMTU4LTQuOTU1LTIuMzgtNS4xMDEtNS4xMzdoLjYwN3YtLjYyaC0uNjA3YTUuNDM2IDUuNDM2IDAgMCAxIDUuMTAxLTUuMDg5di42MDdoLjYydi0uNjA3YTUuNDM1IDUuNDM1IDAgMCAxIDUuMTM3IDUuMTE0aC0uNjA3di42MTloLjYwN2E1LjQ0NCA1LjQ0NCAwIDAgMS01LjEzOCA1LjExM20yLjI2LTcuNzEyLS4zOS0uMzg5LTEuOTc5IDEuNzI1YS45LjkgMCAwIDAtLjMxNi0uMDYuOTg2Ljk4NiAwIDAgMC0uOTcxLjk5NWMwIC41NDcuNDM3Ljk5Ni45NzEuOTk2LjUzNSAwIC45NzItLjQ1Ljk3Mi0uOTk2YS44LjggMCAwIDAtLjA0OS0uMzA0WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type FastlyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Fastly, brand colour #FF282D. */
export function FastlyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Fastly", style, ...props }: FastlyLogoProps) {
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

export default FastlyLogo;
