// Make logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2ZDAwY2MiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjM4IDMuNWEuNi42IDAgMCAwLS41Ny40Nkw5Ljg1IDE5YS42LjYgMCAwIDAgLjQ1LjY3bDQuMS44M2EuNi42IDAgMCAwIC42OC0uNDVMMTguMDQgNWEuNi42IDAgMCAwLS40NS0uNjdsLTQuMS0uODN6bS01Ljg4LjFhLjYuNiAwIDAgMC0uNS4zTC4wNiAxNy43YS41Ny41NyAwIDAgMCAuMjYuNzdsMy43MyAxLjg4YS42LjYgMCAwIDAgLjc4LS4yNmw2LjkyLTEzLjc4YS42LjYgMCAwIDAtLjI1LS43OEw3Ljc2IDMuNjZ6bTExLjc0LjExYS42LjYgMCAwIDAtLjU3LjU4VjE5LjdjMCAuMzIuMjYuNTguNTcuNThoNC4xOGEuNi42IDAgMCAwIC41OC0uNThWNC4zYS42LjYgMCAwIDAtLjU4LS41OFoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM4NjAwZmEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjM4IDMuNWEuNi42IDAgMCAwLS41Ny40Nkw5Ljg1IDE5YS42LjYgMCAwIDAgLjQ1LjY3bDQuMS44M2EuNi42IDAgMCAwIC42OC0uNDVMMTguMDQgNWEuNi42IDAgMCAwLS40NS0uNjdsLTQuMS0uODN6bS01Ljg4LjFhLjYuNiAwIDAgMC0uNS4zTC4wNiAxNy43YS41Ny41NyAwIDAgMCAuMjYuNzdsMy43MyAxLjg4YS42LjYgMCAwIDAgLjc4LS4yNmw2LjkyLTEzLjc4YS42LjYgMCAwIDAtLjI1LS43OEw3Ljc2IDMuNjZ6bTExLjc0LjExYS42LjYgMCAwIDAtLjU3LjU4VjE5LjdjMCAuMzIuMjYuNTguNTcuNThoNC4xOGEuNi42IDAgMCAwIC41OC0uNThWNC4zYS42LjYgMCAwIDAtLjU4LS41OFoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuMzggMy41YS42LjYgMCAwIDAtLjU3LjQ2TDkuODUgMTlhLjYuNiAwIDAgMCAuNDUuNjdsNC4xLjgzYS42LjYgMCAwIDAgLjY4LS40NUwxOC4wNCA1YS42LjYgMCAwIDAtLjQ1LS42N2wtNC4xLS44M3ptLTUuODguMWEuNi42IDAgMCAwLS41LjNMLjA2IDE3LjdhLjU3LjU3IDAgMCAwIC4yNi43N2wzLjczIDEuODhhLjYuNiAwIDAgMCAuNzgtLjI2bDYuOTItMTMuNzhhLjYuNiAwIDAgMC0uMjUtLjc4TDcuNzYgMy42NnptMTEuNzQuMTFhLjYuNiAwIDAgMC0uNTcuNThWMTkuN2MwIC4zMi4yNi41OC41Ny41OGg0LjE4YS42LjYgMCAwIDAgLjU4LS41OFY0LjNhLjYuNiAwIDAgMC0uNTgtLjU4WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MakeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Make, brand colour #6D00CC. */
export function MakeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Make", style, ...props }: MakeLogoProps) {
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

export default MakeLogo;
