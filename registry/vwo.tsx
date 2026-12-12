// VWO logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE3MCI+PHBhdGggZmlsbD0iI2JmMzA3OCIgZD0iTTQyNy43MDkgMGMtMy4xNDUgMC02LjkxOSAwLTEwLjA2NC42MjdsLTE4LjI0IDMxLjkyOWM4LjE3Ni01LjAxIDE4LjI0LTcuNTEzIDI4LjMwNC03LjUxMyAzMi43MDcgMCA1OS43NTMgMjYuOTIgNTkuNzUzIDU5LjQ3NXMtMjcuMDQ2IDU5LjQ3NS01OS43NTMgNTkuNDc1LTU5LjEyNS0yNi4yOTQtNTkuNzU0LTU4Ljg0OGwtMTguODY5IDMxLjkyOWMxMi41OCAzMC42NzUgNDMuNCA1MS45NjIgNzcuOTk0IDUxLjk2MiA0Ni41NDUgMCA4NC45MTMtMzguMTkgODQuOTEzLTg0LjUxOEM1MTIuNjIzIDM4LjE5IDQ3NC4yNTMgMCA0MjcuNzA5IDAiLz48cGF0aCBmaWxsPSIjODAyMDUwIiBkPSJtMTcxLjA4MyA4OC4yNzQgMTQuNDY3LTI1LjA0MyAzMi43MDggNTUuNzIgMzcuNzM3LTY0LjQ4NCAzNy43MzggNjQuNDg1TDM1OC41MiA5LjM5QzM2MS42NjUgMy43NTYgMzY3Ljk1NSAwIDM3NC44NzQgMGgxOC4yNGwtOTkuMzggMTY5LjAzNi0zNy43MzctNjQuNDg1LTM3Ljc0IDY0LjQ4NXoiLz48cGF0aCBmaWxsPSIjMjYxMzRkIiBkPSJNMTk4LjEzIDAgOTguNzUyIDE2OS4wMzYgMCAwaDE4LjI0YzYuOTE5IDAgMTMuMjEgMy43NTYgMTYuMzU0IDkuMzlsNjQuMTU3IDExMC4xODdMMTYzLjUzNiA5LjM5QzE2Ni42ODEgMy43NTYgMTcyLjk3IDAgMTc5Ljg5IDB6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE3MCI+PHBhdGggZmlsbD0iI2JmMzA3OCIgZD0iTTQyNy43MDkgMGMtMy4xNDUgMC02LjkxOSAwLTEwLjA2NC42MjdsLTE4LjI0IDMxLjkyOWM4LjE3Ni01LjAxIDE4LjI0LTcuNTEzIDI4LjMwNC03LjUxMyAzMi43MDcgMCA1OS43NTMgMjYuOTIgNTkuNzUzIDU5LjQ3NXMtMjcuMDQ2IDU5LjQ3NS01OS43NTMgNTkuNDc1LTU5LjEyNS0yNi4yOTQtNTkuNzU0LTU4Ljg0OGwtMTguODY5IDMxLjkyOWMxMi41OCAzMC42NzUgNDMuNCA1MS45NjIgNzcuOTk0IDUxLjk2MiA0Ni41NDUgMCA4NC45MTMtMzguMTkgODQuOTEzLTg0LjUxOEM1MTIuNjIzIDM4LjE5IDQ3NC4yNTMgMCA0MjcuNzA5IDAiLz48cGF0aCBmaWxsPSIjYjEyYzZmIiBkPSJtMTcxLjA4MyA4OC4yNzQgMTQuNDY3LTI1LjA0MyAzMi43MDggNTUuNzIgMzcuNzM3LTY0LjQ4NCAzNy43MzggNjQuNDg1TDM1OC41MiA5LjM5QzM2MS42NjUgMy43NTYgMzY3Ljk1NSAwIDM3NC44NzQgMGgxOC4yNGwtOTkuMzggMTY5LjAzNi0zNy43MzctNjQuNDg1LTM3Ljc0IDY0LjQ4NXoiLz48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNMTk4LjEzIDAgOTguNzUyIDE2OS4wMzYgMCAwaDE4LjI0YzYuOTE5IDAgMTMuMjEgMy43NTYgMTYuMzU0IDkuMzlsNjQuMTU3IDExMC4xODdMMTYzLjUzNiA5LjM5QzE2Ni42ODEgMy43NTYgMTcyLjk3IDAgMTc5Ljg5IDB6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE3MCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNDI3LjcwOSAwYy0zLjE0NSAwLTYuOTE5IDAtMTAuMDY0LjYyN2wtMTguMjQgMzEuOTI5YzguMTc2LTUuMDEgMTguMjQtNy41MTMgMjguMzA0LTcuNTEzIDMyLjcwNyAwIDU5Ljc1MyAyNi45MiA1OS43NTMgNTkuNDc1cy0yNy4wNDYgNTkuNDc1LTU5Ljc1MyA1OS40NzUtNTkuMTI1LTI2LjI5NC01OS43NTQtNTguODQ4bC0xOC44NjkgMzEuOTI5YzEyLjU4IDMwLjY3NSA0My40IDUxLjk2MiA3Ny45OTQgNTEuOTYyIDQ2LjU0NSAwIDg0LjkxMy0zOC4xOSA4NC45MTMtODQuNTE4QzUxMi42MjMgMzguMTkgNDc0LjI1MyAwIDQyNy43MDkgME0xNzEuMDgzIDg4LjI3NGwxNC40NjctMjUuMDQzIDMyLjcwOCA1NS43MiAzNy43MzctNjQuNDg0IDM3LjczOCA2NC40ODVMMzU4LjUyIDkuMzlDMzYxLjY2NSAzLjc1NiAzNjcuOTU1IDAgMzc0Ljg3NCAwaDE4LjI0bC05OS4zOCAxNjkuMDM2LTM3LjczNy02NC40ODUtMzcuNzQgNjQuNDg1ek0xOTguMTMgMCA5OC43NTIgMTY5LjAzNiAwIDBoMTguMjRjNi45MTkgMCAxMy4yMSAzLjc1NiAxNi4zNTQgOS4zOWw2NC4xNTcgMTEwLjE4N0wxNjMuNTM2IDkuMzlDMTY2LjY4MSAzLjc1NiAxNzIuOTcgMCAxNzkuODkgMHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type VwoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** VWO, brand colour #BF3078. */
export function VwoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "VWO", style, ...props }: VwoLogoProps) {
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

export default VwoLogo;
