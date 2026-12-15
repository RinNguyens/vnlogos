// Redis logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZjQ0MzgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIyLjcxIDEzLjE1Yy0xLjY2IDIuMDktMy40NSA0LjQ4LTcuMDQgNC40OC0zLjIgMC00LjQtMi44My00LjQ4LTUuMTJhNC4zNSA0LjM1IDAgMCAwIDQuMjIgMi42M2M0LjExLS4xNCA2Ljk0LTMuODUgNi45NC03LjI0IDAtNC4wNS0zLjAzLTYuOTctOC4yNy02Ljk3LTMuNzUgMC04LjQgMS40Mi0xMS40NiAzLjY4LS4wMyAyLjMzIDEuMjYgNS4zNSAxLjczIDUuMDJDNyA3LjczIDkuMSA2LjUgMTEuMTMgNS44OCA4LjEyIDkuMjQuOSAxNy4wNSAwIDE4LjQzYy4xIDEuMjYgMS42NiA0LjY0IDIuNDIgNC42NHEuMzQgMCAuNjctLjM2YTEwMSAxMDEgMCAwIDAgNS41NC02Ljc3Yy4yMiAzLjEgMS43NSA2LjkgNi4wMSA2LjkgMy44MiAwIDcuNi0yLjc1IDkuMzMtOC45Ni4yLS43Ny0uNzMtMS4zNi0xLjI2LS43M20tNC4zNS01LjAyYzAgMS45Ni0xLjkyIDIuOTItMy42OCAyLjkyYTQuNSA0LjUgMCAwIDEtMi4yNC0uNTZjMS4wNS0xLjYgMi4xLTMuMjMgMy4yMS00Ljk4IDEuOTcuMzQgMi43MSAxLjQzIDIuNzEgMi42MiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuNzEgMTMuMTVjLTEuNjYgMi4wOS0zLjQ1IDQuNDgtNy4wNCA0LjQ4LTMuMiAwLTQuNC0yLjgzLTQuNDgtNS4xMmE0LjM1IDQuMzUgMCAwIDAgNC4yMiAyLjYzYzQuMTEtLjE0IDYuOTQtMy44NSA2Ljk0LTcuMjQgMC00LjA1LTMuMDMtNi45Ny04LjI3LTYuOTctMy43NSAwLTguNCAxLjQyLTExLjQ2IDMuNjgtLjAzIDIuMzMgMS4yNiA1LjM1IDEuNzMgNS4wMkM3IDcuNzMgOS4xIDYuNSAxMS4xMyA1Ljg4IDguMTIgOS4yNC45IDE3LjA1IDAgMTguNDNjLjEgMS4yNiAxLjY2IDQuNjQgMi40MiA0LjY0cS4zNCAwIC42Ny0uMzZhMTAxIDEwMSAwIDAgMCA1LjU0LTYuNzdjLjIyIDMuMSAxLjc1IDYuOSA2LjAxIDYuOSAzLjgyIDAgNy42LTIuNzUgOS4zMy04Ljk2LjItLjc3LS43My0xLjM2LTEuMjYtLjczbS00LjM1LTUuMDJjMCAxLjk2LTEuOTIgMi45Mi0zLjY4IDIuOTJhNC41IDQuNSAwIDAgMS0yLjI0LS41NmMxLjA1LTEuNiAyLjEtMy4yMyAzLjIxLTQuOTggMS45Ny4zNCAyLjcxIDEuNDMgMi43MSAyLjYyIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type RedisLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Redis, brand colour #FF4438. */
export function RedisLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Redis", style, ...props }: RedisLogoProps) {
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

export default RedisLogo;
