// Home Assistant logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxOGJjZjIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIyLjkzOSAxMC42MjcgMTMuMDYxLjc0OWExLjUwNSAxLjUwNSAwIDAgMC0yLjEyMSAwbC05Ljg3OSA5Ljg3OEMuNDc4IDExLjIxIDAgMTIuMzYzIDAgMTMuMTg3djljMCAuODI2LjY3NSAxLjUgMS41IDEuNWg5LjIyN2wtNC4wNjMtNC4wNjJhMiAyIDAgMCAxLS42NjQuMTEzYy0xLjEzIDAtMi4wNS0uOTItMi4wNS0yLjA1cy45Mi0yLjA1IDIuMDUtMi4wNSAyLjA1LjkyIDIuMDUgMi4wNWMwIC4yMzMtLjA0MS40NTYtLjExMy42NjVsMy4xNjMgMy4xNjNWOS45MjhhMi4wNSAyLjA1IDAgMCAxLTEuMTUtMS44NGMwLTEuMTMuOTItMi4wNSAyLjA1LTIuMDVzMi4wNS45MiAyLjA1IDIuMDVhMi4wNSAyLjA1IDAgMCAxLTEuMTUgMS44NHY4LjEyN2wzLjE0Ni0zLjE0NkEyLjA1IDIuMDUgMCAwIDEgMTggMTIuMjM5YzEuMTMgMCAyLjA1LjkyIDIuMDUgMi4wNXMtLjkyIDIuMDUtMi4wNSAyLjA1YTIgMiAwIDAgMS0uNzA5LS4xM0wxMi45IDIwLjYwMnYzLjA4OGg5LjZjLjgyNSAwIDEuNS0uNjc1IDEuNS0xLjV2LTljMC0uODI1LS40NzctMS45NzctMS4wNjEtMi41NjF6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuOTM5IDEwLjYyNyAxMy4wNjEuNzQ5YTEuNTA1IDEuNTA1IDAgMCAwLTIuMTIxIDBsLTkuODc5IDkuODc4Qy40NzggMTEuMjEgMCAxMi4zNjMgMCAxMy4xODd2OWMwIC44MjYuNjc1IDEuNSAxLjUgMS41aDkuMjI3bC00LjA2My00LjA2MmEyIDIgMCAwIDEtLjY2NC4xMTNjLTEuMTMgMC0yLjA1LS45Mi0yLjA1LTIuMDVzLjkyLTIuMDUgMi4wNS0yLjA1IDIuMDUuOTIgMi4wNSAyLjA1YzAgLjIzMy0uMDQxLjQ1Ni0uMTEzLjY2NWwzLjE2MyAzLjE2M1Y5LjkyOGEyLjA1IDIuMDUgMCAwIDEtMS4xNS0xLjg0YzAtMS4xMy45Mi0yLjA1IDIuMDUtMi4wNXMyLjA1LjkyIDIuMDUgMi4wNWEyLjA1IDIuMDUgMCAwIDEtMS4xNSAxLjg0djguMTI3bDMuMTQ2LTMuMTQ2QTIuMDUgMi4wNSAwIDAgMSAxOCAxMi4yMzljMS4xMyAwIDIuMDUuOTIgMi4wNSAyLjA1cy0uOTIgMi4wNS0yLjA1IDIuMDVhMiAyIDAgMCAxLS43MDktLjEzTDEyLjkgMjAuNjAydjMuMDg4aDkuNmMuODI1IDAgMS41LS42NzUgMS41LTEuNXYtOWMwLS44MjUtLjQ3Ny0xLjk3Ny0xLjA2MS0yLjU2MXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type HomeAssistantLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Home Assistant, brand colour #18BCF2. */
export function HomeAssistantLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Home Assistant", style, ...props }: HomeAssistantLogoProps) {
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

export default HomeAssistantLogo;
