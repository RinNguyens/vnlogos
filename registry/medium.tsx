// Medium logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE0NiI+PHBhdGggZD0iTTcyLjIgMGMzOS44NzcgMCA3Mi4yIDMyLjU0OSA3Mi4yIDcyLjY5NiAwIDQwLjE0OC0zMi4zMjYgNzIuNjk0LTcyLjIgNzIuNjk0LTM5Ljg3MiAwLTcyLjItMzIuNTQ2LTcyLjItNzIuNjk0QzAgMzIuNTUgMzIuMzI1IDAgNzIuMiAwbTExNS4zIDQuMjU4YzE5LjkzOCAwIDM2LjEwMSAzMC42MzggMzYuMTAxIDY4LjQzOGguMDAzYzAgMzcuNzkxLTE2LjE2MyA2OC40MzgtMzYuMSA2OC40MzgtMTkuOTM5IDAtMzYuMTAxLTMwLjY0Ny0zNi4xMDEtNjguNDM4IDAtMzcuNzkgMTYuMTYtNjguNDM4IDM2LjA5OC02OC40MzhtNTUuODAzIDcuMTI5YzcuMDExIDAgMTIuNjk3IDI3LjQ0OSAxMi42OTcgNjEuMzEgMCAzMy44NS01LjY4NCA2MS4zMS0xMi42OTcgNjEuMzFzLTEyLjY5NC0yNy40NTItMTIuNjk0LTYxLjMxIDUuNjg0LTYxLjMxIDEyLjY5NC02MS4zMSIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE0NiI+PHBhdGggZD0iTTcyLjIgMGMzOS44NzcgMCA3Mi4yIDMyLjU0OSA3Mi4yIDcyLjY5NiAwIDQwLjE0OC0zMi4zMjYgNzIuNjk0LTcyLjIgNzIuNjk0LTM5Ljg3MiAwLTcyLjItMzIuNTQ2LTcyLjItNzIuNjk0QzAgMzIuNTUgMzIuMzI1IDAgNzIuMiAwbTExNS4zIDQuMjU4YzE5LjkzOCAwIDM2LjEwMSAzMC42MzggMzYuMTAxIDY4LjQzOGguMDAzYzAgMzcuNzkxLTE2LjE2MyA2OC40MzgtMzYuMSA2OC40MzgtMTkuOTM5IDAtMzYuMTAxLTMwLjY0Ny0zNi4xMDEtNjguNDM4IDAtMzcuNzkgMTYuMTYtNjguNDM4IDM2LjA5OC02OC40MzhtNTUuODAzIDcuMTI5YzcuMDExIDAgMTIuNjk3IDI3LjQ0OSAxMi42OTcgNjEuMzEgMCAzMy44NS01LjY4NCA2MS4zMS0xMi42OTcgNjEuMzFzLTEyLjY5NC0yNy40NTItMTIuNjk0LTYxLjMxIDUuNjg0LTYxLjMxIDEyLjY5NC02MS4zMSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNC4yMSAwQTQuMiA0LjIgMCAwIDAgMCA0LjIxdjE1LjU4QTQuMiA0LjIgMCAwIDAgNC4yMSAyNGgxNS41OEE0LjIgNC4yIDAgMCAwIDI0IDE5Ljc5di0xLjA5M2E1IDUgMCAwIDEtLjQyMi4wMmMtMi41NzcgMC00LjAyNy0yLjE0Ni00LjA5LTQuODMyYTggOCAwIDAgMSAuMDIyLS43MDhjLjA5My0xLjE4Ni40NzUtMi4yNDEgMS4xMDUtMy4wMjJhMy45IDMuOSAwIDAgMSAxLjM5NS0xLjFjLjQ2OC0uMjM3IDEuMTI3LS4zNjcgMS42NjQtLjM2N2guMDIzcS4xNTEgMCAuMzAzLjAxVjQuMjExQTQuMiA0LjIgMCAwIDAgMTkuNzkgMFptLjE5OCA1LjU4M2g0LjE2NWwzLjU4OCA4LjQzNSAzLjU5LTguNDM1aDMuODY0di4xNDZsLS4wMTkuMDA0Yy0uNzA1LjE2LTEuMDYzLjM5Ny0xLjA2MyAxLjI1NGgtLjAwM2wuMDAzIDEwLjI3NGMuMDYuNjc2LjQyNC44ODUgMS4wNjMgMS4wM2wuMDIuMDA0di4xNDVoLTQuOTIzdi0uMTQ1bC4wMTktLjAwNWMuNjM5LS4xNDQuOTk0LS4zNTMgMS4wNTQtMS4wM1Y3LjI2N2wtNC43NDUgMTEuMTVoLS4yNjFMNi4xNSA3LjU2OXY5LjQ0NWMwIC44NTcuMzU4IDEuMDk0IDEuMDYzIDEuMjUzbC4wMi4wMDR2LjE0N0g0LjQwNXYtLjE0N2wuMDE5LS4wMDRjLjcwNS0uMTYgMS4wNjUtLjM5NyAxLjA2NS0xLjI1M1Y2Ljk4N2MwLS44NTctLjM1OC0xLjA5NC0xLjA2NC0xLjI1NGwtLjAxOC0uMDA0em0xOS4yNSAzLjY2OGMtMS4wODYuMDIzLTEuNzMzIDEuMzIzLTEuODEzIDMuMTI0SDI0VjkuMjk4YTEuNCAxLjQgMCAwIDAtLjM0Mi0uMDQ3bS0xLjg2MiAzLjYzMmMtLjEgMS43NTYuODYgMy4yMzkgMi4yMDQgMy42MzR2LTMuNjM0eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MediumLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Medium, brand colour #000000. */
export function MediumLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Medium", style, ...props }: MediumLogoProps) {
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

export default MediumLogo;
