// Stability AI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxMyI+PHRpdGxlPlN0YWJpbGl0eSBBSTwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzdGFiaWxpdHktYWktYSIgeDE9IjUwJSIgeDI9IjUwJSIgeTE9IjAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzlkMzlmZiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2EzODBmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjc3RhYmlsaXR5LWFpLWEpIiBkPSJNNzIuNCAyMTIuNWM0OS41IDAgODEuNy0yNi4zIDgxLjctNjUuNyAwLTMwLjUtMTkuNi01MC01NC42LTU4TDc3IDgyYy0xOS43LTQuNC0zMS4yLTkuNy0yOC41LTIzLjMgMi4zLTExLjMgOS0xNy42IDI0LjctMTcuNiA0OS45IDAgNjguNCAxNy42IDY4LjQgMTcuNlYxNi4yUzEyMy42IDAgNzMuMiAwQzI1LjggMCAwIDI0LjQgMCA2Mi4yYzAgMzAuNiAxNy45IDQ4LjQgNTQgNTYuOGw0IDEgMjIuMiA2LjhjMTguNSA0LjQgMjMuMyA5IDIzLjMgMjMuMiAwIDEyLjgtMTMuNCAyMC4yLTMxIDIwLjItNTEgMC03Mi41LTI1LjgtNzIuNS0yNS44djQ3czEzLjQgMjEgNzIuNCAyMSIvPjxwYXRoIGZpbGw9IiNlODAwMDAiIGQ9Ik0yMjUuNCAyMDkuM2EyOS40IDI5LjQgMCAwIDAgMzAuNi0yOS44YzAtMTcuNi0xMi43LTI5LjktMzAuNi0yOS45LTE3LjUgMC0zMC4xIDEyLjMtMzAuMSAyOS45czEyLjYgMjkuOCAzMC4xIDI5LjgiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxMyI+PHRpdGxlPlN0YWJpbGl0eSBBSTwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNzIuNCAyMTIuNWM0OS41IDAgODEuNy0yNi4zIDgxLjctNjUuNyAwLTMwLjUtMTkuNi01MC01NC42LTU4TDc3IDgyYy0xOS43LTQuNC0zMS4yLTkuNy0yOC41LTIzLjMgMi4zLTExLjMgOS0xNy42IDI0LjctMTcuNiA0OS45IDAgNjguNCAxNy42IDY4LjQgMTcuNlYxNi4yUzEyMy42IDAgNzMuMiAwQzI1LjggMCAwIDI0LjQgMCA2Mi4yYzAgMzAuNiAxNy45IDQ4LjQgNTQgNTYuOGw0IDEgMjIuMiA2LjhjMTguNSA0LjQgMjMuMyA5IDIzLjMgMjMuMiAwIDEyLjgtMTMuNCAyMC4yLTMxIDIwLjItNTEgMC03Mi41LTI1LjgtNzIuNS0yNS44djQ3czEzLjQgMjEgNzIuNCAyMW0xNTMtMy4xYTI5LjQgMjkuNCAwIDAgMCAzMC42LTI5LjhjMC0xNy42LTEyLjctMjkuOS0zMC42LTI5LjktMTcuNSAwLTMwLjEgMTIuMy0zMC4xIDI5LjlzMTIuNiAyOS44IDMwLjEgMjkuOCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type StabilityAiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Stability AI, brand colour #9D39FF. */
export function StabilityAiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Stability AI", style, ...props }: StabilityAiLogoProps) {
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

export default StabilityAiLogo;
