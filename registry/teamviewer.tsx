// TeamViewer logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0yLjQ1IC0yLjY1IDExNi4wMSAxMTYuNjMiPjx0aXRsZT5UZWFtVmlld2VyPC90aXRsZT48cGF0aCBmaWxsPSIjMDUwYTUyIiBkPSJNOTQuODYgMEgxNi40OEM3LjM4IDAgMCA3LjM4IDAgMTYuNDh2NzguMzhjMCA5LjEgNy4zOCAxNi40OCAxNi40OCAxNi40OGg3OC4zOGM5LjEgMCAxNi40OC03LjM4IDE2LjQ4LTE2LjQ4VjE2LjQ4YzAtOS4xLTcuMzgtMTYuNDgtMTYuNDgtMTYuNDhNNTUuNjcgMTAwLjQyYTQ0Ljc2IDQ0Ljc2IDAgMSAxIDAtODkuNTQgNDQuNzYgNDQuNzYgMCAwIDEgMCA4OS41NVoiLz48cGF0aCBmaWxsPSIjMDUwYTUyIiBkPSJNOTMuNTcgNTUuNjYgNjQuNjkgMzkuODhsMy4xOCA5Ljk1aC0yNC40bDMuMTctOS45NS0yOC44OCAxNS43OSAyOC44OCAxNS43OS0zLjE3LTkuOTZoMjQuNGwtMy4xOCA5Ljk2eiIvPjwvc3ZnPgo=";

export type TeamviewerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** TeamViewer, brand colour #050A52. */
export function TeamviewerLogo({ size = 48, alt = "TeamViewer", style, ...props }: TeamviewerLogoProps) {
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

export default TeamviewerLogo;
