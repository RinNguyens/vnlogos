// Make logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2ZDAwY2MiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjM4IDMuNDk4Yy0uMjcgMC0uNTExLjE5LS41NjYuNDY1TDkuODUgMTguOTg2YS41OC41OCAwIDAgMCAuNDUzLjY3OGw0LjA5NS44MjZhLjU4LjU4IDAgMCAwIC42ODItLjQ1NWwyLjk2My0xNS4wMjFhLjU4LjU4IDAgMCAwLS40NTMtLjY3OGwtNC4wOTYtLjgyNmEuNi42IDAgMCAwLS4xMTMtLjAxMnptLTUuODc2LjA5OGEuNTguNTggMCAwIDAtLjUxNi4zMThMLjA2MiAxNy42OTdhLjU3NS41NzUgMCAwIDAgLjI1Ni43NzRsMy43MzMgMS44NzdhLjU4LjU4IDAgMCAwIC43NzUtLjI1OGw2LjkyNi0xMy43ODFhLjU3Ny41NzcgMCAwIDAtLjI1Ni0uNzc2TDcuNzYyIDMuNjU4YS42LjYgMCAwIDAtLjI1OC0uMDYybTExLjc0LjExNWEuNTc2LjU3NiAwIDAgMC0uNTc2LjU3NnYxNS40MjZjMCAuMzE4LjI1OC41NzguNTc2LjU3OGg0LjE3OGEuNTguNTggMCAwIDAgLjU3OC0uNTc4VjQuMjg3YS41OC41OCAwIDAgMC0uNTc4LS41NzZaIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM4NjAwZmEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjM4IDMuNDk4Yy0uMjcgMC0uNTExLjE5LS41NjYuNDY1TDkuODUgMTguOTg2YS41OC41OCAwIDAgMCAuNDUzLjY3OGw0LjA5NS44MjZhLjU4LjU4IDAgMCAwIC42ODItLjQ1NWwyLjk2My0xNS4wMjFhLjU4LjU4IDAgMCAwLS40NTMtLjY3OGwtNC4wOTYtLjgyNmEuNi42IDAgMCAwLS4xMTMtLjAxMnptLTUuODc2LjA5OGEuNTguNTggMCAwIDAtLjUxNi4zMThMLjA2MiAxNy42OTdhLjU3NS41NzUgMCAwIDAgLjI1Ni43NzRsMy43MzMgMS44NzdhLjU4LjU4IDAgMCAwIC43NzUtLjI1OGw2LjkyNi0xMy43ODFhLjU3Ny41NzcgMCAwIDAtLjI1Ni0uNzc2TDcuNzYyIDMuNjU4YS42LjYgMCAwIDAtLjI1OC0uMDYybTExLjc0LjExNWEuNTc2LjU3NiAwIDAgMC0uNTc2LjU3NnYxNS40MjZjMCAuMzE4LjI1OC41NzguNTc2LjU3OGg0LjE3OGEuNTguNTggMCAwIDAgLjU3OC0uNTc4VjQuMjg3YS41OC41OCAwIDAgMC0uNTc4LS41NzZaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuMzggMy40OThjLS4yNyAwLS41MTEuMTktLjU2Ni40NjVMOS44NSAxOC45ODZhLjU4LjU4IDAgMCAwIC40NTMuNjc4bDQuMDk1LjgyNmEuNTguNTggMCAwIDAgLjY4Mi0uNDU1bDIuOTYzLTE1LjAyMWEuNTguNTggMCAwIDAtLjQ1My0uNjc4bC00LjA5Ni0uODI2YS42LjYgMCAwIDAtLjExMy0uMDEyem0tNS44NzYuMDk4YS41OC41OCAwIDAgMC0uNTE2LjMxOEwuMDYyIDE3LjY5N2EuNTc1LjU3NSAwIDAgMCAuMjU2Ljc3NGwzLjczMyAxLjg3N2EuNTguNTggMCAwIDAgLjc3NS0uMjU4bDYuOTI2LTEzLjc4MWEuNTc3LjU3NyAwIDAgMC0uMjU2LS43NzZMNy43NjIgMy42NThhLjYuNiAwIDAgMC0uMjU4LS4wNjJtMTEuNzQuMTE1YS41NzYuNTc2IDAgMCAwLS41NzYuNTc2djE1LjQyNmMwIC4zMTguMjU4LjU3OC41NzYuNTc4aDQuMTc4YS41OC41OCAwIDAgMCAuNTc4LS41NzhWNC4yODdhLjU4LjU4IDAgMCAwLS41NzgtLjU3NloiLz48L3N2Zz4K\") center / contain no-repeat";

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
