// Google Classroom logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwZjlkNTgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEuNjM3IDEuNjM3Qy43MzIgMS42MzcgMCAyLjM2OSAwIDMuMjczdjE3LjQ1NGMwIC45MDQuNzMyIDEuNjM2IDEuNjM3IDEuNjM2aDIwLjcyNmMuOTA1IDAgMS42MzctLjczMiAxLjYzNy0xLjYzNlYzLjI3M2MwLS45MDQtLjczMi0xLjYzNi0xLjYzNy0xLjYzNnptLjU0NSAyLjE4MWgxOS42MzZ2MTYuMzY0aC0yLjcyNnYtMS4wOWgtNC45MXYxLjA5aC0xMnpNMTIgOC4xODJhMS42MzYgMS42MzYgMCAxIDAgMCAzLjI3MyAxLjYzNiAxLjYzNiAwIDEgMCAwLTMuMjczbS00LjM2MyAxLjkxYy0uNjc4IDAtMS4yMjkuNTUtMS4yMjkgMS4yMjZhMS4yMjggMS4yMjggMCAwIDAgMi40NTUgMGMwLS42NzctLjU0OS0xLjIyNi0xLjIyNi0xLjIyNm04LjcyNiAwYTEuMjI3IDEuMjI3IDAgMSAwIDAgMi40NTMgMS4yMjcgMS4yMjcgMCAwIDAgMC0yLjQ1M00xMiAxMi41NDVjLTEuMTc5IDAtMi40MTMuNDAxLTMuMTQ4IDEuMDA2YTQuMSA0LjEgMCAwIDAtMS4yMTUtLjE4OGMtMS4zMTQgMC0yLjcyOS42OTUtMi43MjkgMS41NTl2Ljg5NmgxNC4xODR2LS44OTZjMC0uODY0LTEuNDE1LTEuNTU5LTIuNzI5LTEuNTU5LS40MSAwLS44My4wNjgtMS4yMTUuMTg4LS43MzUtLjYwNS0xLjk2OS0xLjAwNi0zLjE0OC0xLjAwNiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS42NCAxLjY0Qy43NCAxLjY0IDAgMi4zNyAwIDMuMjd2MTcuNDZjMCAuOS43MyAxLjYzIDEuNjQgMS42M2gyMC43MmMuOSAwIDEuNjQtLjczIDEuNjQtMS42M1YzLjI3YzAtLjktLjczLTEuNjMtMS42NC0xLjYzem0uNTQgMi4xOGgxOS42NHYxNi4zNmgtMi43M1YxOS4xaC00Ljl2MS4xaC0xMnpNMTIgOC4xOGExLjY0IDEuNjQgMCAxIDAgMCAzLjI4IDEuNjQgMS42NCAwIDEgMCAwLTMuMjhNNy42NCAxMC4xYy0uNjggMC0xLjIzLjU1LTEuMjMgMS4yM2ExLjIzIDEuMjMgMCAwIDAgMi40NSAwYzAtLjY4LS41NS0xLjIzLTEuMjItMS4yM204LjcyIDBhMS4yMyAxLjIzIDAgMSAwIDAgMi40NiAxLjIzIDEuMjMgMCAwIDAgMC0yLjQ2TTEyIDEyLjU1Yy0xLjE4IDAtMi40MS40LTMuMTUgMWE0IDQgMCAwIDAtMS4yMS0uMTljLTEuMzIgMC0yLjczLjctMi43MyAxLjU2di45aDE0LjE4di0uOWMwLS44Ni0xLjQxLTEuNTYtMi43My0xLjU2cS0uNjIgMC0xLjIxLjJBNS4yIDUuMiAwIDAgMCAxMiAxMi41NCIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
