// Adobe Animate logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MiA0MCI+PHRpdGxlPkFkb2JlIEFuaW1hdGU8L3RpdGxlPjxnIGNsaXAtcGF0aD0idXJsKCNhZG9iZS1hbmltYXRlLWEpIj48ZyBjbGlwLXBhdGg9InVybCgjYWRvYmUtYW5pbWF0ZS1iKSI+PHBhdGggZmlsbD0iIzAwMDA1YiIgZD0iTTAgNy40QTcuNCA3LjQgMCAwIDEgNy40IDBoMjYuNjdhNy40IDcuNCAwIDAgMSA3LjQxIDcuNHYyNS4yYTcuNCA3LjQgMCAwIDEtNy40IDcuNEg3LjRBNy40IDcuNCAwIDAgMSAwIDMyLjZ6Ii8+PHBhdGggZmlsbD0iIzk5ZiIgZD0iTTE1LjkgMjMuOTNIOS42N2wtMS4zIDRxLS4wOC4yMy0uMzIuMjJINC45Yy0uMiAwLS4yNC0uMDgtLjItLjI3bDUuNDItMTUuNjFjLjEtLjI3LjIyLS42LjI0LTEuNjNxLjAxLS4xOS4yLS4xOGg0LjNxLjE4LS4wMi4yMS4xM2w2LjE3IDE3LjMxYy4wNS4xNy4wMy4yNS0uMTYuMjVoLTMuNTJxLS4yIDAtLjMtLjE2em0tNS4yNy0zLjM2aDQuMjVjLS41MS0xLjc4LTEuNi01LjA2LTIuMTQtN2gtLjAyYTExMiAxMTIgMCAwIDEtMi4wOSA3bTEyLjYyIDcuMzNWMTcuODdjMC0uOTItLjA2LTIuMzMtLjExLTIuOTIgMC0uMTcuMDItLjIyLjE5LS4yMmgyLjg0cS4zLS4wMi4zOC4yMi4xNC4zMi4yMS44NmE2IDYgMCAwIDEgMy44Mi0xLjM1YzIuMDggMCA0LjU3IDEuMDggNC41NyA1LjQxdjguMDNjMCAuMi0uMDguMjUtLjI0LjI1aC0zLjI4cS0uMjUuMDItLjI3LS4yNXYtNy42OHEuMDEtMi41LTIuMDgtMi41MWMtLjkyIDAtMS43LjMyLTIuMjcuODZ2OS4zNnEtLjAxLjIzLS4yMi4yMmgtMy4zcS0uMjQuMDItLjI0LS4yNSIvPjwvZz48L2c+PGRlZnM+PGNsaXBQYXRoIGlkPSJhZG9iZS1hbmltYXRlLWEiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoNDEuNDh2NDBIMHoiLz48L2NsaXBQYXRoPjxjbGlwUGF0aCBpZD0iYWRvYmUtYW5pbWF0ZS1iIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDQxLjQ4djQwSDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PC9zdmc+Cg==";

export type AdobeAnimateLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Adobe Animate, brand colour #9999FF. */
export function AdobeAnimateLogo({ size = 48, alt = "Adobe Animate", style, ...props }: AdobeAnimateLogoProps) {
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

export default AdobeAnimateLogo;
