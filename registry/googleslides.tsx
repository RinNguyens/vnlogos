// Google Slides logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmYmJjMDQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE2LjA5IDE1LjI3M0g3Ljkxdi00LjYzN2g4LjE4em0xLjcyOC04LjUyM2gyLjkxdjE1LjYxNGMwIC45MDQtLjczMyAxLjYzNi0xLjYzNyAxLjYzNkg0LjkwOWExLjYzNiAxLjYzNiAwIDAgMS0xLjYzNi0xLjYzNlYxLjYzNkMzLjI3My43MzIgNC4wMDUgMCA0LjkwOSAwaDkuMDY4djYuNzV6bS0uMzYzIDIuNTIzSDYuNTQ1djcuMzYzaDEwLjkxem0tMi43MjgtNS45NzlWNmg2LjAwMWwtNi02djMuMjk0eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuMDkgMTUuMjczSDcuOTF2LTQuNjM3aDguMTh6bTEuNzI4LTguNTIzaDIuOTF2MTUuNjE0YzAgLjkwNC0uNzMzIDEuNjM2LTEuNjM3IDEuNjM2SDQuOTA5YTEuNjM2IDEuNjM2IDAgMCAxLTEuNjM2LTEuNjM2VjEuNjM2QzMuMjczLjczMiA0LjAwNSAwIDQuOTA5IDBoOS4wNjh2Ni43NXptLS4zNjMgMi41MjNINi41NDV2Ny4zNjNoMTAuOTF6bS0yLjcyOC01Ljk3OVY2aDYuMDAxbC02LTZ2My4yOTR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GoogleslidesLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Slides, brand colour #FBBC04. */
export function GoogleslidesLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Slides", style, ...props }: GoogleslidesLogoProps) {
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

export default GoogleslidesLogo;
