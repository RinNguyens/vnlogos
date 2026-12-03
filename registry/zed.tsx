// Zed Industries logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwODRjY2YiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIuMjUgMS41YS43NS43NSAwIDAgMC0uNzUuNzV2MTYuNUgwVjIuMjVBMi4yNSAyLjI1IDAgMCAxIDIuMjUgMGgyMC4wOTVjMS4wMDIgMCAxLjUwNCAxLjIxMi43OTUgMS45MkwxMC43NjQgMTQuMjk4aDMuNDg2VjEyLjc1aDEuNXYxLjkyMmExLjEyNSAxLjEyNSAwIDAgMS0xLjEyNSAxLjEyNUg5LjI2NGwtMi41NzggMi41NzhoMTEuNjg5VjloMS41djkuMzc1YTEuNSAxLjUgMCAwIDEtMS41IDEuNUg1LjE4NUwyLjU2MiAyMi41SDIxLjc1YS43NS43NSAwIDAgMCAuNzUtLjc1VjUuMjVIMjR2MTYuNUEyLjI1IDIuMjUgMCAwIDEgMjEuNzUgMjRIMS42NTVDLjY1MyAyNCAuMTUxIDIyLjc4OC44NiAyMi4wOEwxMy4xOSA5Ljc1SDkuNzV2MS41aC0xLjVWOS4zNzVBMS4xMjUgMS4xMjUgMCAwIDEgOS4zNzUgOC4yNWg1LjMxNGwyLjYyNS0yLjYyNUg1LjYyNVYxNWgtMS41VjUuNjI1YTEuNSAxLjUgMCAwIDEgMS41LTEuNWgxMy4xOUwyMS40MzggMS41eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwOTUxZGUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIuMjUgMS41YS43NS43NSAwIDAgMC0uNzUuNzV2MTYuNUgwVjIuMjVBMi4yNSAyLjI1IDAgMCAxIDIuMjUgMGgyMC4wOTVjMS4wMDIgMCAxLjUwNCAxLjIxMi43OTUgMS45MkwxMC43NjQgMTQuMjk4aDMuNDg2VjEyLjc1aDEuNXYxLjkyMmExLjEyNSAxLjEyNSAwIDAgMS0xLjEyNSAxLjEyNUg5LjI2NGwtMi41NzggMi41NzhoMTEuNjg5VjloMS41djkuMzc1YTEuNSAxLjUgMCAwIDEtMS41IDEuNUg1LjE4NUwyLjU2MiAyMi41SDIxLjc1YS43NS43NSAwIDAgMCAuNzUtLjc1VjUuMjVIMjR2MTYuNUEyLjI1IDIuMjUgMCAwIDEgMjEuNzUgMjRIMS42NTVDLjY1MyAyNCAuMTUxIDIyLjc4OC44NiAyMi4wOEwxMy4xOSA5Ljc1SDkuNzV2MS41aC0xLjVWOS4zNzVBMS4xMjUgMS4xMjUgMCAwIDEgOS4zNzUgOC4yNWg1LjMxNGwyLjYyNS0yLjYyNUg1LjYyNVYxNWgtMS41VjUuNjI1YTEuNSAxLjUgMCAwIDEgMS41LTEuNWgxMy4xOUwyMS40MzggMS41eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMi4yNSAxLjVhLjc1Ljc1IDAgMCAwLS43NS43NXYxNi41SDBWMi4yNUEyLjI1IDIuMjUgMCAwIDEgMi4yNSAwaDIwLjA5NWMxLjAwMiAwIDEuNTA0IDEuMjEyLjc5NSAxLjkyTDEwLjc2NCAxNC4yOThoMy40ODZWMTIuNzVoMS41djEuOTIyYTEuMTI1IDEuMTI1IDAgMCAxLTEuMTI1IDEuMTI1SDkuMjY0bC0yLjU3OCAyLjU3OGgxMS42ODlWOWgxLjV2OS4zNzVhMS41IDEuNSAwIDAgMS0xLjUgMS41SDUuMTg1TDIuNTYyIDIyLjVIMjEuNzVhLjc1Ljc1IDAgMCAwIC43NS0uNzVWNS4yNUgyNHYxNi41QTIuMjUgMi4yNSAwIDAgMSAyMS43NSAyNEgxLjY1NUMuNjUzIDI0IC4xNTEgMjIuNzg4Ljg2IDIyLjA4TDEzLjE5IDkuNzVIOS43NXYxLjVoLTEuNVY5LjM3NUExLjEyNSAxLjEyNSAwIDAgMSA5LjM3NSA4LjI1aDUuMzE0bDIuNjI1LTIuNjI1SDUuNjI1VjE1aC0xLjVWNS42MjVhMS41IDEuNSAwIDAgMSAxLjUtMS41aDEzLjE5TDIxLjQzOCAxLjV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ZedLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Zed Industries, brand colour #084CCF. */
export function ZedLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Zed Industries", style, ...props }: ZedLogoProps) {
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

export default ZedLogo;
