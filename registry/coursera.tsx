// Coursera logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDU2ZDIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjM3IDIzLjk4Yy00LjE4LS4yMS04LTIuNjMtOS45NS02LjM1YTExLjkgMTEuOSAwIDAgMSAuNzMtMTIuNDUgMTEuOTggMTEuOTggMCAwIDEgMjEuNSAzLjk3IDExLjkgMTEuOSAwIDAgMS0zLjk0IDEyLjAzIDEyIDEyIDAgMCAxLTguMzQgMi44bTcuNy04LjA1LTMuMTYtMS44OWE0IDQgMCAwIDEtNC41NyAxLjY3Yy0yLjAzLS42NC0zLjQtMy0yLjQ5LTUuMTRhNCA0IDAgMCAxIDQuMzYtMi40NiA0LjIgNC4yIDAgMCAxIDIuNjIgMS42N2MxLjA4LS42NCAyLjEzLTEuMjIgMy4xNy0xLjg2YTcuOCA3LjggMCAwIDAtOS42NS0yLjc1IDcuNSA3LjUgMCAwIDAtNC40IDcuOTIgNy42IDcuNiAwIDAgMCA3LjczIDYuNCA3LjcgNy43IDAgMCAwIDYuNC0zLjU2Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuMzcgMjMuOThjLTQuMTgtLjIxLTgtMi42My05Ljk1LTYuMzVhMTEuOSAxMS45IDAgMCAxIC43My0xMi40NSAxMS45OCAxMS45OCAwIDAgMSAyMS41IDMuOTcgMTEuOSAxMS45IDAgMCAxLTMuOTQgMTIuMDMgMTIgMTIgMCAwIDEtOC4zNCAyLjhtNy43LTguMDUtMy4xNi0xLjg5YTQgNCAwIDAgMS00LjU3IDEuNjdjLTIuMDMtLjY0LTMuNC0zLTIuNDktNS4xNGE0IDQgMCAwIDEgNC4zNi0yLjQ2IDQuMiA0LjIgMCAwIDEgMi42MiAxLjY3YzEuMDgtLjY0IDIuMTMtMS4yMiAzLjE3LTEuODZhNy44IDcuOCAwIDAgMC05LjY1LTIuNzUgNy41IDcuNSAwIDAgMC00LjQgNy45MiA3LjYgNy42IDAgMCAwIDcuNzMgNi40IDcuNyA3LjcgMCAwIDAgNi40LTMuNTYiLz48L3N2Zz4K\") center / contain no-repeat";

export type CourseraLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Coursera, brand colour #0056D2. */
export function CourseraLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Coursera", style, ...props }: CourseraLogoProps) {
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

export default CourseraLogo;
