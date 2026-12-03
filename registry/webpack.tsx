// webpack logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTEyOCAuMDQ4IDEyOCA3Mi40MDVWMjE3LjMxbC0xMjggNzIuNDA1TDAgMjE3LjMxVjcyLjQ1M3oiLz48cGF0aCBmaWxsPSIjOGVkNmZiIiBkPSJtMjMzLjE1MyAyMTIuMjg3LTEwMC45MDIgNTcuMTRWMjI0Ljk5bDYyLjg4OS0zNC42MzJ6bTYuOTA3LTYuMjMxVjg2LjY1NGwtMzYuOTAyIDIxLjN2NzYuOHptLTIxNy42IDYuMjMgMTAwLjkwMyA1Ny4wOTR2LTQ0LjQzOGwtNjIuODg5LTM0LjU4NHptLTYuOTA3LTYuMjNWODYuNjU0bDM2LjkwMyAyMS4zdjc2Ljh6bTQuMy0xMjcuMTMgMTAzLjUxLTU4LjU0M3Y0Mi45OUw1Ny4wNDUgOTkuODRsLS41MzIuMjl6bTIxNS44NiAwTDEzMi4yNTEgMjAuMzgydjQyLjk5bDY2LjI3IDM2LjUxNS41MzEuMjl6Ii8+PHBhdGggZmlsbD0iIzFjNzhjMCIgZD0ibTEyMy4zNjMgMjE0Ljg0Ny02Mi4wMi0zNC4xNXYtNjcuNTc0bDYyLjAyIDM1Ljc5MnptOC44ODggMCA2Mi4wMi0zNC4xMDF2LTY3LjYyM2wtNjIuMDIgMzUuNzkyek02NS40OTcgMTA1LjI5OGw2Mi4zMS0zNC4yNDYgNjIuMjYgMzQuMjQ2LTYyLjI2IDM1LjkzN3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjkwIj48ZGVmcz48bWFzayBpZD0id2VicGFjay1tb25vLWN1dCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMCIgeT0iMCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyOTAiPjxnIGZpbGw9IiMwMDAiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0xMjggLjA0OCAxMjggNzIuNDA1VjIxNy4zMWwtMTI4IDcyLjQwNUwwIDIxNy4zMVY3Mi40NTN6Ii8+PHBhdGggZmlsbD0iIzAwMCIgZD0ibTIzMy4xNTMgMjEyLjI4Ny0xMDAuOTAyIDU3LjE0VjIyNC45OWw2Mi44ODktMzQuNjMyem02LjkwNy02LjIzMVY4Ni42NTRsLTM2LjkwMiAyMS4zdjc2Ljh6bS0yMTcuNiA2LjIzIDEwMC45MDMgNTcuMDk0di00NC40MzhsLTYyLjg4OS0zNC41ODR6bS02LjkwNy02LjIzVjg2LjY1NGwzNi45MDMgMjEuM3Y3Ni44em00LjMtMTI3LjEzIDEwMy41MS01OC41NDN2NDIuOTlMNTcuMDQ1IDk5Ljg0bC0uNTMyLjI5em0yMTUuODYgMEwxMzIuMjUxIDIwLjM4MnY0Mi45OWw2Ni4yNyAzNi41MTUuNTMxLjI5eiIvPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Im0xMjMuMzYzIDIxNC44NDctNjIuMDItMzQuMTV2LTY3LjU3NGw2Mi4wMiAzNS43OTJ6bTguODg4IDAgNjIuMDItMzQuMTAxdi02Ny42MjNsLTYyLjAyIDM1Ljc5MnpNNjUuNDk3IDEwNS4yOThsNjIuMzEtMzQuMjQ2IDYyLjI2IDM0LjI0Ni02Mi4yNiAzNS45Mzd6Ii8+PC9nPjwvbWFzaz48L2RlZnM+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyOTAiIGZpbGw9ImN1cnJlbnRDb2xvciIgbWFzaz0idXJsKCN3ZWJwYWNrLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type WebpackLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** webpack, brand colour #8ED6FB. */
export function WebpackLogo({ size = 48, variant = "icon", color = "currentColor", alt = "webpack", style, ...props }: WebpackLogoProps) {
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

export default WebpackLogo;
