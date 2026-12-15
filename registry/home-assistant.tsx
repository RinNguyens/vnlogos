// Home Assistant logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxOGJjZjIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIyLjk0IDEwLjYzIDEzLjA2Ljc1YTEuNSAxLjUgMCAwIDAtMi4xMiAwbC05Ljg4IDkuODhBNC4yIDQuMiAwIDAgMCAwIDEzLjE5djljMCAuODIuNjggMS41IDEuNSAxLjVoOS4yM2wtNC4wNy00LjA3YTIgMiAwIDAgMS0uNjYuMTIgMi4wNSAyLjA1IDAgMSAxIDEuOTQtMS4zOWwzLjE2IDMuMTdWOS45MkEyIDIgMCAwIDEgOS45NSA4LjFhMi4wNSAyLjA1IDAgMCAxIDQuMSAwIDIgMiAwIDAgMS0xLjE1IDEuODR2OC4xM2wzLjE1LTMuMTVBMi4wNSAyLjA1IDAgMCAxIDE4IDEyLjI0YTIuMDUgMi4wNSAwIDAgMSAwIDQuMSAyIDIgMCAwIDEtLjctLjEzbC00LjQgNC40djMuMDhoOS42Yy44MyAwIDEuNS0uNjcgMS41LTEuNXYtOWE0LjIgNC4yIDAgMCAwLTEuMDYtMi41NiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuOTQgMTAuNjMgMTMuMDYuNzVhMS41IDEuNSAwIDAgMC0yLjEyIDBsLTkuODggOS44OEE0LjIgNC4yIDAgMCAwIDAgMTMuMTl2OWMwIC44Mi42OCAxLjUgMS41IDEuNWg5LjIzbC00LjA3LTQuMDdhMiAyIDAgMCAxLS42Ni4xMiAyLjA1IDIuMDUgMCAxIDEgMS45NC0xLjM5bDMuMTYgMy4xN1Y5LjkyQTIgMiAwIDAgMSA5Ljk1IDguMWEyLjA1IDIuMDUgMCAwIDEgNC4xIDAgMiAyIDAgMCAxLTEuMTUgMS44NHY4LjEzbDMuMTUtMy4xNUEyLjA1IDIuMDUgMCAwIDEgMTggMTIuMjRhMi4wNSAyLjA1IDAgMCAxIDAgNC4xIDIgMiAwIDAgMS0uNy0uMTNsLTQuNCA0LjR2My4wOGg5LjZjLjgzIDAgMS41LS42NyAxLjUtMS41di05YTQuMiA0LjIgMCAwIDAtMS4wNi0yLjU2Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
