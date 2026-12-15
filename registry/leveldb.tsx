// LevelDB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyOSI+PHBhdGggZmlsbD0iI2Q0ZWI5NSIgZD0iTTEyOCA3Mi4xNyAwIDEzNS4zNjd2MTI4LjUzNWwxMjggNjQuMjY4IDEyOC02NC4yNjhWMTM1LjM2N3oiLz48cGF0aCBmaWxsPSIjOTZkYzc1IiBkPSJNMTI4IDUxLjc0NSAwIDExNC45NHYxMjguNTM2bDEyOCA2NC4yNjggMTI4LTY0LjI2OFYxMTQuOTR6Ii8+PHBhdGggZmlsbD0iIzMxNzM0MiIgZD0iTTEyOCAwIDAgNjMuMTk3djEyOC41MzVMMTI4IDI1NmwxMjgtNjQuMjY4VjYzLjE5N3oiIG9wYWNpdHk9Ii41NTMiLz48cGF0aCBmaWxsPSIjMzQ5NTRjIiBkPSJNMTI4IDEyMi43OTUgMCA2Mi42Mzh2MTI4LjkwOEwxMjggMjU2bDEyOC02NC40NTRWNjIuNjM4eiIgb3BhY2l0eT0iLjU1MyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMzI5Ij48ZGVmcz48bWFzayBpZD0ibGV2ZWxkYi1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIzMjkiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMjggNzIuMiAwIDEzNS40djEyOC41bDEyOCA2NC4zIDEyOC02NC4zVjEzNS40eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMjggNTEuNyAwIDExNXYxMjguNmwxMjggNjQuMiAxMjgtNjQuMlYxMTQuOXoiLz48cGF0aCBkPSJNMTI4IDAgMCA2My4ydjEyOC41TDEyOCAyNTZsMTI4LTY0LjNWNjMuMnoiIG9wYWNpdHk9Ii42Ii8+PHBhdGggZD0iTTEyOCAxMjIuOCAwIDYyLjZ2MTI5TDEyOCAyNTZsMTI4LTY0LjVWNjIuNnoiIG9wYWNpdHk9Ii42Ii8+PC9tYXNrPjwvZGVmcz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0wIDBoMjU2djMyOUgweiIgbWFzaz0idXJsKCNsZXZlbGRiLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type LeveldbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** LevelDB, brand colour #D4EB95. */
export function LeveldbLogo({ size = 48, variant = "icon", color = "currentColor", alt = "LevelDB", style, ...props }: LeveldbLogoProps) {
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

export default LeveldbLogo;
