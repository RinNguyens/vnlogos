// Storybook logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCIgdmlld0JveD0iMCAwIDI1NiAzMTkiPjxkZWZzPjxwYXRoIGlkPSJzdG9yeWJvb2stYSIgZD0iTTkuOSAyOTMuMyAwIDMwLjZBMTYgMTYgMCAwIDEgMTUgMTRMMjM4LjUgMGExNiAxNiAwIDAgMSAxNyAxNXYyODcuM2ExNiAxNiAwIDAgMS0xNiAxNmgtLjdMMjUgMzA4LjdhMTYgMTYgMCAwIDEtMTUtMTUuNCIvPjwvZGVmcz48bWFzayBpZD0ic3Rvcnlib29rLWIiIGZpbGw9IiNmZmYiPjx1c2UgeGxpbms6aHJlZj0iI3N0b3J5Ym9vay1hIi8+PC9tYXNrPjx1c2UgeGxpbms6aHJlZj0iI3N0b3J5Ym9vay1hIiBmaWxsPSIjZmY0Nzg1Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTE4OC43IDM5LjEgMS41LTM2LjdMMjIwLjkgMGwxLjMgMzcuOWEyLjQgMi40IDAgMCAxLTMuOSAybC0xMS44LTkuNC0xNCAxMC42YTIuNCAyLjQgMCAwIDEtMy44LTJNMTQ5LjQgMTIwYzAgNi4yIDQyIDMuMiA0Ny42LTEuMiAwLTQyLjQtMjIuOC02NC42LTY0LjQtNjQuNnMtNjUgMjIuNi02NSA1Ni41YzAgNTkuMiA3OS43IDYwLjMgNzkuNyA5Mi41IDAgOS00LjQgMTQuNS0xNC4xIDE0LjUtMTIuNyAwLTE3LjgtNi41LTE3LjItMjguNiAwLTQuOC00OC40LTYuMy01MCAwLTMuNyA1My41IDI5LjYgNjguOSA2Ny44IDY4LjkgMzYuOSAwIDY1LjgtMTkuNyA2NS44LTU1LjMgMC02My40LTgxLTYxLjctODEtOTMuMSAwLTEyLjcgOS41LTE0LjQgMTUuMi0xNC40IDUuOSAwIDE2LjUgMSAxNS42IDI0LjgiIG1hc2s9InVybCgjc3Rvcnlib29rLWIpIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBmaWxsPSIjZmZmIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCIgdmlld0JveD0iMCAwIDI1NiAzMTkiPjxkZWZzPjxwYXRoIGlkPSJzdG9yeWJvb2stYSIgZD0iTTkuOSAyOTMuMyAwIDMwLjZBMTYgMTYgMCAwIDEgMTUgMTRMMjM4LjUgMGExNiAxNiAwIDAgMSAxNyAxNXYyODcuM2ExNiAxNiAwIDAgMS0xNiAxNmgtLjdMMjUgMzA4LjdhMTYgMTYgMCAwIDEtMTUtMTUuNCIvPjwvZGVmcz48bWFzayBpZD0ic3Rvcnlib29rLWIiIGZpbGw9IiNmZmYiPjx1c2UgeGxpbms6aHJlZj0iI3N0b3J5Ym9vay1hIi8+PC9tYXNrPjx1c2UgeGxpbms6aHJlZj0iI3N0b3J5Ym9vay1hIiBmaWxsPSIjZmY0Nzg1Ii8+PHBhdGggZmlsbD0iIzBhMGEwYSIgZD0ibTE4OC43IDM5LjEgMS41LTM2LjdMMjIwLjkgMGwxLjMgMzcuOWEyLjQgMi40IDAgMCAxLTMuOSAybC0xMS44LTkuNC0xNCAxMC42YTIuNCAyLjQgMCAwIDEtMy44LTJNMTQ5LjQgMTIwYzAgNi4yIDQyIDMuMiA0Ny42LTEuMiAwLTQyLjQtMjIuOC02NC42LTY0LjQtNjQuNnMtNjUgMjIuNi02NSA1Ni41YzAgNTkuMiA3OS43IDYwLjMgNzkuNyA5Mi41IDAgOS00LjQgMTQuNS0xNC4xIDE0LjUtMTIuNyAwLTE3LjgtNi41LTE3LjItMjguNiAwLTQuOC00OC40LTYuMy01MCAwLTMuNyA1My41IDI5LjYgNjguOSA2Ny44IDY4LjkgMzYuOSAwIDY1LjgtMTkuNyA2NS44LTU1LjMgMC02My40LTgxLTYxLjctODEtOTMuMSAwLTEyLjcgOS41LTE0LjQgMTUuMi0xNC40IDUuOSAwIDE2LjUgMSAxNS42IDI0LjgiIG1hc2s9InVybCgjc3Rvcnlib29rLWIpIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgMjU2IDMxOSI+PGRlZnM+PG1hc2sgaWQ9InN0b3J5Ym9vay1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIzMTkiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjxkZWZzPjxwYXRoIGlkPSJzdG9yeWJvb2stYSIgZD0iTTkuOSAyOTMuMyAwIDMwLjZBMTYgMTYgMCAwIDEgMTUgMTRMMjM4LjUgMGExNiAxNiAwIDAgMSAxNyAxNXYyODcuM2ExNiAxNiAwIDAgMS0xNiAxNmgtLjdMMjUgMzA4LjdhMTYgMTYgMCAwIDEtMTUtMTUuNCIvPjwvZGVmcz48bWFzayBpZD0ic3Rvcnlib29rLWIiIGZpbGw9IiNmZmYiPjx1c2UgeGxpbms6aHJlZj0iI3N0b3J5Ym9vay1hIi8+PC9tYXNrPjx1c2UgeGxpbms6aHJlZj0iI3N0b3J5Ym9vay1hIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0ibTE4OC43IDM5LjEgMS41LTM2LjdMMjIwLjkgMGwxLjMgMzcuOWEyLjQgMi40IDAgMCAxLTMuOSAybC0xMS44LTkuNC0xNCAxMC42YTIuNCAyLjQgMCAwIDEtMy44LTJNMTQ5LjQgMTIwYzAgNi4yIDQyIDMuMiA0Ny42LTEuMiAwLTQyLjQtMjIuOC02NC42LTY0LjQtNjQuNnMtNjUgMjIuNi02NSA1Ni41YzAgNTkuMiA3OS43IDYwLjMgNzkuNyA5Mi41IDAgOS00LjQgMTQuNS0xNC4xIDE0LjUtMTIuNyAwLTE3LjgtNi41LTE3LjItMjguNiAwLTQuOC00OC40LTYuMy01MCAwLTMuNyA1My41IDI5LjYgNjguOSA2Ny44IDY4LjkgMzYuOSAwIDY1LjgtMTkuNyA2NS44LTU1LjMgMC02My40LTgxLTYxLjctODEtOTMuMSAwLTEyLjcgOS41LTE0LjQgMTUuMi0xNC40IDUuOSAwIDE2LjUgMSAxNS42IDI0LjgiIG1hc2s9InVybCgjc3Rvcnlib29rLWIpIi8+PC9tYXNrPjwvZGVmcz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0wIDBoMjU2djMxOUgweiIgbWFzaz0idXJsKCNzdG9yeWJvb2stbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type StorybookLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Storybook, brand colour #FF4785. */
export function StorybookLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Storybook", style, ...props }: StorybookLogoProps) {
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

export default StorybookLogo;
