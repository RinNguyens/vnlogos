// LevelDB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyOSI+PHBhdGggZmlsbD0iI2Q0ZWI5NSIgZD0iTTEyOCA3Mi4xNyAwIDEzNS4zNjd2MTI4LjUzNWwxMjggNjQuMjY4IDEyOC02NC4yNjhWMTM1LjM2N3oiLz48cGF0aCBmaWxsPSIjOTZkYzc1IiBkPSJNMTI4IDUxLjc0NSAwIDExNC45NHYxMjguNTM2bDEyOCA2NC4yNjggMTI4LTY0LjI2OFYxMTQuOTR6Ii8+PHBhdGggZmlsbD0iIzMxNzM0MiIgZD0iTTEyOCAwIDAgNjMuMTk3djEyOC41MzVMMTI4IDI1NmwxMjgtNjQuMjY4VjYzLjE5N3oiIG9wYWNpdHk9Ii41NTMiLz48cGF0aCBmaWxsPSIjMzQ5NTRjIiBkPSJNMTI4IDEyMi43OTUgMCA2Mi42Mzh2MTI4LjkwOEwxMjggMjU2bDEyOC02NC40NTRWNjIuNjM4eiIgb3BhY2l0eT0iLjU1MyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMzI5Ij48ZGVmcz48bWFzayBpZD0ibGV2ZWxkYi1tb25vLWN1dCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMCIgeT0iMCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIzMjkiPjxnIGZpbGw9IiMwMDAiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMjggNzIuMTcgMCAxMzUuMzY3djEyOC41MzVsMTI4IDY0LjI2OCAxMjgtNjQuMjY4VjEzNS4zNjd6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyOCA1MS43NDUgMCAxMTQuOTR2MTI4LjUzNmwxMjggNjQuMjY4IDEyOC02NC4yNjhWMTE0Ljk0eiIvPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Ik0xMjggMCAwIDYzLjE5N3YxMjguNTM1TDEyOCAyNTZsMTI4LTY0LjI2OFY2My4xOTd6IiBvcGFjaXR5PSIuNTUzIi8+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTEyOCAxMjIuNzk1IDAgNjIuNjM4djEyOC45MDhMMTI4IDI1NmwxMjgtNjQuNDU0VjYyLjYzOHoiIG9wYWNpdHk9Ii41NTMiLz48L2c+PC9tYXNrPjwvZGVmcz48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjMyOSIgZmlsbD0iY3VycmVudENvbG9yIiBtYXNrPSJ1cmwoI2xldmVsZGItbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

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
