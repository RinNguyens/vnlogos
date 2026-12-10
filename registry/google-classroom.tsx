// Google Classroom logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwZjlkNTgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEuNjM3IDEuNjM3Qy43MzIgMS42MzcgMCAyLjM2OSAwIDMuMjczdjE3LjQ1NGMwIC45MDQuNzMyIDEuNjM2IDEuNjM3IDEuNjM2aDIwLjcyNmMuOTA1IDAgMS42MzctLjczMiAxLjYzNy0xLjYzNlYzLjI3M2MwLS45MDQtLjczMi0xLjYzNi0xLjYzNy0xLjYzNnptLjU0NSAyLjE4MWgxOS42MzZ2MTYuMzY0aC0yLjcyNnYtMS4wOWgtNC45MXYxLjA5aC0xMnpNMTIgOC4xODJhMS42MzYgMS42MzYgMCAxIDAgMCAzLjI3MyAxLjYzNiAxLjYzNiAwIDEgMCAwLTMuMjczbS00LjM2MyAxLjkxYy0uNjc4IDAtMS4yMjkuNTUtMS4yMjkgMS4yMjZhMS4yMjggMS4yMjggMCAwIDAgMi40NTUgMGMwLS42NzctLjU0OS0xLjIyNi0xLjIyNi0xLjIyNm04LjcyNiAwYTEuMjI3IDEuMjI3IDAgMSAwIDAgMi40NTMgMS4yMjcgMS4yMjcgMCAwIDAgMC0yLjQ1M00xMiAxMi41NDVjLTEuMTc5IDAtMi40MTMuNDAxLTMuMTQ4IDEuMDA2YTQuMSA0LjEgMCAwIDAtMS4yMTUtLjE4OGMtMS4zMTQgMC0yLjcyOS42OTUtMi43MjkgMS41NTl2Ljg5NmgxNC4xODR2LS44OTZjMC0uODY0LTEuNDE1LTEuNTU5LTIuNzI5LTEuNTU5LS40MSAwLS44My4wNjgtMS4yMTUuMTg4LS43MzUtLjYwNS0xLjk2OS0xLjAwNi0zLjE0OC0xLjAwNiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS42MzcgMS42MzdDLjczMiAxLjYzNyAwIDIuMzY5IDAgMy4yNzN2MTcuNDU0YzAgLjkwNC43MzIgMS42MzYgMS42MzcgMS42MzZoMjAuNzI2Yy45MDUgMCAxLjYzNy0uNzMyIDEuNjM3LTEuNjM2VjMuMjczYzAtLjkwNC0uNzMyLTEuNjM2LTEuNjM3LTEuNjM2em0uNTQ1IDIuMTgxaDE5LjYzNnYxNi4zNjRoLTIuNzI2di0xLjA5aC00LjkxdjEuMDloLTEyek0xMiA4LjE4MmExLjYzNiAxLjYzNiAwIDEgMCAwIDMuMjczIDEuNjM2IDEuNjM2IDAgMSAwIDAtMy4yNzNtLTQuMzYzIDEuOTFjLS42NzggMC0xLjIyOS41NS0xLjIyOSAxLjIyNmExLjIyOCAxLjIyOCAwIDAgMCAyLjQ1NSAwYzAtLjY3Ny0uNTQ5LTEuMjI2LTEuMjI2LTEuMjI2bTguNzI2IDBhMS4yMjcgMS4yMjcgMCAxIDAgMCAyLjQ1MyAxLjIyNyAxLjIyNyAwIDAgMCAwLTIuNDUzTTEyIDEyLjU0NWMtMS4xNzkgMC0yLjQxMy40MDEtMy4xNDggMS4wMDZhNC4xIDQuMSAwIDAgMC0xLjIxNS0uMTg4Yy0xLjMxNCAwLTIuNzI5LjY5NS0yLjcyOSAxLjU1OXYuODk2aDE0LjE4NHYtLjg5NmMwLS44NjQtMS40MTUtMS41NTktMi43MjktMS41NTktLjQxIDAtLjgzLjA2OC0xLjIxNS4xODgtLjczNS0uNjA1LTEuOTY5LTEuMDA2LTMuMTQ4LTEuMDA2Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GoogleClassroomLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Classroom, brand colour #0F9D58. */
export function GoogleClassroomLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Classroom", style, ...props }: GoogleClassroomLogoProps) {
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

export default GoogleClassroomLogo;
