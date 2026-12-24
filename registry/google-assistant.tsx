// Google Assistant logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0xMC4zNyAxLjE1IDUzMi43NSA1MDkuNzEiPjx0aXRsZT5Hb29nbGUgQXNzaXN0YW50PC90aXRsZT48Y2lyY2xlIGN4PSIxNTYuMjciIGN5PSIxNjcuNzEiIHI9IjE1Ni4yNyIgZmlsbD0iIzQyODVmNCIvPjxwYXRoIGZpbGw9IiMzNGE4NTMiIGQ9Ik01MTIgMTgyLjk1YTMxLjc2IDMxLjc2IDAgMSAxLTYzLjUzIDAgMzEuNzYgMzEuNzYgMCAwIDEgNjMuNTMgMCIvPjxwYXRoIGZpbGw9IiNlYTQzMzUiIGQ9Ik00NTQuODMgMjYwLjQ1YTYzLjUyIDYzLjUyIDAgMSAxLTEyNy4wNCAwIDYzLjUyIDYzLjUyIDAgMCAxIDEyNy4wNCAwIi8+PHBhdGggZmlsbD0iI2ZiYmMwNSIgZD0iTTQ2Ny41MyA0MjQuMzRhNzYuMiA3Ni4yIDAgMCAxLTc2LjIyIDc2LjIyIDc2LjIyIDc2LjIyIDAgMSAxIDAtMTUyLjQ1IDc2LjIzIDc2LjIzIDAgMCAxIDc2LjIyIDc2LjIzIi8+PC9zdmc+Cg==";

export type GoogleAssistantLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Google Assistant, brand colour #4285F4. */
export function GoogleAssistantLogo({ size = 48, alt = "Google Assistant", style, ...props }: GoogleAssistantLogoProps) {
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

export default GoogleAssistantLogo;
