// Flutter logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NCI+PHRpdGxlPkZsdXR0ZXI8L3RpdGxlPjxkZWZzPjxyYWRpYWxHcmFkaWVudCBpZD0iZmx1dHRlci1iIiBjeD0iMi44MTQlIiBjeT0iNi44MTglIiByPSIxNTEuNDc1JSIgZng9IjIuODE0JSIgZnk9IjYuODE4JSIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCgxIDAgMCAuODA3NyAwIC4wMTMpIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmZmIiBzdG9wLW9wYWNpdHk9Ii4xIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZmZmIiBzdG9wLW9wYWNpdHk9IjAiLz48L3JhZGlhbEdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iZmx1dHRlci1hIiB4MT0iMTkuNjU3JSIgeDI9IjY5Ljg3NCUiIHkxPSI4MS40OTMlIiB5Mj0iNDcuNjQzJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzFhMjM3ZSIgc3RvcC1vcGFjaXR5PSIuNCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzFhMjM3ZSIgc3RvcC1vcGFjaXR5PSIwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0iIzU0YzVmOCIgZD0iTTIyOC44NjQgMTMwLjc5aC04Ny4xODdsLTc2LjI3OCA3Ni4yOTUgNDMuNTg1IDQzLjU4NHpNNDMuNjAzIDE4NS4yODQgMCAxNDEuNjggMTQxLjY4MSAwaDg3LjE4N3oiLz48cGF0aCBmaWxsPSIjMDE1NzliIiBkPSJtMTA4Ljk4OCAyNTAuNjcgMzIuNjkzIDMyLjY5M2g4Ny4xODdsLTc2LjI5NS03Ni4yNzd6Ii8+PHBhdGggZmlsbD0idXJsKCNmbHV0dGVyLWEpIiBkPSJtMTA4Ljk4OCAyNTAuNjcgNjQuNjU4LTIyLjM4My0yMS4wNzMtMjEuMjAxeiIvPjxwYXRoIGZpbGw9IiMyOWI2ZjYiIGQ9Im0xMDguOTgyIDE2My40NzgtNDMuNTg2IDQzLjU4NSA0My41ODYgNDMuNTg2IDQzLjU4NS00My41ODZ6Ii8+PHBhdGggZmlsbD0idXJsKCNmbHV0dGVyLWIpIiBkPSJtMjI4Ljg2OCAxMzAuNzktNzYuMjc3IDc2LjI3NyA3Ni4yNzcgNzYuMjk2aC04Ny4xODdsLTMyLjY5My0zMi42OTMtNDMuNjAyLTQzLjYwMyA3Ni4yOTUtNzYuMjc4ek0xNDEuNjgxIDAgMCAxNDEuNjgxbDQzLjYwMyA0My42MDNMMjI4Ljg2OCAweiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NCI+PHRpdGxlPkZsdXR0ZXI8L3RpdGxlPjxkZWZzPjxyYWRpYWxHcmFkaWVudCBpZD0iZmx1dHRlci1iIiBjeD0iMi44MTQlIiBjeT0iNi44MTglIiByPSIxNTEuNDc1JSIgZng9IjIuODE0JSIgZnk9IjYuODE4JSIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCgxIDAgMCAuODA3NyAwIC4wMTMpIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmZmIiBzdG9wLW9wYWNpdHk9Ii4xIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZmZmIiBzdG9wLW9wYWNpdHk9IjAiLz48L3JhZGlhbEdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iZmx1dHRlci1hIiB4MT0iMTkuNjU3JSIgeDI9IjY5Ljg3NCUiIHkxPSI4MS40OTMlIiB5Mj0iNDcuNjQzJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzQ4NTVkOSIgc3RvcC1vcGFjaXR5PSIuNCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzQ4NTVkOSIgc3RvcC1vcGFjaXR5PSIwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0iIzU0YzVmOCIgZD0iTTIyOC44NjQgMTMwLjc5aC04Ny4xODdsLTc2LjI3OCA3Ni4yOTUgNDMuNTg1IDQzLjU4NHpNNDMuNjAzIDE4NS4yODQgMCAxNDEuNjggMTQxLjY4MSAwaDg3LjE4N3oiLz48cGF0aCBmaWxsPSIjMDE2MGFhIiBkPSJtMTA4Ljk4OCAyNTAuNjcgMzIuNjkzIDMyLjY5M2g4Ny4xODdsLTc2LjI5NS03Ni4yNzd6Ii8+PHBhdGggZmlsbD0idXJsKCNmbHV0dGVyLWEpIiBkPSJtMTA4Ljk4OCAyNTAuNjcgNjQuNjU4LTIyLjM4My0yMS4wNzMtMjEuMjAxeiIvPjxwYXRoIGZpbGw9IiMyOWI2ZjYiIGQ9Im0xMDguOTgyIDE2My40NzgtNDMuNTg2IDQzLjU4NSA0My41ODYgNDMuNTg2IDQzLjU4NS00My41ODZ6Ii8+PHBhdGggZmlsbD0idXJsKCNmbHV0dGVyLWIpIiBkPSJtMjI4Ljg2OCAxMzAuNzktNzYuMjc3IDc2LjI3NyA3Ni4yNzcgNzYuMjk2aC04Ny4xODdsLTMyLjY5My0zMi42OTMtNDMuNjAyLTQzLjYwMyA3Ni4yOTUtNzYuMjc4ek0xNDEuNjgxIDAgMCAxNDEuNjgxbDQzLjYwMyA0My42MDNMMjI4Ljg2OCAweiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTQuMzE0IDAgMi4zIDEyIDYgMTUuNyAyMS42ODQuMDEzaC03LjM1N3ptLjAxNCAxMS4wNzJMNy44NTcgMTcuNTNsNi40NyA2LjQ3SDIxLjdsLTYuNDYtNi40NjggNi40Ni02LjQ2aC03LjM3eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type FlutterLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Flutter, brand colour #02569B. */
export function FlutterLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Flutter", style, ...props }: FlutterLogoProps) {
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

export default FlutterLogo;
