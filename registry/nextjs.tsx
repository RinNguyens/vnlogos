// Next.js logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCIgdmlld0JveD0iMCAwIDI1NiAyNTYiPjx0aXRsZT5OZXh0LmpzPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im5leHRqcy1jIiB4MT0iNTUuNjMzJSIgeDI9IjgzLjIyOCUiIHkxPSI1Ni4zODUlIiB5Mj0iOTYuMDglIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmZmIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZmZmIiBzdG9wLW9wYWNpdHk9IjAiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0ibmV4dGpzLWQiIHgxPSI1MCUiIHgyPSI0OS45NTMlIiB5MT0iMCUiIHkyPSI3My40MzglIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmZmIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZmZmIiBzdG9wLW9wYWNpdHk9IjAiLz48L2xpbmVhckdyYWRpZW50PjxjaXJjbGUgaWQ9Im5leHRqcy1hIiBjeD0iMTI4IiBjeT0iMTI4IiByPSIxMjgiLz48L2RlZnM+PG1hc2sgaWQ9Im5leHRqcy1iIiBmaWxsPSIjZmZmIj48dXNlIHhsaW5rOmhyZWY9IiNuZXh0anMtYSIvPjwvbWFzaz48ZyBtYXNrPSJ1cmwoI25leHRqcy1iKSI+PGNpcmNsZSBjeD0iMTI4IiBjeT0iMTI4IiByPSIxMjgiLz48cGF0aCBmaWxsPSJ1cmwoI25leHRqcy1jKSIgZD0iTTIxMi42MzQgMjI0LjAyOCA5OC4zMzUgNzYuOEg3Ni44djEwMi4zNTdoMTcuMjI4Vjk4LjY4TDE5OS4xMSAyMzQuNDQ2YTEyOCAxMjggMCAwIDAgMTMuNTI0LTEwLjQxOCIvPjxwYXRoIGZpbGw9InVybCgjbmV4dGpzLWQpIiBkPSJNMTYzLjU1NiA3Ni44aDE3LjA2N3YxMDIuNGgtMTcuMDY3eiIvPjwvZz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCIgdmlld0JveD0iMCAwIDI1NiAyNTYiPjx0aXRsZT5OZXh0LmpzPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im5leHRqcy1jIiB4MT0iNTUuNjMzJSIgeDI9IjgzLjIyOCUiIHkxPSI1Ni4zODUlIiB5Mj0iOTYuMDglIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMGEwYTBhIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGEwYTBhIiBzdG9wLW9wYWNpdHk9IjAiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0ibmV4dGpzLWQiIHgxPSI1MCUiIHgyPSI0OS45NTMlIiB5MT0iMCUiIHkyPSI3My40MzglIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMGEwYTBhIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGEwYTBhIiBzdG9wLW9wYWNpdHk9IjAiLz48L2xpbmVhckdyYWRpZW50PjxjaXJjbGUgaWQ9Im5leHRqcy1hIiBjeD0iMTI4IiBjeT0iMTI4IiByPSIxMjgiLz48L2RlZnM+PG1hc2sgaWQ9Im5leHRqcy1iIiBmaWxsPSIjZmZmIj48dXNlIHhsaW5rOmhyZWY9IiNuZXh0anMtYSIvPjwvbWFzaz48ZyBtYXNrPSJ1cmwoI25leHRqcy1iKSI+PGNpcmNsZSBjeD0iMTI4IiBjeT0iMTI4IiByPSIxMjgiLz48cGF0aCBmaWxsPSJ1cmwoI25leHRqcy1jKSIgZD0iTTIxMi42MzQgMjI0LjAyOCA5OC4zMzUgNzYuOEg3Ni44djEwMi4zNTdoMTcuMjI4Vjk4LjY4TDE5OS4xMSAyMzQuNDQ2YTEyOCAxMjggMCAwIDAgMTMuNTI0LTEwLjQxOCIvPjxwYXRoIGZpbGw9InVybCgjbmV4dGpzLWQpIiBkPSJNMTYzLjU1NiA3Ni44aDE3LjA2N3YxMDIuNGgtMTcuMDY3eiIvPjwvZz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguNjY1IDIxLjk3OEExMS45NCAxMS45NCAwIDAgMSAxMiAyNEM1LjM3NyAyNCAwIDE4LjYyMyAwIDEyUzUuMzc3IDAgMTIgMHMxMiA1LjM3NyAxMiAxMmMwIDMuNTgzLTEuNTc0IDYuODAxLTQuMDY3IDkuMDAxTDkuMjE5IDcuMkg3LjJ2OS41OTZoMS42MTVWOS4yNTF6bS0zLjMzMi04LjUzMyAxLjYgMi4wNjFWNy4yaC0xLjZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type NextjsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Next.js, brand colour #000000. */
export function NextjsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Next.js", style, ...props }: NextjsLogoProps) {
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

export default NextjsLogo;
