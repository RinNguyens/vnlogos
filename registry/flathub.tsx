// Flathub logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDAwMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTYuMDY4IDBhNiA2IDAgMCAwLTYgNiA2IDYgMCAwIDAgNiA2IDYgNiAwIDAgMCA1Ljk5OC02IDYgNiAwIDAgMC01Ljk5OC02Wm05LjE1LjA4YTEuNjU2IDEuNjU2IDAgMCAwLTEuNjU0IDEuNjU2djguMTVhMS42NTYgMS42NTYgMCAwIDAgMi40ODMgMS40MzRsNy4wNTgtNC4wNzRhMS42NTYgMS42NTYgMCAwIDAgMC0yLjg2OWwtMS4wNDQtLjYwNC02LjAxNC0zLjQ3YTEuNjU2IDEuNjU2IDAgMCAwLS44MjgtLjIyM1ptMy41NzUgMTMuMTM1YS44MTUuODE1IDAgMCAwLS44MTYuODE4djIuNDUzaC0yLjQ1NGEuODE3LjgxNyAwIDEgMCAwIDEuNjM1aDIuNDU0djIuNDUzYS44MTcuODE3IDAgMSAwIDEuNjM1IDB2LTIuNDUzaDIuNDUyYS44MTcuODE3IDAgMSAwIDAtMS42MzVoLTIuNDUzdi0yLjQ1M2EuODE3LjgxNyAwIDAgMC0uODE4LS44MTh6TTIuODY1IDEzLjVhMi43OTQgMi43OTQgMCAwIDAtMi43OTkgMi44djQuOWMwIDEuNTUgMS4yNDggMi44IDIuOCAyLjhoNC45YzEuNTUgMCAyLjgtMS4yNSAyLjgtMi44di00LjljMC0xLjU1LTEuMjUtMi44LTIuOC0yLjhaIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTYuMDY4IDBhNiA2IDAgMCAwLTYgNiA2IDYgMCAwIDAgNiA2IDYgNiAwIDAgMCA1Ljk5OC02IDYgNiAwIDAgMC01Ljk5OC02Wm05LjE1LjA4YTEuNjU2IDEuNjU2IDAgMCAwLTEuNjU0IDEuNjU2djguMTVhMS42NTYgMS42NTYgMCAwIDAgMi40ODMgMS40MzRsNy4wNTgtNC4wNzRhMS42NTYgMS42NTYgMCAwIDAgMC0yLjg2OWwtMS4wNDQtLjYwNC02LjAxNC0zLjQ3YTEuNjU2IDEuNjU2IDAgMCAwLS44MjgtLjIyM1ptMy41NzUgMTMuMTM1YS44MTUuODE1IDAgMCAwLS44MTYuODE4djIuNDUzaC0yLjQ1NGEuODE3LjgxNyAwIDEgMCAwIDEuNjM1aDIuNDU0djIuNDUzYS44MTcuODE3IDAgMSAwIDEuNjM1IDB2LTIuNDUzaDIuNDUyYS44MTcuODE3IDAgMSAwIDAtMS42MzVoLTIuNDUzdi0yLjQ1M2EuODE3LjgxNyAwIDAgMC0uODE4LS44MTh6TTIuODY1IDEzLjVhMi43OTQgMi43OTQgMCAwIDAtMi43OTkgMi44djQuOWMwIDEuNTUgMS4yNDggMi44IDIuOCAyLjhoNC45YzEuNTUgMCAyLjgtMS4yNSAyLjgtMi44di00LjljMC0xLjU1LTEuMjUtMi44LTIuOC0yLjhaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNi4wNjggMGE2IDYgMCAwIDAtNiA2IDYgNiAwIDAgMCA2IDYgNiA2IDAgMCAwIDUuOTk4LTYgNiA2IDAgMCAwLTUuOTk4LTZabTkuMTUuMDhhMS42NTYgMS42NTYgMCAwIDAtMS42NTQgMS42NTZ2OC4xNWExLjY1NiAxLjY1NiAwIDAgMCAyLjQ4MyAxLjQzNGw3LjA1OC00LjA3NGExLjY1NiAxLjY1NiAwIDAgMCAwLTIuODY5bC0xLjA0NC0uNjA0LTYuMDE0LTMuNDdhMS42NTYgMS42NTYgMCAwIDAtLjgyOC0uMjIzWm0zLjU3NSAxMy4xMzVhLjgxNS44MTUgMCAwIDAtLjgxNi44MTh2Mi40NTNoLTIuNDU0YS44MTcuODE3IDAgMSAwIDAgMS42MzVoMi40NTR2Mi40NTNhLjgxNy44MTcgMCAxIDAgMS42MzUgMHYtMi40NTNoMi40NTJhLjgxNy44MTcgMCAxIDAgMC0xLjYzNWgtMi40NTN2LTIuNDUzYS44MTcuODE3IDAgMCAwLS44MTgtLjgxOHpNMi44NjUgMTMuNWEyLjc5NCAyLjc5NCAwIDAgMC0yLjc5OSAyLjh2NC45YzAgMS41NSAxLjI0OCAyLjggMi44IDIuOGg0LjljMS41NSAwIDIuOC0xLjI1IDIuOC0yLjh2LTQuOWMwLTEuNTUtMS4yNS0yLjgtMi44LTIuOFoiLz48L3N2Zz4K\") center / contain no-repeat";

export type FlathubLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Flathub, brand colour #000000. */
export function FlathubLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Flathub", style, ...props }: FlathubLogoProps) {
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

export default FlathubLogo;
