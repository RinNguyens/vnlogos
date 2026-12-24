// Together AI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjU3IC0wLjU3IDI4LjEyIDI2LjI1Ij48dGl0bGU+VG9nZXRoZXIgQUk8L3RpdGxlPjxwYXRoIGZpbGw9IiNlZjJjYzEiIGQ9Ik0yNi4wOTUgMy4zNjhDMjQuMjMuMTQ5IDIwLjEwMy0uOTUzIDE2Ljg3NS45MDRhNi43IDYuNyAwIDAgMC0zLjM2OCA1LjUzNGw2Ljc0NC4wMDh2LjU3N2gtNi43NDVhNi42NSA2LjY1IDAgMCAwIC44OTkgMy4wNzNjMS44NjQgMy4yMTggNS45OTEgNC4zMiA5LjIyIDIuNDYzYTYuNzIgNi43MiAwIDAgMCAyLjQ3LTkuMTkyIi8+PHBhdGggZmlsbD0iI2NhYWVmNSIgZD0iTS45MDUgMy4zNjZhNi43MiA2LjcyIDAgMCAwIDIuNDcgOS4xOTEgNi43NCA2Ljc0IDAgMCAwIDYuNDkxLjE0M0w2LjUwMiA2Ljg3MmwuNTAxLS4yODggMy4zNzIgNS44MjNhNi43IDYuNyAwIDAgMCAyLjIyLTIuMzEyIDYuNzIgNi43MiAwIDAgMC0yLjQ3LTkuMTkyQzYuODk2LS45NTYgMi43NjkuMTQ3LjkwNSAzLjM2NiIvPjxwYXRoIGZpbGw9IiNmYzRjMDIiIGQ9Ik0xMy40OTkgMjUuMTE3YzMuNzI3IDAgNi43NDgtMy4wMTIgNi43NDgtNi43MjhhNi43IDYuNyAwIDAgMC0zLjEyMS01LjY3NmwtMy4zOCA1LjgyLS41LS4yOSAzLjM3MS01LjgyM2E2LjcgNi43IDAgMCAwLTMuMTE5LS43NmMtMy43MjcgMC02Ljc0OSAzLjAxMy02Ljc0OSA2LjcyOXMzLjAyMiA2LjcyOCA2Ljc1IDYuNzI4Ii8+PC9zdmc+Cg==";

export type TogetherAiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Together AI, brand colour #CAAEF5. */
export function TogetherAiLogo({ size = 48, alt = "Together AI", style, ...props }: TogetherAiLogoProps) {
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

export default TogetherAiLogo;
